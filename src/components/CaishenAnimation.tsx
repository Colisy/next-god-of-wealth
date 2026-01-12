'use client'

import { useEffect, useState } from 'react'

interface CaishenAnimationProps {
  loading: boolean
}

export default function CaishenAnimation({ loading }: CaishenAnimationProps) {
  const [isThinking, setIsThinking] = useState(false)

  useEffect(() => {
    if (loading) {
      setIsThinking(true)
    } else {
      setIsThinking(false)
    }
  }, [loading])

  return (
    <div className="relative ">
      {/* 状态文字 */}
      <div className="text-center mt-4">
        <p className={`text-gold font-medium transition-all duration-300 ${
          isThinking ? 'animate-pulse' : ''
        }`}>
          {isThinking ? '天宫传讯：财神正在飞来途中' : ''}
        </p>
      </div>
    </div>
  )
}