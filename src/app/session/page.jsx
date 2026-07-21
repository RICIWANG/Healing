'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Heart, ArrowLeft, Sparkles, BookOpen, Image, Music, Loader2 } from 'lucide-react'
import Link from 'next/link'

const moods = {
  anxious: { name: '焦虑', emoji: '😰', color: 'purple' },
  lost: { name: '迷茫', emoji: '🌫️', color: 'blue' },
  lonely: { name: '孤独', emoji: '🌙', color: 'indigo' },
  tired: { name: '疲惫', emoji: '😴', color: 'gray' },
  nostalgic: { name: '怀旧', emoji: '🍃', color: 'green' },
  longing: { name: '渴望', emoji: '🌊', color: 'teal' }
}

export default function SessionPage() {
  const searchParams = useSearchParams()
  const moodParam = searchParams.get('mood')
  const [isLoading, setIsLoading] = useState(true)
  const [healingContent, setHealingContent] = useState(null)
  const [mood, setMood] = useState(moodParam || 'anxious')

  useEffect(() => {
    if (moodParam) {
      generateHealingContent(moodParam)
    }
  }, [moodParam])

  const generateHealingContent = async (mood) => {
    setIsLoading(true)

    // TODO: Replace with actual API call to backend
    // Simulate API call
    setTimeout(() => {
      const content = {
        healingMessage: "亲爱的，我知道你现在感到很焦虑。请记住，这种感觉只是暂时的。深呼吸，每一次吸气都是新的开始，每一次呼气都是释放。",
        poetry: "静坐听风雨，\n心自安然。\n云卷云舒处，\n自在天地宽。",
        philosophy: "庄子曰：夫天地者，万物之逆旅也；光阴者，百代之过客也。人生如寄，何不乐哉？",
        imagePrompt: "水墨山水画，清晨薄雾笼罩的山间，一条蜿蜒的小溪流向远方，宁静致远",
        musicPrompt: "轻柔的钢琴曲，缓慢的节奏，配合微风和溪流声，营造宁静祥和的氛围"
      }

      setHealingContent(content)
      setIsLoading(false)
    }, 2000)
  }

  const handleSaveSession = () => {
    // TODO: Implement save to library
    alert('已保存到疗愈库')
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="px-6 py-4 border-b bg-white/80 backdrop-blur">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center space-x-2 text-gray-600 hover:text-purple-600">
              <ArrowLeft className="h-5 w-5" />
              <span>返回</span>
            </div>
          </Link>

          <div className="flex items-center space-x-2">
            <span className="text-gray-600">当前心情：</span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              mood[mood].color === 'purple' ? 'bg-purple-100 text-purple-700' :
              mood[mood].color === 'blue' ? 'bg-blue-100 text-blue-700' :
              mood[mood].color === 'indigo' ? 'bg-indigo-100 text-indigo-700' :
              mood[mood].color === 'gray' ? 'bg-gray-100 text-gray-700' :
              mood[mood].color === 'green' ? 'bg-green-100 text-green-700' :
              'bg-teal-100 text-teal-700'
            }`}>
              {moods[mood].emoji} {moods[mood].name}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center min-h-[400px]">
              <Loader2 className="h-12 w-12 animate-spin text-purple-600 mb-4" />
              <p className="text-gray-600">AI 正在为您生成专属疗愈内容...</p>
            </div>
          ) : healingContent && (
            <div className="space-y-8">
              {/* Healing Message */}
              <div className="card">
                <div className="flex items-center space-x-2 mb-4">
                  <Heart className="h-6 w-6 text-pink-500" />
                  <h2 className="text-xl font-semibold">疗愈话语</h2>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {healingContent.healingMessage}
                </p>
              </div>

              {/* Poetry */}
              <div className="card">
                <div className="flex items-center space-x-2 mb-4">
                  <BookOpen className="h-6 w-6 text-purple-500" />
                  <h2 className="text-xl font-semibold">诗意哲思</h2>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6">
                  <pre className="font-serif text-gray-700 whitespace-pre-line leading-relaxed">
                    {healingContent.poetry}
                  </pre>
                </div>
              </div>

              {/* Philosophy */}
              <div className="card">
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="h-6 w-6 text-yellow-500" />
                  <h2 className="text-xl font-semibold">哲学思考</h2>
                </div>
                <blockquote className="border-l-4 border-purple-500 pl-4 italic text-gray-700">
                  {healingContent.philosophy}
                </blockquote>
              </div>

              {/* Image Prompt */}
              <div className="card">
                <div className="flex items-center space-x-2 mb-4">
                  <Image className="h-6 w-6 text-blue-500" />
                  <h2 className="text-xl font-semibold">治愈画面</h2>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6">
                  <p className="text-gray-700">{healingContent.imagePrompt}</p>
                  <div className="mt-4 flex justify-center">
                    <div className="bg-gray-200 rounded-lg w-full h-48 flex items-center justify-center text-gray-500">
                      画面预览区域
                    </div>
                  </div>
                </div>
              </div>

              {/* Music Prompt */}
              <div className="card">
                <div className="flex items-center space-x-2 mb-4">
                  <Music className="h-6 w-6 text-green-500" />
                  <h2 className="text-xl font-semibold">音乐疗愈</h2>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6">
                  <p className="text-gray-700">{healingContent.musicPrompt}</p>
                  <div className="mt-4 flex items-center space-x-4">
                    <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
                      播放音乐
                    </button>
                    <span className="text-sm text-gray-500">音乐生成功能需要升级到无限疗愈计划</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => generateHealingContent(mood)}
                  className="px-6 py-3 border-2 border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors"
                >
                  重新生成
                </button>
                <button
                  onClick={handleSaveSession}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                >
                  <Heart className="h-5 w-5" />
                  <span>保存疗愈</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}