'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'


interface Scenario {
  id: string
  title: string
  color: string
  desc: string
}

interface PenguinSelectionProps {
  onCardSelect: (scenario: Scenario) => void
}

export default function PenguinSelection({ onCardSelect }: PenguinSelectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<any>(null)
  const [hoveredCard, setHoveredCard] = useState<Scenario | null>(null)
  const [hoveredCardThumb, setHoveredCardThumb] = useState<string | null>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const scenarios: Scenario[] = [
      { id: 'health', title: '健康平安', color: '#4caf50', desc: '身强体健，活力满满，平安顺遂。' },
      { id: 'study', title: '学业有成', color: '#2196f3', desc: '智慧常伴，学业精进，金榜题名。' },
      { id: 'family', title: '家庭和睦', color: '#ff9800', desc: '家人安康，和睦相处，温馨美满。' },
      { id: 'career', title: '事业腾飞', color: '#9c27b0', desc: '步步高升，前程似锦，成就非凡。' },
      { id: 'love', title: '婚姻美满', color: '#e91e63', desc: '相濡以沫，甜蜜幸福，白头偕老。' },
      { id: 'wealth', title: '财运亨通', color: '#ffd700', desc: '财源广进，投资有道，富贵满堂。' },
      { id: 'luck', title: '好运连连', color: '#00bcd4', desc: '吉星高照，好运不断，心想事成。' },
      { id: 'peace', title: '平安顺遂', color: '#8bc34a', desc: '出入平安，逢凶化吉，处处顺利。' },
      { id: 'friend', title: '人脉广进', color: '#ff7043', desc: '贵人相助，朋友相伴，合作顺利。' },
      { id: 'growth', title: '自我成长', color: '#3f51b5', desc: '保持好奇，不断精进，持续突破。' },
      { id: 'travel', title: '出行顺利', color: '#26c6da', desc: '旅途平安，风景常伴，安全抵达。' },
      { id: 'calm', title: '心境安宁', color: '#cddc39', desc: '内心澄明，情绪平稳，身心合一。' }
    ]

    class PenguinCardScene {
      canvas: HTMLCanvasElement
      scene: THREE.Scene
      camera!: THREE.PerspectiveCamera  // 使用 ! 断言，表示会在构造函数中初始化
      renderer!: THREE.WebGLRenderer    // 使用 ! 断言，表示会在构造函数中初始化
      clock: THREE.Clock
      cardContainer: THREE.Group
      cards: THREE.Mesh[]
      raycaster: THREE.Raycaster
      mouse: THREE.Vector2
      manualAuto: boolean
      isHovering: boolean
      spinSpeed: number
      settled: boolean
      transitionProgress: number
      penguinShape: THREE.Vector3[]
      animationId: number | null

      constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas
        this.scene = new THREE.Scene()
        this.clock = new THREE.Clock()
        this.cardContainer = new THREE.Group()
        this.cards = []
        this.raycaster = new THREE.Raycaster()
        this.mouse = new THREE.Vector2()
        this.manualAuto = true
        this.isHovering = false
        this.spinSpeed = 0.01
        this.settled = false
        this.transitionProgress = 0
        this.animationId = null

        console.log('🐧 开始初始化企鹅场景...')
        this.penguinShape = this.buildPenguinShape(scenarios.length)
        console.log('🐧 企鹅形状构建完成，点数:', this.penguinShape.length)
        this.setupScene()
        this.setupLights()
        this.createCards()
        this.bindEvents()
        this.animate()

        // 2秒后自动摆成企鹅形状
        console.log('🐧 设置200ms后转换为企鹅形状的定时器...')
        setTimeout(() => {
          console.log('🐧 200ms定时器触发，开始转换企鹅形状')
          this.toPenguinShape()
        }, 200)
      }

      setupScene() {
        this.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000)
        this.camera.position.set(0, 5, 22)
        this.camera.lookAt(0, 2, 0)

        this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true })
        this.renderer.setSize(window.innerWidth, window.innerHeight)
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        
        // 兼容新旧版本的颜色空间设置
        if ('outputEncoding' in this.renderer) {
          (this.renderer as any).outputEncoding = (THREE as any).sRGBEncoding
        } else if ('outputColorSpace' in this.renderer) {
          (this.renderer as any).outputColorSpace = THREE.SRGBColorSpace
        }

          // 设置色调映射让画面更亮
        if ('toneMapping' in this.renderer) {
          (this.renderer as any).toneMapping = 4; // THREE.ACESFilmicToneMapping 的值是 4
          (this.renderer as any).toneMappingExposure = 1.5; // 增加曝光度
        }
        
        this.renderer.shadowMap.enabled = true

        this.scene.fog = new THREE.Fog(0x111827, 25, 80)
        this.scene.add(this.cardContainer)
      }

      setupLights() {
        this.scene.add(new THREE.AmbientLight(0xffffff, 0.5))
        const dir = new THREE.DirectionalLight(0xffffff, 0.9)
        dir.position.set(8, 18, 10)
        dir.castShadow = true
        this.scene.add(dir)

        const colors = [0xff6b6b, 0x4dabf7, 0xffd93d, 0x00e5ff]
        colors.forEach((c, i) => {
          const pl = new THREE.PointLight(c, 0.7, 50)
          const ang = (i / colors.length) * Math.PI * 2
          pl.position.set(Math.cos(ang) * 16, 6 + i, Math.sin(ang) * 16)
          this.scene.add(pl)
        })
      }

      createCards() {
        const radius = 12
        scenarios.forEach((scenario, idx) => {
          const { mesh: card, dataUrl } = this.buildCardMesh(scenario)
          const angle = (idx / scenarios.length) * Math.PI * 2
          card.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius)
          card.lookAt(0, 2, 0)
          card.userData = {
            scenario,
            thumb: dataUrl,
            initial: card.position.clone(),
            target: this.penguinShape[idx].clone(), // 确保目标位置被正确设置
            hovering: false,
            selected: false,
          }
          this.cards.push(card)
          this.cardContainer.add(card)
        })
        
        console.log('🐧 卡片创建完成，企鹅形状点数:', this.penguinShape.length)
        this.penguinShape.forEach((pos, idx) => {
          console.log(`🐧 企鹅位置 ${idx}: (${pos.x.toFixed(2)}, ${pos.y.toFixed(2)}, ${pos.z.toFixed(2)})`)
        })
      }

      buildCardMesh(scenario: Scenario) {
        const { texture, dataUrl } = this.buildCardTexture(scenario)
        const material = new THREE.MeshStandardMaterial({
          map: texture,
          roughness: 0.45,
          metalness: 0.25,
          side: THREE.DoubleSide,
          // transparent:true,// 启用透明度支持
          // alphaTest: 0.1,
          // 设置 alpha 测试阈值
          // 移除透明度设置，恢复原版效果
        })
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.8), material)
        mesh.castShadow = true
        mesh.receiveShadow = true
        return { mesh, dataUrl }
      }

      buildCardTexture(scenario: Scenario) {
        const canvas = document.createElement('canvas')
        canvas.width = 256;
        canvas.height = 320;
        const ctx = canvas.getContext('2d')!

        // 背景
        ctx.fillStyle = '#0f172a'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height)
        grad.addColorStop(0, this.addAlpha(scenario.color, 0.9))
        grad.addColorStop(1, this.addAlpha('#000000', 0.75))
        ctx.fillStyle = grad
        ctx.fillRect(16, 16, canvas.width - 32, canvas.height - 32)

        // 标题
        ctx.fillStyle = '#ffd700'
        ctx.font = 'bold 42px "PingFang SC", "Microsoft YaHei", sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(scenario.title, canvas.width / 2, 90)

        // 描述
        ctx.fillStyle = '#f8fafc'
        ctx.font = '24px "PingFang SC", "Microsoft YaHei", sans-serif'
        this.wrapText(ctx, scenario.desc, canvas.width / 2, 150, canvas.width - 60, 32)

        // 图标圆
        ctx.beginPath()
        ctx.fillStyle = this.addAlpha('#ffffff', 0.12)
        ctx.arc(canvas.width / 2, canvas.height - 110, 60, 0, Math.PI * 2)
        ctx.fill()

        // 图标
        ctx.fillStyle = '#ffd700'
        ctx.font = '64px "Segoe UI Emoji"'
        const iconMap: Record<string, string> = {
          health: '🍃', study: '📚', family: '🏠', career: '🚀', love: '💕', wealth: '💰',
          luck: '🍀', peace: '🕊️', friend: '🤝', growth: '🌱', travel: '✈️', calm: '🧘'
        }
        const icon = iconMap[scenario.id] || '🎁'
        ctx.fillText(icon, canvas.width / 2, canvas.height - 90)

        const texture = new THREE.CanvasTexture(canvas)
        
        // 兼容新旧版本的颜色空间设置
        if ('encoding' in texture) {
          (texture as any).encoding = (THREE as any).sRGBEncoding
        } else if ('colorSpace' in texture) {
          (texture as any).colorSpace = THREE.SRGBColorSpace
        }
        
        const dataUrl = canvas.toDataURL('image/png')
        return { texture, dataUrl }
      }

      addAlpha(color: string, a: number) {
        const c = new THREE.Color(color)
        return `rgba(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)}, ${a})`
      }

      wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
        const words = text.split('')
        let line = ''
        for (let i = 0; i < words.length; i++) {
          const testLine = line + words[i]
          const metrics = ctx.measureText(testLine)
          if (metrics.width > maxWidth && i > 0) {
            ctx.fillText(line, x, y)
            line = words[i]
            y += lineHeight
          } else {
            line = testLine
          }
        }
        ctx.fillText(line, x, y)
      }

      buildPenguinShape(count: number): THREE.Vector3[] {
        // 放大企鹅形状，让企鹅看起来更大
        const scale = 1.4 // 放大1.4倍
        const pts = [
          { x: 0, y: 5.2, z: 0 },
          { x: -1.1, y: 4.6, z: 0.2 },
          { x: 1.1, y: 4.6, z: -0.2 },
          { x: 0, y: 3.8, z: 0.8 },
          { x: -2.6, y: 2.5, z: 0.4 },
          { x: 2.6, y: 2.5, z: -0.4 },
          { x: -1.6, y: 1.0, z: 0.6 },
          { x: 1.6, y: 1.0, z: -0.6 },
          { x: 0, y: 0.5, z: 0 },
          { x: -1.2, y: -1.5, z: 0.5 },
          { x: 1.2, y: -1.5, z: -0.5 },
          { x: 0, y: -3.0, z: 0 },
        ]
        const extra = []
        const needed = Math.max(0, count - pts.length)
        for (let i = 0; i < needed; i++) {
          const ang = (i / needed) * Math.PI * 2
          extra.push({ 
            x: Math.cos(ang) * 2.8 * scale, 
            y: -0.5 + Math.sin(ang) * 2.2 * scale, 
            z: Math.sin(ang) * 0.6 * scale 
          })
        }
        return pts.concat(extra).slice(0, count).map(p => new THREE.Vector3(p.x * scale, p.y * scale, p.z * scale))
      }

      bindEvents() {
        const handleResize = () => {
          this.camera.aspect = window.innerWidth / window.innerHeight
          this.camera.updateProjectionMatrix()
          this.renderer.setSize(window.innerWidth, window.innerHeight)
        }

        const handleMouseMove = (event: MouseEvent) => {
          this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1
          this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

          this.raycaster.setFromCamera(this.mouse, this.camera)
          const intersects = this.raycaster.intersectObjects(this.cards)

          this.cards.forEach(c => {
            if (c.userData.hovering && !c.userData.selected) c.scale.setScalar(1)
            c.userData.hovering = false
          })

          if (intersects.length > 0) {
            const card = intersects[0].object as THREE.Mesh
            this.isHovering = true
            card.userData.hovering = true
            if (!card.userData.selected) card.scale.setScalar(1.16)
            setHoveredCard(card.userData.scenario)
            setHoveredCardThumb(card.userData.thumb) // 设置缩略图
            this.updateAutoSpin()
          } else {
            this.isHovering = false
            setHoveredCard(null)
            setHoveredCardThumb(null) // 清除缩略图
            this.updateAutoSpin()
          }
        }

        const handleClick = () => {
          this.raycaster.setFromCamera(this.mouse, this.camera)
          const intersects = this.raycaster.intersectObjects(this.cards)
          if (intersects.length === 0) return
          
          const card = intersects[0].object as THREE.Mesh
          this.cards.forEach(c => {
            c.userData.selected = false
            if (!c.userData.hovering) c.scale.setScalar(1)
          })
          card.userData.selected = true
          card.scale.setScalar(1.3)
          
          // 设置选中卡片的信息和背景图
          setHoveredCard(card.userData.scenario)
          setHoveredCardThumb(card.userData.thumb)
          
          // 调用选择回调
          onCardSelect(card.userData.scenario)
        }

        window.addEventListener('resize', handleResize)
        this.canvas.addEventListener('mousemove', handleMouseMove)
        this.canvas.addEventListener('click', handleClick)

        return () => {
          window.removeEventListener('resize', handleResize)
          this.canvas.removeEventListener('mousemove', handleMouseMove)
          this.canvas.removeEventListener('click', handleClick)
        }
      }

      toPenguinShape() {
        console.log('🐧 开始转换为企鹅形状...')
        this.settled = true
        this.transitionProgress = 0
        this.updateAutoSpin()
      }

      updateAutoSpin() {
        // 企鹅形状后继续旋转，悬停时暂停
        // this.autoSpin = this.manualAuto && !this.isHovering
      }

      shouldSpin() {
        return this.manualAuto && !this.isHovering
      }

      animate() {
        this.animationId = requestAnimationFrame(() => this.animate())
        const t = this.clock.getElapsedTime()

        // 旋转
        if (this.shouldSpin()) {
          this.cardContainer.rotation.y += this.spinSpeed
        }

        // 卡片轻微浮动
        this.cards.forEach((card, cardIdx) => {
          card.position.y += Math.sin(t * 2 + cardIdx) * 0.003
        })

        // 收拢到企鹅形状
        if (this.settled && this.transitionProgress < 1) {
          this.transitionProgress = Math.min(1, this.transitionProgress + 0.01)
          this.cards.forEach((card, idx) => {
            const target = this.penguinShape[idx]
            card.position.lerp(target, this.transitionProgress * 0.1 + 0.02)
            card.lookAt(0, 2, 0)
          })
          
          console.log(`🐧 企鹅形状转换进度: ${(this.transitionProgress * 100).toFixed(1)}%`)
          
          // 调试信息
          if (this.transitionProgress >= 1) {
            console.log('🐧 企鹅形状转换完成！')
          }
        }

        this.renderer.render(this.scene, this.camera)
      }

      destroy() {
        if (this.animationId) {
          cancelAnimationFrame(this.animationId)
        }
        this.renderer.dispose()
      }
    }

    const scene = new PenguinCardScene(canvasRef.current)
    sceneRef.current = scene

    return () => {
      scene.destroy()
    }
  }, [onCardSelect])

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" />
      
      {/* UI 覆盖层 */}
      <div className="absolute inset-0 pointer-events-none z-10 flex flex-col items-center justify-between p-8">
        {/* 标题区域 */}
        <div className="text-center">
          <div className="title font-bold text-gold mb-2 text-glow">
            🐧 鹅神 · 赐福
          </div>
          <div className="subtitle text-yellow-200 opacity-90">
            选择你的祥瑞企鹅祈福卡片
          </div>
        </div>

        {/* 信息面板 */}
        {hoveredCard && (
          <div 
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-72 max-w-[70vw] min-h-[200px] bg-black/45 border border-gold/35 rounded-2xl p-5 backdrop-blur-lg shadow-2xl transition-opacity duration-300"
            style={{
              backgroundImage: hoveredCardThumb 
                ? `linear-gradient(160deg, rgba(0,0,0,0.55), rgba(0,0,0,0.75)), url(${hoveredCardThumb})`
                : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="text-xl font-bold text-gold mb-3 text-shadow">
              {hoveredCard.title}
            </div>
            <div className="text-base leading-relaxed text-white/95 text-shadow">
              {hoveredCard.desc}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}