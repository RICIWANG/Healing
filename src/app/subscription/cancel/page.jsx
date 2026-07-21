'use client'

import Link from 'next/link'
import { ArrowLeft, XCircle } from 'lucide-react'

export default function SubscriptionCancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center">
          <div className="mb-6">
            <XCircle className="h-20 w-20 text-red-500 mx-auto" />
          </div>

          <h1 className="text-3xl font-bold mb-4">订阅已取消</h1>
          <p className="text-gray-600 mb-8">
            您的订阅已成功取消。您可以随时重新订阅以继续享受无限疗愈功能。
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h3 className="font-semibold mb-2">您的免费权限：</h3>
              <ul className="text-left text-sm text-gray-600 space-y-1">
                <li>• 每日 3 次疗愈会话</li>
                <li>• 基础疗愈内容</li>
                <li>• 无法保存疗愈记录</li>
              </ul>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h3 className="font-semibold mb-2">重新订阅的好处：</h3>
              <ul className="text-left text-sm text-gray-600 space-y-1">
                <li>• 无限次疗愈会话</li>
                <li>• 疗愈记录保存和管理</li>
                <li>• 增强版 AI 内容</li>
                <li>• 音乐生成提示</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col space-y-3">
            <Link href="/pricing" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
              查看订阅计划
            </Link>
            <Link href="/session" className="px-6 py-3 border-2 border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
              使用免费疗愈
            </Link>
            <Link href="/" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
              <ArrowLeft className="h-5 w-5" />
              <span>返回首页</span>
            </Link>
          </div>

          <div className="mt-8 text-center text-sm text-gray-500">
            <p>有任何问题？请 <Link href="/help" className="text-purple-600 hover:underline">联系客服</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}