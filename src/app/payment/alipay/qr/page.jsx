'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, QrCode, RefreshCw, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function AlipayQrPage() {
  const [qrCodeUrl, setQrCodeUrl] = useState(null)
  const [loading, setLoading] = useState(true)
  const [paymentStatus, setPaymentStatus] = useState('waiting') // waiting, paid, expired

  useEffect(() => {
    // Generate QR code
    // TODO: Get from backend API
    setTimeout(() => {
      setQrCodeUrl('generated-alipay-qr-url')
      setLoading(false)

      // Simulate payment check
      const checkInterval = setInterval(() => {
        // Random success for demo
        if (Math.random() > 0.7) {
          setPaymentStatus('paid')
          clearInterval(checkInterval)
        }
      }, 3000)

      return () => clearInterval(checkInterval)
    }, 1000)

    // Set expiration timer (15 minutes)
    const expireTimer = setTimeout(() => {
      if (paymentStatus !== 'paid') {
        setPaymentStatus('expired')
      }
    }, 15 * 60 * 1000)

    return () => clearTimeout(expireTimer)
  }, [])

  const handleRefresh = () => {
    setLoading(true)
    // TODO: Fetch new QR code from backend
    setTimeout(() => {
      setQrCodeUrl('generated-alipay-qr-url-' + Date.now())
      setLoading(false)
      setPaymentStatus('waiting')
    }, 1000)
  }

  if (paymentStatus === 'paid') {
    window.location.href = '/payment/alipay/success'
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-4" />
          <p>正在跳转...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="px-6 py-4 border-b">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/pricing">
            <div className="flex items-center space-x-2 text-gray-600 hover:text-purple-600">
              <ArrowLeft className="h-5 w-5" />
              <span>返回</span>
            </div>
          </Link>
          <h1 className="text-xl font-semibold">支付宝支付</h1>
          <div></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">扫码支付 ¥29</h2>
            <p className="text-gray-600">心屿·随机疗愈亭 · 无限疗愈计划</p>
            <p className="text-sm text-gray-500 mt-2">
              订单号：ALIPAY{Date.now()}
            </p>
          </div>

          {loading ? (
            <div className="bg-gray-100 rounded-lg h-80 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center mb-4">
                {qrCodeUrl ? (
                  <div className="relative">
                    <QrCode className="h-64 w-64" />
                    <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center">
                      <span className="text-xs text-gray-600">支付宝</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500">
                    <QrCode className="h-32 w-32 mx-auto mb-2" />
                    <p>正在生成二维码...</p>
                  </div>
                )}
              </div>

              <div className="text-center">
                {paymentStatus === 'expired' ? (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <p className="text-red-600 text-sm">二维码已过期</p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-600">
                    请使用支付宝扫描二维码完成支付
                  </p>
                )}

                <button
                  onClick={handleRefresh}
                  className="mt-4 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center space-x-2 mx-auto"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>刷新二维码</span>
                </button>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="mt-8 space-y-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-800 mb-2">支付说明</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• 扫描二维码使用支付宝支付</li>
                <li>• 支持余额、银行卡、花呗</li>
                <li>• 二维码有效期15分钟</li>
                <li>• 支付成功后自动跳转</li>
              </ul>
            </div>

            <div className="text-center">
              <Link href="/pricing" className="text-purple-600 hover:underline">
                返回选择支付方式
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}