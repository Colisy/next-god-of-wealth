'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import CaishenResult from '@/components/CaishenResult';
import CaishenAnimation from '@/components/CaishenAnimation';
import ParticleEffect from '@/components/ParticleEffect';

// 动态导入 PenguinSelection 组件，避免 SSR 问题
const PenguinSelection = dynamic(
  () => import('@/components/PenguinSelection'),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gold text-2xl">🎎 企鹅飞奔而来中...</div>
      </div>
    ),
  }
);

interface Scenario {
  id: string;
  title: string;
  color: string;
  desc: string;
}

export default function Home() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showSelection, setShowSelection] = useState(true);
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(
    null
  );

  // 将场景映射为表单数据
  const mapScenarioToFormData = (scenario: Scenario) => {
    const mappings: Record<
      string,
      { status: string; goal: string; mood: string }
    > = {
      health: { status: '累', goal: '健康', mood: '3' },
      study: { status: '忙', goal: '学习', mood: '4' },
      family: { status: '顺', goal: '家庭', mood: '5' },
      career: { status: '忙', goal: '晋升', mood: '4' },
      love: { status: '顺', goal: '爱情', mood: '5' },
      wealth: { status: '忙', goal: '赚钱', mood: '4' },
      luck: { status: '顺', goal: '好运', mood: '5' },
      peace: { status: '累', goal: '平安', mood: '3' },
      friend: { status: '顺', goal: '人脉', mood: '4' },
      growth: { status: '忙', goal: '成长', mood: '4' },
      travel: { status: '顺', goal: '出行', mood: '5' },
      calm: { status: '累', goal: '心境', mood: '3' },
    };
    return (
      mappings[scenario.id] || { status: '顺', goal: '心想事成', mood: '4' }
    );
  };

  const handleCardSelect = async (scenario: Scenario) => {
    setSelectedScenario(scenario);
    setShowSelection(false);
    setLoading(true);
    setShowResult(false);

    // 将选中的场景转换为对应的表单数据
    const formData = mapScenarioToFormData(scenario);

    try {
      const response = await fetch('/api/caishen', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          scenario: scenario.title, // 额外传递场景信息
        }),
      });

      const data = await response.json();
      setResult(data.result);

      // 延迟显示结果，增加仪式感
      setTimeout(() => {
        setLoading(false);
        setShowResult(true);
      }, 3000);
    } catch (error) {
      console.error('请求失败:', error);
      setResult('财神暂时无法回应，请稍后再试...');
      setLoading(false);
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setResult('');
    setShowResult(false);
    setLoading(false);
    setShowSelection(true);
    setSelectedScenario(null);
  };

  if (showSelection) {
    return (
      <main className="min-h-screen relative overflow-hidden">
        {/* 背景粒子效果 */}
        <ParticleEffect />

        {/* 企鹅选择页面 */}
        <PenguinSelection onCardSelect={handleCardSelect} />
      </main>
    );
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* 背景粒子效果 */}
      <ParticleEffect />

      {/* 主要内容 */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* 标题区域 */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-gold mb-4 text-glow title">
            🐧 鹅神 · 赐福
          </h1>
          <p className="text-xl text-yellow-200 mb-8 subtitle">
            {selectedScenario
              ? `为您的「${selectedScenario.title}」赐福`
              : '个性化智能祝福，理性引导人生'}
          </p>
        </div>

        {/* 财神动画区域 */}
        {loading && (
          <div className="flex justify-center mb-8">
            <CaishenAnimation loading={loading} />
          </div>
        )}

        {/* 结果区域 */}
        <div className="max-w-4xl mx-auto">
          {showResult ? (
            <CaishenResult result={result} onReset={handleReset} />
          ) : (
            <div className="text-center">
              <div className="text-2xl text-gold mb-6">
                企鹅财神正在为您的「{selectedScenario?.title}」实现专属梦想...
              </div>
              <div className="text-lg text-yellow-200 opacity-80 mb-8">
                {selectedScenario?.desc}
              </div>

              {/* AI Loading 动画 */}
              <div className="flex flex-col items-center space-y-6">
                {/* 旋转的企鹅圈 */}
                <div className="relative w-24 h-24">
                  <div className="absolute inset-0 border-4 border-gold/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-transparent border-t-gold rounded-full animate-spin"></div>
                  <div className="absolute inset-2 flex items-center justify-center">
                    <span className="text-3xl animate-pulse">🐧</span>
                  </div>
                </div>

                {/* 加载状态文字 */}
                <div className="flex items-center space-x-2 text-gold">
                  <span className="text-lg font-medium">AI 智能分析中</span>
                  <div className="flex space-x-1">
                    <div
                      className="w-2 h-2 bg-gold rounded-full animate-bounce"
                      style={{ animationDelay: '0ms' }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gold rounded-full animate-bounce"
                      style={{ animationDelay: '150ms' }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gold rounded-full animate-bounce"
                      style={{ animationDelay: '300ms' }}
                    ></div>
                  </div>
                </div>

                {/* 进度提示 */}
                <div className="text-sm text-yellow-200/70 max-w-md">
                  正在调用 DeepSeek-V3.1 模型为您生成个性化祝福，请稍候...
                </div>

                {/* 装饰性元素 */}
                <div className="flex space-x-4 text-2xl opacity-60">
                  <span
                    className="animate-pulse"
                    style={{ animationDelay: '0s' }}
                  >
                    ✨
                  </span>
                  <span
                    className="animate-pulse"
                    style={{ animationDelay: '0.5s' }}
                  >
                    🎊
                  </span>
                  <span
                    className="animate-pulse"
                    style={{ animationDelay: '1s' }}
                  >
                    💫
                  </span>
                  <span
                    className="animate-pulse"
                    style={{ animationDelay: '1.5s' }}
                  >
                    🌟
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
