'use client'

import { useState, useEffect } from 'react'
import { CheckCircle, RefreshCw, Clock, QrCode } from 'lucide-react'
import Link from 'next/link'
import PaymentModal from '@/components/PaymentModal'

export default function AlipayPaymentSuccessPage() {
  const [loading, setLoading] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState('processing') // processing, success, failed
  const [qrCodeUrl, setQrCodeUrl] = useState(null)

  useEffect(() => {
    // TODO: Verify payment with backend API
    const interval = setInterval(() => {
      // Check payment status every 3 seconds
      checkPaymentStatus()
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const checkPaymentStatus = async () => {
    try {
      // TODO: Call API to check payment status
      // For demo, simulate payment success after 10 seconds
      setTimeout(() => {
        setPaymentStatus('success')
      }, 10000)
    } catch (error) {
      console.error('Check payment status error:', error)
    }
  }

  const handlePaymentClick = (method) => {
    if (method === 'wechat') {
      // Handle WeChat payment
      window.location.href = '/payment/wechat/qr'
    } else if (method === 'alipay') {
      // Handle Alipay payment
      window.location.href = '/payment/alipay/qr'
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center">
          {paymentStatus === 'processing' && (
            <>
              <div className="mb-6">
                <Clock className="h-20 w-20 text-blue-500 mx-auto animate-pulse" />
              </div>
              <h1 className="text-2xl font-bold mb-4">跳转支付宝支付</h1>
              <p className="text-gray-600 mb-6">
                正在为您打开支付宝支付页面，请完成支付...
              </p>

              <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-8 text-white">
                  <div className="text-center">
                    <QrCode className="h-40 w-40 mx-auto mb-4" />
                    <p className="text-sm">
                      请使用支付宝扫码支付
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-between text-xs text-gray-600">
                  <span>订单号：ALIPAY202401210001</span>
                  <span>支付金额：¥29.00</span>
                </div>
              </div>

              <button
                onClick={checkPaymentStatus}
                className="flex items-center justify-center space-x-2 px-6 py-3 border-2 border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <RefreshCw className="h-5 w-5" />
                <span>刷新状态</span>
              </button>
            </>
          )}

          {paymentStatus === 'success' && (
            <>
              <div className="mb-6">
                <CheckCircle className="h-20 w-20 text-green-500 mx-auto" />
              </div>
              <h1 className="text-2xl font-bold mb-4">支付成功！</h1>
              <p className="text-gray-600 mb-6">
                感谢您的购买，您已成功升级到无限疗愈计划。
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-blue-800">
                  订阅编号：ALIPAY202401210001
                </p>
                <p className="text-blue-700 text-sm mt-1">
                  下次扣费日期：2024年2月21日
                </p>
              </div>
              <div className="flex flex-col space-y-3">
                <Link href="/session" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                  开始无限疗愈
                </Link>
                <Link href="/library" className="px-6 py-3 border-2 border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50">
                  查看疗愈库
                </Link>
              </div>
            </>
          )}

          {paymentStatus === 'failed' && (
            <>
              <div className="mb-6">
                <div className="h-20 w-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-red-500 text-3xl">×</span>
                </div>
              </div>
              <h1 className="text-2xl font-bold mb-4">支付失败</h1>
              <p className="text-gray-600 mb-6">
                支付失败，请重试或选择其他支付方式。
              </p>
              <div className="mb-6">
                <PaymentModal
                  isOpen={true}
                  onClose={() => window.history.back()}
                  plan="unlimited"
                  onSelectPayment={handlePaymentClick}
                />
              </div>
              <button
                onClick={() => window.history.back()}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                返回
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}