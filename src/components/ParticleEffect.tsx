'use client'

import { useEffect, useState } from 'react'

interface Particle {
  id: number
  x: number
  y: number
  size: number
  speed: number
  opacity: number
  type: 'circle' | 'fu' | 'gold' | 'star' | 'sparkle' // 添加星星和闪烁类型
  rotation: number // 添加旋转角度
  drift: number // 添加横向漂移
}

export default function ParticleEffect() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    // 创建初始粒子
    const createParticles = () => {
      const newParticles: Particle[] = []
      const particleTypes: ('circle' | 'fu' | 'gold' | 'star' | 'sparkle')[] = ['circle', 'fu', 'gold', 'star', 'sparkle']
      
      // 增加粒子数量并调整分布
      for (let i = 0; i < 50; i++) {
        const type = particleTypes[Math.floor(Math.random() * particleTypes.length)]
        
        // 调整X轴分布，让中间和右边有更多粒子
        let x: number
        const rand = Math.random()
        if (rand < 0.2) {
          x = Math.random() * 30 // 左侧 0-30%
        } else if (rand < 0.6) {
          x = 30 + Math.random() * 40 // 中间 30-70%
        } else {
          x = 70 + Math.random() * 30 // 右侧 70-100%
        }
        
        newParticles.push({
          id: i,
          x,
          y: Math.random() * 100,
          size: type === 'circle' ? Math.random() * 4 + 2 : 
                type === 'star' || type === 'sparkle' ? Math.random() * 25 + 20 :
                Math.random() * 20 + 15,
          speed: Math.random() * 2 + 1,
          opacity: type === 'star' || type === 'sparkle' ? Math.random() * 0.6 + 0.3 : Math.random() * 0.4 + 0.2,
          type,
          rotation: Math.random() * 360,
          drift: (Math.random() - 0.5) * 0.3 // 添加横向漂移
        })
      }
      setParticles(newParticles)
    }

    createParticles()

    // 粒子动画
    const animateParticles = () => {
      setParticles(prevParticles => 
        prevParticles.map(particle => ({
          ...particle,
          y: particle.y - particle.speed * 0.1,
          x: particle.x + Math.sin(Date.now() * 0.001 + particle.id) * 0.1 + particle.drift,
          rotation: particle.rotation + particle.speed * (particle.type === 'star' || particle.type === 'sparkle' ? 1.5 : 0.5), // 星星转得更快
          opacity: particle.y < 0 ? 
            (particle.type === 'star' || particle.type === 'sparkle' ? Math.random() * 0.6 + 0.3 : Math.random() * 0.4 + 0.2) : 
            particle.opacity
        })).map(particle => {
          if (particle.y < -10) {
            // 重新分布粒子位置
            let newX: number
            const rand = Math.random()
            if (rand < 0.2) {
              newX = Math.random() * 30 // 左侧 0-30%
            } else if (rand < 0.6) {
              newX = 30 + Math.random() * 40 // 中间 30-70%
            } else {
              newX = 70 + Math.random() * 30 // 右侧 70-100%
            }
            
            return { 
              ...particle, 
              y: 110, 
              x: newX, 
              rotation: Math.random() * 360,
              drift: (Math.random() - 0.5) * 0.3
            }
          }
          return particle
        })
      )
    }

    const interval = setInterval(animateParticles, 100)
    return () => clearInterval(interval)
  }, [])

  // 渲染不同类型的粒子
  const renderParticle = (particle: Particle) => {
    const baseStyle = {
      left: `${particle.x}%`,
      top: `${particle.y}%`,
      opacity: particle.opacity,
      transform: `rotate(${particle.rotation}deg)`,
      transition: 'transform 0.1s ease-out'
    }

    switch (particle.type) {
      case 'fu':
        return (
          <div
            key={particle.id}
            className="absolute select-none pointer-events-none"
            style={{
              ...baseStyle,
              fontSize: `${particle.size}px`,
              color: '#ff6b6b',
              textShadow: '0 0 10px rgba(255, 107, 107, 0.8)',
              filter: 'drop-shadow(0 0 5px rgba(255, 107, 107, 0.5))'
            }}
          >
            福
          </div>
        )
      case 'gold':
        return (
          <div
            key={particle.id}
            className="absolute select-none pointer-events-none"
            style={{
              ...baseStyle,
              fontSize: `${particle.size}px`,
              filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.8))'
            }}
          >
            💰
          </div>
        )
      case 'star':
        return (
          <div
            key={particle.id}
            className="absolute select-none pointer-events-none"
            style={{
              ...baseStyle,
              fontSize: `${particle.size}px`,
              filter: 'drop-shadow(0 0 12px rgba(255, 255, 0, 0.9))',
              textShadow: '0 0 15px rgba(255, 255, 0, 0.8)'
            }}
          >
            🌟
          </div>
        )
      case 'sparkle':
        return (
          <div
            key={particle.id}
            className="absolute select-none pointer-events-none"
            style={{
              ...baseStyle,
              fontSize: `${particle.size}px`,
              filter: 'drop-shadow(0 0 10px rgba(255, 192, 203, 0.8))',
              textShadow: '0 0 12px rgba(255, 192, 203, 0.7)'
            }}
          >
            💫
          </div>
        )
      default: // circle
        return (
          <div
            key={particle.id}
            className="absolute rounded-full bg-gold"
            style={{
              ...baseStyle,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              boxShadow: `0 0 ${particle.size * 2}px rgba(255, 215, 0, 0.5)`
            }}
          />
        )
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map(renderParticle)}
      
      {/* 额外的装饰元素 - 增加更多福字和金元宝 */}
      <div className="absolute top-10 left-10 text-4xl opacity-20 animate-float">🏮</div>
      <div className="absolute top-20 right-20 text-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>🧧</div>
      <div className="absolute bottom-20 left-20 text-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}>🎋</div>
      <div className="absolute bottom-10 right-10 text-4xl opacity-20 animate-float" style={{ animationDelay: '0.5s' }}>🎊</div>
      
      {/* 新增的福字和金元宝装饰 */}
      <div className="absolute top-1/4 left-1/4 text-5xl opacity-15 animate-pulse" style={{ 
        color: '#ff6b6b', 
        textShadow: '0 0 20px rgba(255, 107, 107, 0.5)',
        animationDelay: '1.5s' 
      }}>
        💎
      </div>
      <div className="absolute top-3/4 right-1/4 text-4xl opacity-15 animate-bounce" style={{ animationDelay: '2.5s' }}>
        💰
      </div>
      
      {/* 增加更多🌟、💫装饰元素，重点分布在中间和右侧 */}
      <div className="absolute top-1/2 left-40 text-4xl opacity-20 animate-pulse" style={{ 
        textShadow: '0 0 15px rgba(255, 255, 0, 0.8)',
        animationDelay: '3s' 
      }}>
        🌟
      </div>
      <div className="absolute bottom-1/3 right-40 text-3xl opacity-20 animate-float" style={{ 
        textShadow: '0 0 12px rgba(255, 192, 203, 0.7)',
        animationDelay: '1.8s' 
      }}>
        💫
      </div>
      <div className="absolute top-1/3 right-1/3 text-3xl opacity-25 animate-bounce" style={{ 
        textShadow: '0 0 15px rgba(255, 255, 0, 0.8)',
        animationDelay: '0.8s' 
      }}>
        🌟
      </div>
      <div className="absolute top-2/3 left-1/2 text-4xl opacity-18 animate-pulse" style={{ 
        textShadow: '0 0 12px rgba(255, 192, 203, 0.7)',
        animationDelay: '2.2s' 
      }}>
        💫
      </div>
      <div className="absolute top-1/6 right-1/6 text-3xl opacity-22 animate-float" style={{ 
        textShadow: '0 0 15px rgba(255, 255, 0, 0.8)',
        animationDelay: '4s' 
      }}>
        🌟
      </div>
      <div className="absolute bottom-1/6 left-2/3 text-3xl opacity-20 animate-bounce" style={{ 
        textShadow: '0 0 12px rgba(255, 192, 203, 0.7)',
        animationDelay: '3.5s' 
      }}>
        💫
      </div>
      <div className="absolute top-1/5 left-3/5 text-4xl opacity-16 animate-pulse" style={{ 
        textShadow: '0 0 15px rgba(255, 255, 0, 0.8)',
        animationDelay: '1.2s' 
      }}>
        🌟
      </div>
      <div className="absolute bottom-2/5 right-1/5 text-3xl opacity-24 animate-float" style={{ 
        textShadow: '0 0 12px rgba(255, 192, 203, 0.7)',
        animationDelay: '2.8s' 
      }}>
        💫
      </div>
    </div>
  )
}