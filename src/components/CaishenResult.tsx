'use client'

import { useState, useEffect } from 'react'

interface CaishenResultProps {
  result: string
  onReset: () => void
}

export default function CaishenResult({ result, onReset }: CaishenResultProps) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  // 打字机效果
  useEffect(() => {
    if (currentIndex < result.length) {
      const timer = setTimeout(() => {
        setDisplayText(result.slice(0, currentIndex + 1))
        setCurrentIndex(currentIndex + 1)
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [currentIndex, result])

  // 重置打字机效果
  useEffect(() => {
    setDisplayText('')
    setCurrentIndex(0)
  }, [result])

  // 格式化显示文本
  const formatText = (text: string) => {
    const lines = text.split('\n')
    return lines.map((line, index) => {
      if (line.startsWith('【') && line.endsWith('】')) {
        return (
          <h3 key={index} className="text-2xl font-bold text-gold mb-4 mt-6 first:mt-0">
            {line}
          </h3>
        )
      } else if (line.startsWith('- ')) {
        return (
          <li key={index} className="text-yellow-100 text-lg leading-relaxed ml-4">
            {line.substring(2)}
          </li>
        )
      } else if (line.trim()) {
        return (
          <p key={index} className="text-yellow-100 text-lg leading-relaxed mb-4">
            {line}
          </p>
        )
      }
      return null
    })
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-black/40 backdrop-blur-md rounded-2xl p-8 border border-gold/30 shadow-2xl  ai-wrapper">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gold text-glow">
            ✨ 企鹅赐福 ✨
          </h2>
        </div>

        {/* 结果显示区域 */}
        <div className="ai-content bg-black/30 rounded-xl p-6 mb-8 min-h-[300px] border border-gold/20">
          <div className="prose prose-lg max-w-none ">
            {formatText(displayText)}
            {currentIndex < result.length && (
              <span className="inline-block w-0.5 h-6 bg-gold animate-pulse ml-1"></span>
            )}
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex justify-center space-x-6">
          <button
            onClick={onReset}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-medium hover:from-blue-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            重新祈福
          </button>
          
          <button
            onClick={() => {
              navigator.clipboard.writeText(result)
              alert('祝福内容已复制到剪贴板！')
            }}
            className="px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-full font-medium hover:from-green-500 hover:to-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            复制祝福
          </button>
        </div>

    
      </div>
    </div>
  )
}