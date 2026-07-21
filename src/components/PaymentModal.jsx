'use client'

import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

export default function PaymentModal({ isOpen, onClose, plan, onSelectPayment }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h3 className="text-xl font-semibold mb-4">选择支付方式</h3>
        <p className="text-gray-600 mb-6">无限疗愈计划 - ¥29/月</p>

        <div className="space-y-3">
          <button
            onClick={() => onSelectPayment('wechat')}
            className="w-full flex items-center justify-between p-4 border border-green-500 rounded-lg hover:bg-green-50"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">微</span>
              </div>
              <div className="text-left">
                <div className="font-medium">微信支付</div>
                <div className="text-xs text-gray-500">扫码支付，安全便捷</div>
              </div>
            </div>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </button>

          <button
            onClick={() => onSelectPayment('alipay')}
            className="w-full flex items-center justify-between p-4 border border-blue-500 rounded-lg hover:bg-blue-50"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">支</span>
              </div>
              <div className="text-left">
                <div className="font-medium">支付宝</div>
                <div className="text-xs text-gray-500">扫码支付，信用服务</div>
              </div>
            </div>
            <CheckCircle className="w-5 h-5 text-blue-500" />
          </button>
        </div>

        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600">
            💡 支持：月度自动续费，随时可以在个人中心取消订阅
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
        >
          取消
        </button>
      </div>
    </div>
  )
}