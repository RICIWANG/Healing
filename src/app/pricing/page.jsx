import { Check, X, Zap, Crown, CreditCard } from 'lucide-react'

export default function PricingPage() {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
            选择适合你的<br />疗愈计划
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            免费体验，解锁无限疗愈之旅
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Free Plan */}
          <div className="relative">
            <div className="card h-full">
              <div className="text-center mb-8">
                <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-gray-600" />
                </div>
                <h2 className="text-2xl font-bold mb-2">免费体验</h2>
                <p className="text-gray-600">感受疗愈的力量</p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">¥0</span>
                  <span className="text-gray-600">/月</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>每日 3 次疗愈</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>基础疗愈内容</span>
                </li>
                <li className="flex items-center space-x-2">
                  <X className="h-5 w-5 text-gray-300" />
                  <span class="text-gray-400">疗愈记录保存</span>
                </li>
                <li className="flex items-center space-x-2">
                  <X className="h-5 w-5 text-gray-300" />
                  <span class="text-gray-400">增强 AI 输出</span>
                </li>
                <li className="flex items-center space-x-2">
                  <X className="h-5 w-5 text-gray-300" />
                  <span class="text-gray-400">音乐生成</span>
                </li>
              </ul>

              <button className="w-full py-3 px-6 border-2 border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors">
                <span className="text-center">当前计划</span>
              </button>
            </div>
          </div>

          {/* Pro Plan */}
          <div className="relative md:scale-105">
            <div className="card h-full border-2 border-purple-500 shadow-xl">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                最受欢迎
              </div>

              <div className="text-center mb-8 pt-4">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Crown className="h-8 w-8 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold mb-2">无限疗愈</h2>
                <p className="text-gray-600">解锁全部疗愈体验</p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">¥29</span>
                  <span className="text-gray-600">/月</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>无限次疗愈</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>所有疗愈内容</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>完整疗愈记录</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>增强 AI 输出</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>音乐生成提示</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>优先响应</span>
                </li>
              </ul>

              <div className="w-full">
                <button className="w-full py-3 px-6 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2 mb-3">
                  <span className="text-lg font-medium">立即订阅</span>
                </button>
                <div className="flex space-x-2">
                  <button className="flex-1 py-2 border border-green-500 text-green-600 rounded-lg hover:bg-green-50 flex items-center justify-center space-x-1">
                    <span class="text-sm">微信支付</span>
                  </button>
                  <button className="flex-1 py-2 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50 flex items-center justify-center space-x-1">
                    <span class="text-sm">支付宝</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Enterprise Plan */}
          <div className="relative">
            <div className="card h-full">
              <div className="text-center mb-8">
                <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Crown className="h-8 w-8 text-gray-600" />
                </div>
                <h2 className="text-2xl font-bold mb-2">定制疗愈</h2>
                <p className="text-gray-600">企业专属方案</p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">联系</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>所有 Pro 功能</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>API 访问</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>专属客服</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>企业定制</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>SLA 保证</span>
                </li>
              </ul>

              <button className="w-full py-3 px-6 border-2 border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors">
                联系销售
              </button>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold mb-6 text-center">常见问题</h3>
          <div className="space-y-4">
            <div className="card">
              <h4 className="font-semibold mb-2">可以随时取消订阅吗？</h4>
              <p className="text-gray-600">是的，您可以随时在账户设置中取消订阅，订阅将持续到当前计费周期结束。</p>
            </div>
            <div className="card">
              <h4 className="font-semibold mb-2">支持哪些支付方式？</h4>
              <p className="text-gray-600">我们支持微信支付、支付宝、银行卡等多种支付方式，安全便捷。</p>
            </div>
            <div className="card">
              <h4 className="font-semibold mb-2">疗愈内容是如何生成的？</h4>
              <p className="text-gray-600">我们使用先进的 AI 技术，基于您的情绪状态和历史记录，为您生成个性化的疗愈内容。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}