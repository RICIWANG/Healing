import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { supabase } from '@/lib/supabase'
import { createWeChatOrder } from '@/services/wechatService'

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

    const { plan, amount } = await request.json()

    if (!plan) {
      return NextResponse.json(
        { error: '缺少套餐信息' },
        { status: 400 }
      )
    }

    // Create WeChat Pay order
    const orderData = await createWeChatOrder({
      userId: user.userId,
      plan,
      amount,
      description: '心屿·随机疗愈亭 - ' + (plan === 'unlimited' ? '无限疗愈' : '企业定制')
    })

    // Save order to database
    const { data: order, error } = await supabase
      .from('payment_orders')
      .insert({
        user_id: user.userId,
        payment_method: 'wechat',
        plan,
        amount,
        status: 'pending',
        wechat_order_id: orderData.out_trade_no,
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) {
      throw error
    }

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        wechat_order_id: orderData.out_trade_no,
        qr_code: orderData.code_url,
        expires_at: new Date(Date.now() + 15 * 60 * 1000).toISOString()
      }
    })
  } catch (error) {
    console.error('Create WeChat order error:', error)
    return NextResponse.json(
      { error: '创建支付订单失败' },
      { status: 500 }
    )
  }
}