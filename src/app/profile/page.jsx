'use client'

import { useState, useEffect } from 'react'
import { Heart, Crown, Settings, LogOut, CreditCard, Calendar, BarChart } from 'lucide-react'
import Link from 'next/link'

export default function ProfilePage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch user data from API
    const mockUser = {
      name: '张三',
      email: 'zhangsan@example.com',
      subscription_plan: 'pro',
      usage_count_today: 2,
      usage_count_this_month: 45,
      member_since: '2024-01-15'
    }
    setUser(mockUser)
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  const isProUser = user.subscription_plan === 'pro'

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="px-6 py-4 border-b bg-white/80 backdrop-blur">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="text-xl font-semibold text-gray-800">
            我的账户
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow px-6 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* User Info Card */}
          <div className="card">
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-full w-16 h-16 flex items-center justify-center text-white text-xl font-bold">
                {user.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-bold">{user.name}</h1>
                <p className="text-gray-600">{user.email}</p>
                <div className="flex items-center mt-2">
                  {isProUser ? (
                    <>
                      <Crown className="h-5 w-5 text-yellow-500 mr-1" />
                      <span className="text-purple-600 font-medium">无限疗愈计划</span>
                    </>
                  ) : (
                    <span className="text-gray-500">免费用户</span>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">{user.usage_count_today}</div>
                <div className="text-sm text-gray-600">今日使用</div>
              </div>
              <div className="text-center p-4 bg-pink-50 rounded-lg">
                <div className="text-2xl font-bold text-pink-600">{user.usage_count_this_month}</div>
                <div className="text-sm text-gray-600">本月总计</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {Math.floor((new Date() - new Date(user.member_since)) / (1000 * 60 * 60 * 24))}
                </div>
                <div className="text-sm text-gray-600">使用天数</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {isProUser ? '∞' : 3 - user.usage_count_today}
                </div>
                <div className="text-sm text-gray-600">
                  {isProUser ? '无限次' : '剩余次数'}
                </div>
              </div>
            </div>
          </div>

          {/* Subscription Status */}
          {isProUser && (
            <div className="card border-2 border-purple-500 bg-purple-50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Crown className="h-6 w-6 text-purple-600" />
                  <h2 className="text-xl font-semibold">订阅详情</h2>
                </div>
                <Link href="/pricing" className="text-purple-600 hover:text-purple-700">
                  管理订阅
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-600 mb-1">订阅计划</div>
                  <div className="font-medium">无限疗愈</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">下次扣费日期</div>
                  <div className="font-medium">2024-02-15</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">状态</div>
                  <div className="text-green-600 font-medium">活跃</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">支付方式</div>
                  <div className="font-medium">•••• 4242</div>
                </div>
              </div>
            </div>
          )}

          {/* Usage Analytics */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-4">
              <BarChart className="h-6 w-6 text-blue-500" />
              <h2 className="text-xl font-semibold">使用统计</h2>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>本月使用趋势</span>
                  <span>45 次疗愈</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-purple-600">18</div>
                  <div className="text-sm text-gray-600">焦虑</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-pink-600">12</div>
                  <div className="text-sm text-gray-600">孤独</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">15</div>
                  <div className="text-sm text-gray-600">疲惫</div>
                </div>
              </div>
            </div>
          </div>

          {/* Settings Menu */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">设置</h2>
            <div className="space-y-2">
              <Link href="/profile/settings" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                <Settings className="h-5 w-5 text-gray-600" />
                <span>账户设置</span>
              </Link>
              {!isProUser && (
                <Link href="/pricing" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                  <CreditCard className="h-5 w-5 text-gray-600" />
                  <span>升级到无限疗愈</span>
                </Link>
              )}
              <Link href="/profile/history" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                <Calendar className="h-5 w-5 text-gray-600" />
                <span>使用历史</span>
              </Link>
              <Link href="/profile/billing" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                <CreditCard className="h-5 w-5 text-gray-600" />
                <span>账单管理</span>
              </Link>
              <button className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 w-full text-left text-red-600">
                <LogOut className="h-5 w-5" />
                <span>退出登录</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}