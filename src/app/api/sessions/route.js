import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { supabase } from '@/lib/supabase'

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

export async function GET(request) {
  try {
    // Get user from token
    const user = await getUserFromToken(request)
    if (!user) {
      return NextResponse.json(
        { error: '未授权访问' },
        { status: 401 }
      )
    }

    // Get query parameters
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = (page - 1) * limit

    // Fetch user's sessions
    const { data: sessions, error } = await supabase
      .from('healing_sessions')
      .select(`
        id,
        mood,
        created_at,
        generated_content
      `)
      .eq('user_id', user.userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) {
      throw error
    }

    // Get total count
    const { count: total } = await supabase
      .from('healing_sessions')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.userId)

    return NextResponse.json({
      sessions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Get sessions error:', error)
    return NextResponse.json(
      { error: '获取疗愈记录失败' },
      { status: 500 }
    )
  }
}

export async function DELETE(request) {
  try {
    // Get user from token
    const user = await getUserFromToken(request)
    if (!user) {
      return NextResponse.json(
        { error: '未授权访问' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('id')

    if (!sessionId) {
      return NextResponse.json(
        { error: '缺少会话ID' },
        { status: 400 }
      )
    }

    // Verify session belongs to user
    const { data: session } = await supabase
      .from('healing_sessions')
      .select('user_id')
      .eq('id', sessionId)
      .single()

    if (!session || session.user_id !== user.userId) {
      return NextResponse.json(
        { error: '无权删除此记录' },
        { status: 403 }
      )
    }

    // Delete session
    const { error } = await supabase
      .from('healing_sessions')
      .delete()
      .eq('id', sessionId)

    if (error) {
      throw error
    }

    return NextResponse.json({
      message: '疗愈记录已删除'
    })
  } catch (error) {
    console.error('Delete session error:', error)
    return NextResponse.json(
      { error: '删除疗愈记录失败' },
      { status: 500 }
    )
  }
}