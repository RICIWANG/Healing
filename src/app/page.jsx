import Link from 'next/link'
import { Heart, Sparkles, BookOpen, CreditCard, LogIn, UserPlus } from 'lucide-react'

export default function HomePage() {
  const moods = [
    { id: 'anxious', name: '焦虑', emoji: '😰', color: 'bg-purple-100 border-purple-300' },
    { id: 'lost', name: '迷茫', emoji: '🌫️', color: 'bg-blue-100 border-blue-300' },
    { id: 'lonely', name: '孤独', emoji: '🌙', color: 'bg-indigo-100 border-indigo-300' },
    { id: 'tired', name: '疲惫', emoji: '😴', color: 'bg-gray-100 border-gray-300' },
    { id: 'nostalgic', name: '怀旧', emoji: '🍃', color: 'bg-green-100 border-green-300' },
    { id: 'longing', name: '渴望', emoji: '🌊', color: 'bg-teal-100 border-teal-300' }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="px-6 pt-8 pb-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-purple-600" />
            <h1 className="text-2xl font-bold gradient-text">心屿·随机疗愈亭</h1>
          </div>
          <nav className="flex space-x-4">
            <Link href="/pricing" className="flex items-center space-x-1 text-gray-600 hover:text-purple-600">
              <CreditCard className="h-4 w-4" />
              <span>定价</span>
            </Link>
            <Link href="/login" className="flex items-center space-x-1 text-gray-600 hover:text-purple-600">
              <LogIn className="h-4 w-4" />
              <span>登录</span>
            </Link>
            <Link href="/register" className="flex items-center space-x-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
              <UserPlus className="h-4 w-4" />
              <span>注册</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
            心灵的<br />随机疗愈亭
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            AI 为你量身定制疗愈体验，让每次对话都成为心灵的慰藉
          </p>
          <div className="flex justify-center space-x-4">
            <div className="bg-white/80 backdrop-blur rounded-full px-6 py-2 shadow-sm">
              <Sparkles className="h-5 w-5 text-purple-600 inline mr-2" />
              智能情绪识别
            </div>
            <div className="bg-white/80 backdrop-blur rounded-full px-6 py-2 shadow-sm">
              <BookOpen className="h-5 w-5 text-pink-600 inline mr-2" />
              个性化疗愈内容
            </div>
          </div>
        </div>

        {/* Mood Selection */}
        <div className="w-full max-w-3xl">
          <h3 className="text-2xl font-semibold text-center mb-8 text-gray-700">
            今天的心情如何？
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {moods.map((mood) => (
              <Link
                href={`/session?mood=${mood.id}`}
                key={mood.id}
                className={`mood-button flex flex-col items-center space-y-2 ${mood.color}`}
              >
                <span className="text-3xl">{mood.emoji}</span>
                <span className="font-medium">{mood.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid md:grid-cols-3 gap-8 w-full max-w-4xl">
          <div className="text-center">
            <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">情绪疗愈</h3>
            <p className="text-gray-600">AI 生成专属疗愈话语，抚慰你的心灵</p>
          </div>
          <div className="text-center">
            <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-pink-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">诗意哲思</h3>
            <p className="text-gray-600">精心挑选的诗句与哲学思考</p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">治愈画面</h3>
            <p className="text-gray-600">为你生成宁静美好的自然场景</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 mt-12">
        <div className="max-w-4xl mx-auto text-center text-gray-500">
          <p>© 2024 心屿·随机疗愈亭 - 让每一次对话都成为心灵的慰藉</p>
        </div>
      </footer>
    </div>
  )
}