'use client'

import { useState } from 'react'

interface CaishenFormProps {
  onSubmit: (data: { status: string; goal: string; mood: string }) => void
  loading: boolean
}

export default function CaishenForm({ onSubmit, loading }: CaishenFormProps) {
  const [status, setStatus] = useState('忙')
  const [goal, setGoal] = useState('晋升')
  const [mood, setMood] = useState('3')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ status, goal, mood })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 border border-gold/20">
        <h2 className="text-2xl font-bold text-gold text-center mb-8">
          🙏 请告诉财神您的近况
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 当前状态 */}
          <div>
            <label className="block text-yellow-200 text-lg font-medium mb-3">
              当前状态：
            </label>
            <div className="grid grid-cols-3 gap-4">
              {['忙', '累', '顺'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setStatus(item)}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    status === item
                      ? 'border-gold bg-gold/20 text-gold'
                      : 'border-yellow-600/50 bg-black/20 text-yellow-200 hover:border-gold/50'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* 近期目标 */}
          <div>
            <label className="block text-yellow-200 text-lg font-medium mb-3">
              近期目标：
            </label>
            <div className="grid grid-cols-2 gap-4">
              {['晋升', '项目', '赚钱', '学习'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setGoal(item)}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    goal === item
                      ? 'border-gold bg-gold/20 text-gold'
                      : 'border-yellow-600/50 bg-black/20 text-yellow-200 hover:border-gold/50'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* 今日心情 */}
          <div>
            <label className="block text-yellow-200 text-lg font-medium mb-3">
              今日心情评分（1-5分）：
            </label>
            <div className="flex justify-center space-x-4">
              {['1', '2', '3', '4', '5'].map((score) => (
                <button
                  key={score}
                  type="button"
                  onClick={() => setMood(score)}
                  className={`w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                    mood === score
                      ? 'border-gold bg-gold/20 text-gold'
                      : 'border-yellow-600/50 bg-black/20 text-yellow-200 hover:border-gold/50'
                  }`}
                >
                  {score}
                </button>
              ))}
            </div>
          </div>

          {/* 提交按钮 */}
          <div className="text-center pt-6">
            <button
              type="submit"
              disabled={loading}
              className={`px-12 py-4 rounded-full text-xl font-bold transition-all duration-300 ${
                loading
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-gold to-yellow-500 text-red-dark hover:from-yellow-400 hover:to-gold transform hover:scale-105 shadow-lg hover:shadow-gold/25'
              }`}
            >
              {loading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  财神正在思考...
                </span>
              ) : (
                '🎎 请财神赐福'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}