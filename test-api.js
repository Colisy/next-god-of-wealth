// 测试新的AI API
const testAPI = async () => {
  try {
    console.log('🧪 开始测试AI财神API...')
    
    const response = await fetch('http://localhost:3000/api/caishen', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: '忙',
        goal: '晋升',
        mood: '4',
        scenario: '事业腾飞'
      })
    })
    
    const data = await response.json()
    
    console.log('✅ API响应成功!')
    console.log('📝 响应内容:')
    console.log(data.result)
    
    if (data.warning) {
      console.log('⚠️ 警告:', data.warning)
    }
    
  } catch (error) {
    console.error('❌ API测试失败:', error)
  }
}

// 如果是在Node.js环境中运行
if (typeof window === 'undefined') {
  // 需要安装 node-fetch: npm install node-fetch
  const fetch = require('node-fetch')
  testAPI()
} else {
  // 在浏览器中运行
  testAPI()
}