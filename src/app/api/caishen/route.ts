import { NextRequest, NextResponse } from 'next/server'

// HAI API 配置
const HAI_API_KEY = 'sk-cfa87ed7-f671-4e47-88b2-fb30d52d0311'
const HAI_API_URL = 'https://api.haihub.cn/v1/chat/completions'

// 获取农历信息（简化版）
const getLunarInfo = (date: Date) => {
  const month = date.getMonth() + 1
  
  // 简化的农历月份对应
  const lunarMonths = [
    '正月', '二月', '三月', '四月', '五月', '六月',
    '七月', '八月', '九月', '十月', '冬月', '腊月'
  ]
  
  // 简化处理，实际项目中可以使用专业的农历转换库
  const lunarMonth = lunarMonths[(month - 1 + 1) % 12] // 简单偏移
  return `农历${lunarMonth}`
}

// 获取时辰信息
const getTimeSlot = (hour: number) => {
  const timeSlots = [
    { name: '子时', desc: '夜深人静，适合思考规划' }, // 23-1
    { name: '丑时', desc: '夜深时分，宜休息养神' }, // 1-3
    { name: '寅时', desc: '清晨时光，适合学习' }, // 3-5
    { name: '卯时', desc: '日出东方，朝气蓬勃' }, // 5-7
    { name: '辰时', desc: '上午时光，精力充沛' }, // 7-9
    { name: '巳时', desc: '上午黄金时间，效率最高' }, // 9-11
    { name: '午时', desc: '正午时分，阳气最盛' }, // 11-13
    { name: '未时', desc: '下午时光，适合沟通' }, // 13-15
    { name: '申时', desc: '下午黄金时间，思维活跃' }, // 15-17
    { name: '酉时', desc: '傍晚时分，适合总结' }, // 17-19
    { name: '戌时', desc: '黄昏时光，宜放松身心' }, // 19-21
    { name: '亥时', desc: '夜晚时分，适合休息' }  // 21-23
  ]
  
  let slotIndex
  if (hour >= 23 || hour < 1) slotIndex = 0
  else slotIndex = Math.floor((hour + 1) / 2)
  
  const slot = timeSlots[slotIndex]
  return `${slot.name}（${slot.desc}）`
}

// 调用真实AI API生成财神祝福
const generateAIBlessing = async (status: string, goal: string, mood: string, scenario?: string) => {
  // 获取当前日期时间信息
  const now = new Date()
  const currentDate = now.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
  const currentTime = now.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })
  
  // 获取农历信息（简化版）
  const lunarInfo = getLunarInfo(now)
  
  // 获取时辰信息
  const timeSlot = getTimeSlot(now.getHours())
  
  const prompt = `你是一个现代财神，不算命，不迷信。你的职责是用理性方式给予祝福和建议。

当前时间信息：
- 公历日期：${currentDate}
- 当前时间：${currentTime}
- 农历信息：${lunarInfo}
- 时辰：${timeSlot}

用户信息：
- 当前状态：${status}
- 近期目标：${goal}
- 今日心情（1-5分）：${mood}
${scenario ? `- 选择场景：${scenario}` : ''}

请严格按格式输出：

【财神赐福】
（1-2句温暖、有力量的话，不玄幻，结合用户的具体情况和当前时间）

【今日财运解读】
（结合状态、目标和当前日期时间，偏理性分析，不承诺结果，给出实用的人生建议。可以提到今天是周几、什么时间段，以及适合做什么类型的事情）

【财神建议】
- 建议1（结合当前时间段，给出具体可执行的行动建议）
- 建议2（可选补充建议，考虑时间因素）

语气要求：
- 温和、自信、有智慧
- 不夸大、不承诺不切实际的结果
- 像一位理性的人生导师
- 结合现代生活实际情况和时间节奏`

  try {
    const response = await fetch(HAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${HAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'DeepSeek-V3.1',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 800,
        stream: false
      })
    })

    if (!response.ok) {
      throw new Error(`HAI API请求失败: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    
    if (data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.content
    } else {
      throw new Error('AI响应格式异常')
    }
  } catch (error) {
    console.error('AI API调用失败:', error)
    // 如果AI API失败，返回备用祝福
    return generateFallbackBlessing(status, goal, scenario)
  }
}

// 备用祝福生成函数（当AI API失败时使用）
const generateFallbackBlessing = (status: string, goal: string, scenario?: string) => {
  const scenarioText = scenario || goal
  
  // 获取当前时间信息
  const now = new Date()
  const currentDate = now.toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
  const timeSlot = getTimeSlot(now.getHours())
  
  return `【财神赐福】
愿你在这个${currentDate}，在追求「${scenarioText}」的路上步步为营，每一份努力都能收获相应的回报。

【今日财运解读】
今天是${currentDate}，当前${timeSlot}。你的「${status}」状态显示正处在积累阶段，虽然可能感到压力，但这正是成长和突破的前奏。在这个时间段，保持耐心和专注，机会会在合适的时候出现。

【财神建议】
- 利用当前时间段的特点，专注完成一件对「${scenarioText}」有帮助的具体事情
- 保持积极心态，相信自己的能力和努力会带来好结果`
}

export async function POST(request: NextRequest) {
  try {
    const { status, goal, mood, scenario } = await request.json()
    
    // 参数验证
    if (!status || !goal || !mood) {
      return NextResponse.json(
        { error: '参数不完整' },
        { status: 400 }
      )
    }

    console.log('收到请求参数:', { status, goal, mood, scenario })

    // 调用真实AI API生成祝福
    const result = await generateAIBlessing(status, goal, mood, scenario)

    console.log('AI生成结果:', result)

    return NextResponse.json({ result })
    
  } catch (error) {
    console.error('API错误:', error)
    
    // 如果出错，返回备用祝福
    const { status, goal, scenario } = await request.json().catch(() => ({}))
    const fallbackResult = generateFallbackBlessing(status || '忙', goal || '成功', scenario)
    
    return NextResponse.json({ 
      result: fallbackResult,
      warning: 'AI服务暂时不可用，返回备用祝福'
    })
  }
}
