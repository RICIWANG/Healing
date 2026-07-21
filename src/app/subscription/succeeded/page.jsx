'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle, Crown, Heart } from 'lucide-react'
import Link from 'next/link'

export default function SubscriptionSuccessPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [subscriptionData, setSubscriptionData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (sessionId) {
      // TODO: Verify session and update subscription
      // This would be handled by webhook
      setLoading(false)
    }
  }, [sessionId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">正在处理订阅...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center">
          <div className="mb-6">
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto" />
          </div>

          <h1 className="text-3xl font-bold mb-4">订阅成功！</h1>
          <p className="text-gray-600 mb-8">
            感谢您选择无限疗愈计划，您现在可以享受所有高级功能了。
          </p>

          {subscriptionData && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Crown className="h-6 w-6 text-yellow-500" />
                <span className="font-semibold text-green-800">无限疗愈计划</span>
              </div>
              <p className="text-sm text-green-700">
                订阅 ID: {subscriptionData.id}
              </p>
            </div>
          )}

          <div className="space-y-4 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h3 className="font-semibold mb-2">您现在可以享受：</h3>
              <ul className="text-left text-sm text-gray-600 space-y-1">
                <li>• 无限次疗愈会话</li>
                <li>• 保存和管理所有疗愈记录</li>
                <li>• 增强版 AI 内容生成</li>
                <li>• 音乐生成提示</li>
                <li>• 优先响应速度</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col space-y-3">
            <Link href="/session" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
              开始您的第一次无限疗愈
            </Link>
            <Link href="/library" className="px-6 py-3 border-2 border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
              查看疗愈库
            </Link>
            <Link href="/profile" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              账户设置
            </Link>
          </div>

          <div className="mt-8 text-center text-sm text-gray-500">
            <p>需要帮助？请 <Link href="/help" className="text-purple-600 hover:underline">联系客服</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}