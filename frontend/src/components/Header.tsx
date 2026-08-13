import React from 'react';
import type { MetaModelStatus } from '../types/msa';
import { Shield, Brain, Zap, AlertTriangle, Radio, Volume2, VolumeX, Eye, Layers } from 'lucide-react';

interface HeaderProps {
  metaStatus: MetaModelStatus;
  activeView: 'MAP' | 'LAYERS';
  onToggleView: (view: 'MAP' | 'LAYERS') => void;
  isAudioOn: boolean;
  onToggleAudio: () => void;
  isLiveSimulating: boolean;
  onToggleLiveSim: () => void;
  onTriggerShock: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  metaStatus,
  activeView,
  onToggleView,
  isAudioOn,
  onToggleAudio,
  isLiveSimulating,
  onToggleLiveSim,
  onTriggerShock,
}) => {
  return (
    <header className="bg-slate-950/90 border-b border-cyan-500/30 backdrop-blur-md px-4 py-3 text-slate-100 flex flex-wrap items-center justify-between gap-4 shadow-[0_4px_25px_rgba(0,242,255,0.15)] relative z-30">
      {/* Title & Brand */}
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-cyan-950 border border-cyan-400/50 shadow-[0_0_15px_rgba(0,242,255,0.4)]">
          <Shield className="w-6 h-6 text-cyan-400 animate-pulse" />
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-lg tracking-wider text-cyan-300 font-mono">
              MSA 股市态势感知指挥控制台
            </h1>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/50 text-cyan-300">
              v2.5 Tactical
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono flex items-center gap-2">
            <span>自适应元模型多维决策网络</span>
            <span className="text-cyan-500">|</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <Radio className="w-3 h-3 animate-pulse" /> {metaStatus.lastUpdated}
            </span>
          </p>
        </div>
      </div>

      {/* Meta Model Key Metrics */}
      <div className="flex items-center gap-4 flex-wrap">
        {/* Regime Score Gauge */}
        <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-700/60 rounded-lg px-3 py-1.5 shadow-inner">
          <Brain className="w-5 h-5 text-purple-400" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">大势估值得分</div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold font-mono text-purple-300">{metaStatus.regimeScore}</span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-purple-950 border border-purple-500/40 text-purple-300 font-sans">
                {metaStatus.regimeState}
              </span>
            </div>
          </div>
        </div>

        {/* Entropy Indicator */}
        <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-700/60 rounded-lg px-3 py-1.5 shadow-inner">
          <Zap className="w-5 h-5 text-cyan-400" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">信号熵 (Entropy)</div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold font-mono text-cyan-400">{metaStatus.entropy}</span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-sans">
                {metaStatus.entropyState}
              </span>
            </div>
          </div>
        </div>

        {/* Recommended Position */}
        <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-700/60 rounded-lg px-3 py-1.5 shadow-inner">
          <Shield className="w-5 h-5 text-emerald-400" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">元模型建议仓位</div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold font-mono text-emerald-400">{metaStatus.recommendedPosition}%</span>
              <span className="text-xs text-slate-400 font-mono">VaR: {metaStatus.varRisk}%</span>
            </div>
          </div>
        </div>

        {/* Global Fuse Status */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono text-xs font-semibold ${
          metaStatus.isFused
            ? 'bg-rose-950/80 border-rose-500/80 text-rose-300 animate-bounce'
            : 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
        }`}>
          {metaStatus.isFused ? (
            <>
              <AlertTriangle className="w-4 h-4 text-rose-400 animate-spin" />
              <span>⚠ 全局熔断触发中</span>
            </>
          ) : (
            <>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>🟢 态势正常 (防线完好)</span>
            </>
          )}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-2">
        {/* View Switcher */}
        <div className="flex bg-slate-900 border border-slate-700 rounded-lg p-1">
          <button
            onClick={() => onToggleView('MAP')}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs rounded font-medium transition-all ${
              activeView === 'MAP'
                ? 'bg-cyan-600 text-white shadow-[0_0_10px_rgba(0,242,255,0.5)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            四象限战术地图
          </button>
          <button
            onClick={() => onToggleView('LAYERS')}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs rounded font-medium transition-all ${
              activeView === 'LAYERS'
                ? 'bg-cyan-600 text-white shadow-[0_0_10px_rgba(0,242,255,0.5)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            五层架构视图
          </button>
        </div>

        {/* Live Simulation Ticker Button */}
        <button
          onClick={onToggleLiveSim}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all flex items-center gap-1.5 ${
            isLiveSimulating
              ? 'bg-emerald-950 border-emerald-500 text-emerald-300 shadow-[0_0_12px_rgba(0,255,157,0.3)]'
              : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
          title="切换实时盘口拟合数据流"
        >
          <span className={`w-2 h-2 rounded-full ${isLiveSimulating ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'}`} />
          {isLiveSimulating ? '盘口实时拟合中' : '静态观察'}
        </button>

        {/* Simulated Market Shock Trigger */}
        <button
          onClick={onTriggerShock}
          className="px-2.5 py-1.5 rounded-lg text-xs font-mono bg-rose-950/70 border border-rose-600/60 text-rose-300 hover:bg-rose-900 transition-all flex items-center gap-1"
          title="模拟外部突发冲击事件（测试防线熔断）"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
          突发测试
        </button>

        {/* Audio Toggle */}
        <button
          onClick={onToggleAudio}
          className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-cyan-300 transition-all"
          title={isAudioOn ? '关闭战术音效' : '开启战术音效'}
        >
          {isAudioOn ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
