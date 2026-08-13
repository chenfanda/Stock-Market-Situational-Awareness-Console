import React from 'react';
import { FIVE_LAYERS } from '../data/mockData';
import { Globe, Swords, Target, Zap, Brain, Shield, CheckCircle } from 'lucide-react';

export const FiveLayerMatrix: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-5 h-5 text-cyan-400" />;
      case 'Swords': return <Swords className="w-5 h-5 text-purple-400" />;
      case 'Target': return <Target className="w-5 h-5 text-emerald-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Brain': return <Brain className="w-5 h-5 text-rose-400" />;
      default: return <Shield className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div className="flex-1 bg-slate-950 p-6 overflow-y-auto font-mono text-slate-100 flex flex-col gap-6">
      {/* View Title */}
      <div className="border-b border-cyan-500/30 pb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-cyan-300 flex items-center gap-2">
            🧠 自适应元模型指挥系统 (五层决策网络架构)
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            网络化分布式专家投票 + 注意力权重分配 + 信号熵 (Entropy) 离散度测算
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-xs">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>五层共振熵值: 0.16 (低熵超配)</span>
        </div>
      </div>

      {/* 5 Layer Cards Architecture Flow */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
        {FIVE_LAYERS.map((layer, index) => (
          <div
            key={layer.id}
            className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col gap-3 relative hover:border-cyan-500/50 transition-all shadow-lg group"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                {getIcon(layer.iconName)}
                <span className="font-bold text-sm text-slate-200">{layer.name}</span>
              </div>
              <span className="text-xs font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
                {layer.score}分
              </span>
            </div>

            <div className="text-[11px] text-slate-400 font-sans italic">{layer.subtitle}</div>

            {/* Key Metrics / Details */}
            <div className="flex-1 space-y-2 mt-2">
              {layer.details.map((detail, idx) => (
                <div key={idx} className="bg-slate-950 p-2 rounded border border-slate-800/80 text-xs">
                  <div className="text-[10px] text-slate-400">{detail.label}</div>
                  <div className="font-bold text-slate-200 mt-0.5 text-[11px]">
                    {detail.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Flow Arrow to next layer */}
            {index < FIVE_LAYERS.length - 1 && (
              <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-slate-950 border border-cyan-500/50 items-center justify-center text-cyan-400 text-xs shadow-lg">
                →
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Industry Correlation Matrix Section */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 mt-2">
        <h3 className="font-bold text-sm text-purple-300 flex items-center gap-2 mb-3">
          <Swords className="w-4 h-4 text-purple-400" /> 中观战役层：行业/板块反向翘翘板矩阵 (Correlation Matrix)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex justify-between items-center">
            <div>
              <div className="text-emerald-400 font-bold">数字芯片设计 ↔ 国有大行Ⅲ</div>
              <div className="text-[10px] text-slate-400 mt-0.5">负相关避险对</div>
            </div>
            <span className="font-bold text-rose-400 bg-rose-950 px-2 py-1 rounded border border-rose-500/40">
              r = -0.20
            </span>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex justify-between items-center">
            <div>
              <div className="text-emerald-400 font-bold">CPO 光模块 ↔ 模拟芯片设计</div>
              <div className="text-[10px] text-slate-400 mt-0.5">正向共振协同对</div>
            </div>
            <span className="font-bold text-emerald-400 bg-emerald-950 px-2 py-1 rounded border border-emerald-500/40">
              r = +0.78
            </span>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex justify-between items-center">
            <div>
              <div className="text-emerald-400 font-bold">低空经济 ↔ 白酒Ⅲ</div>
              <div className="text-[10px] text-slate-400 mt-0.5">新质生产力 ↔ 传统消费</div>
            </div>
            <span className="font-bold text-amber-400 bg-amber-950 px-2 py-1 rounded border border-amber-500/40">
              r = -0.35
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
