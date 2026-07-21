import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { generateHealingContent } from '@/services/aiService'
import { supabase } from '@/lib/supabase'
import { checkRateLimit } from '@/utils/rateLimiter'

async function getUserFromToken(request) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }

  const token = authHeader.substring(7)
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return decoded
  } catch {
    return null
  }
}

export async function POST(request) {
  try {
    // Get user from token
    const user = await getUserFromToken(request)
    if (!user) {
      return NextResponse.json(
        { error: '未授权访问' },
        { status: 401 }
      )
    }

    // Check rate limit for free users
    if (user.subscription_plan === 'free') {
      const rateLimitExceeded = await checkRateLimit(user.userId)
      if (rateLimitExceeded) {
        return NextResponse.json(
          {
            error: '今日疗愈次数已达上限',
            limit_exceeded: true,
            remaining_sessions: 0
          },
          { status: 429 }
        )
      }
    }

    const { mood, language = 'zh-CN' } = await request.json()

    if (!mood) {
      return NextResponse.json(
        { error: '心情是必填的' },
        { status: 400 }
      )
    }

    // Generate healing content
    const healingContent = await generateHealingContent(mood, language)

    // Save session to database
    const { data: session, error: sessionError } = await supabase
      .from('healing_sessions')
      .insert({
        user_id: user.userId,
        mood,
        generated_content: healingContent,
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (sessionError) {
      throw sessionError
    }

    // Update user usage count for free users
    if (user.subscription_plan === 'free') {
      await supabase
        .from('users')
        .update({
          usage_count_today: user.usage_count_today + 1,
          last_usage: new Date().toISOString()
        })
        .eq('id', user.userId)
    }

    return NextResponse.json({
      message: '疗愈内容生成成功',
      session: {
        id: session.id,
        mood,
        created_at: session.created_at,
        content: healingContent
      },
      remaining_sessions: user.subscription_plan === 'free' ? 2 - (user.usage_count_today + 1) : null
    })
  } catch (error) {
    console.error('Healing generation error:', error)
    return NextResponse.json(
      { error: '生成疗愈内容失败' },
      { status: 500 }
    )
  }
}