import React from 'react';
import { Plus, Shield, RefreshCw, AlertTriangle, Play, Pause } from 'lucide-react';

interface TacticalControlsProps {
  onAddBreakthrough: () => void;
  onResetSectors: () => void;
  onTriggerShock: () => void;
  isLiveSimulating: boolean;
  onToggleLiveSim: () => void;
}

export const TacticalControls: React.FC<TacticalControlsProps> = ({
  onAddBreakthrough,
  onResetSectors,
  onTriggerShock,
  isLiveSimulating,
  onToggleLiveSim,
}) => {
  return (
    <div className="bg-slate-900 border-t border-slate-800 px-4 py-2 text-xs font-mono text-slate-300 flex items-center justify-between flex-wrap gap-3 z-30">
      <div className="flex items-center gap-3">
        <span className="text-slate-400 font-bold flex items-center gap-1">
          <Shield className="w-3.5 h-3.5 text-cyan-400" /> 战术控制台操作 (Tactical Directives)
        </span>
        <span className="text-slate-700">|</span>

        {/* Add Breakthrough Stronghold */}
        <button
          onClick={onAddBreakthrough}
          className="flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-950 border border-emerald-500/60 text-emerald-300 hover:bg-emerald-900 transition-all shadow-[0_0_8px_rgba(0,255,157,0.2)]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>🏰 标注新攻克据点 (Breakthrough)</span>
        </button>

        {/* Reset State */}
        <button
          onClick={onResetSectors}
          className="flex items-center gap-1.5 px-3 py-1 rounded bg-slate-950 border border-slate-700 text-slate-300 hover:bg-slate-800 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          <span>重置战术态势</span>
        </button>
      </div>

      <div className="flex items-center gap-3">
        {/* Market Shock Simulation */}
        <button
          onClick={onTriggerShock}
          className="flex items-center gap-1.5 px-3 py-1 rounded bg-rose-950 border border-rose-500/60 text-rose-300 hover:bg-rose-900 transition-all"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
          <span>⚡ 演练：全盘突发大退潮 (触发熔断)</span>
        </button>

        {/* Live Simulation Play/Pause */}
        <button
          onClick={onToggleLiveSim}
          className={`flex items-center gap-1.5 px-3 py-1 rounded border transition-all ${
            isLiveSimulating
              ? 'bg-cyan-950 border-cyan-400 text-cyan-300 shadow-[0_0_10px_rgba(0,242,255,0.4)]'
              : 'bg-slate-950 border-slate-700 text-slate-400'
          }`}
        >
          {isLiveSimulating ? <Pause className="w-3.5 h-3.5 text-cyan-400" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isLiveSimulating ? '暂停盘口模拟' : '开启 1-Min 盘口模拟'}</span>
        </button>
      </div>
    </div>
  );
};
