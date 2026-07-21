'use client'

import { useState, useEffect } from 'react'
import { Heart, BookOpen, Calendar, Trash2, Edit } from 'lucide-react'
import Link from 'next/link'

export default function LibraryPage() {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch user's healing sessions from API
    // Simulate API call
    setTimeout(() => {
      setSessions([
        {
          id: 1,
          mood: 'anxious',
          date: '2024-01-20',
          preview: '亲爱的，我知道你现在感到很焦虑。请记住，这种感觉只是暂时的...',
          title: '焦虑时刻'
        },
        {
          id: 2,
          mood: 'lonely',
          date: '2024-01-19',
          preview: '孤独不是弱点，而是认识自己的机会...',
          title: '深夜独白'
        },
        {
          id: 3,
          mood: 'tired',
          date: '2024-01-18',
          preview: '疲惫时，请允许自己休息。休息不是放弃，而是为了更好地前行...',
          title: '疲惫的心灵'
        }
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const moodConfig = {
    anxious: { name: '焦虑', emoji: '😰', color: 'purple' },
    lost: { name: '迷茫', emoji: '🌫️', color: 'blue' },
    lonely: { name: '孤独', emoji: '🌙', color: 'indigo' },
    tired: { name: '疲惫', emoji: '😴', color: 'gray' },
    nostalgic: { name: '怀旧', emoji: '🍃', color: 'green' },
    longing: { name: '渴望', emoji: '🌊', color: 'teal' }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">正在加载您的疗愈库...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="px-6 py-4 border-b bg-white/80 backdrop-blur">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center space-x-2 text-gray-600 hover:text-purple-600">
              <BookOpen className="h-5 w-5" />
              <span>疗愈库</span>
            </div>
          </Link>

          <div className="text-lg font-semibold text-gray-800">
            我的疗愈记录
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {sessions.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-gray-600 mb-2">暂无疗愈记录</h2>
              <p className="text-gray-500 mb-6">
                开始您的第一次疗愈之旅，让AI为您创造专属的疗愈内容
              </p>
              <Link href="/">
                <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                  开始疗愈
                </button>
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="card text-center">
                  <div className="text-2xl font-bold text-purple-600">{sessions.length}</div>
                  <div className="text-sm text-gray-600">疗愈记录</div>
                </div>
                <div className="card text-center">
                  <div className="text-2xl font-bold text-pink-600">7</div>
                  <div className="text-sm text-gray-600">连续天数</div>
                </div>
                <div className="card text-center">
                  <div className="text-2xl font-bold text-blue-600">5</div>
                  <div className="text-sm text-gray-600">记录的心情</div>
                </div>
                <div className="card text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {sessions.filter(s => s.mood === 'lonely').length}
                  </div>
                  <div className="text-sm text-gray-600">孤独时刻</div>
                </div>
              </div>

              {/* Sessions List */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">所有疗愈记录</h2>
                {sessions.map((session) => (
                  <div key={session.id} className="card hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            moodConfig[session.mood].color === 'purple' ? 'bg-purple-100 text-purple-700' :
                            moodConfig[session.mood].color === 'blue' ? 'bg-blue-100 text-blue-700' :
                            moodConfig[session.mood].color === 'indigo' ? 'bg-indigo-100 text-indigo-700' :
                            moodConfig[session.mood].color === 'gray' ? 'bg-gray-100 text-gray-700' :
                            moodConfig[session.mood].color === 'green' ? 'bg-green-100 text-green-700' :
                            'bg-teal-100 text-teal-700'
                          }`}>
                            {moodConfig[session.mood].emoji} {moodConfig[session.mood].name}
                          </span>
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <Calendar className="h-4 w-4" />
                            <span>{session.date}</span>
                          </div>
                        </div>

                        <h3 className="font-semibold text-lg mb-2">{session.title}</h3>
                        <p className="text-gray-600">{session.preview}</p>
                      </div>

                      <div className="flex space-x-2 ml-4">
                        <button className="p-2 text-gray-400 hover:text-purple-600 transition-colors">
                          <Edit className="h-5 w-5" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}