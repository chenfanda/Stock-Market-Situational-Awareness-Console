import React, { useState } from 'react';
import type { SectorNode } from '../types/msa';
import { Shield, ArrowUpRight, Lock } from 'lucide-react';

interface TacticalMapProps {
  sectors: SectorNode[];
  selectedSectorId: string;
  onSelectSector: (id: string) => void;
  onToggleBreakthrough: (id: string) => void;
  onToggleOscillation: (id: string) => void;
}

export const TacticalMap: React.FC<TacticalMapProps> = ({
  sectors,
  selectedSectorId,
  onSelectSector,
  onToggleBreakthrough,
  onToggleOscillation,
}) => {
  const [filterCategory, setFilterCategory] = useState<'ALL' | '申万三级' | '热门概念' | '行业主线'>('ALL');
  const [showFrontlines, setShowFrontlines] = useState(true);

  const filteredSectors = sectors.filter(
    (s) => filterCategory === 'ALL' || s.category === filterCategory
  );

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 relative overflow-hidden select-none border-r border-slate-800/80">
      {/* Tactical Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#0f2438_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0b1a29_1px,transparent_1px),linear-gradient(to_bottom,#0b1a29_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      {/* Top Map Toolbar & Filters */}
      <div className="relative z-10 px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-mono text-cyan-400 font-bold flex items-center gap-1">
            <Shield className="w-3.5 h-3.5" /> 战术据点与防线地图 (MSA Tactical Radar)
          </span>
          <span className="text-slate-500">|</span>
          {/* Category Filters */}
          <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded border border-slate-800">
            {(['ALL', '申万三级', '热门概念', '行业主线'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono transition-all ${
                  filterCategory === cat
                    ? 'bg-cyan-950 border border-cyan-500/50 text-cyan-300 font-bold shadow-[0_0_8px_rgba(0,242,255,0.3)]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat === 'ALL' ? '全部战区' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tactical Legend */}
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400">
          <label className="flex items-center gap-1 cursor-pointer hover:text-slate-200">
            <input
              type="checkbox"
              checked={showFrontlines}
              onChange={(e) => setShowFrontlines(e.target.checked)}
              className="accent-cyan-500 rounded"
            />
            <span>显示 MA20/MA60 前线光轨</span>
          </label>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-sm inline-block shadow-[0_0_6px_#00ff9d]" />
            <span>攻势区</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-amber-400 rounded-sm inline-block border border-dashed border-amber-300" />
            <span>↔ 震荡箱体</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-rose-500 rounded-sm inline-block shadow-[0_0_6px_#ff3b5c]" />
            <span>退潮防守</span>
          </div>
        </div>
      </div>

      {/* 4-Quadrant Main Battlefield Display */}
      <div className="flex-1 relative m-4 rounded-xl border border-cyan-500/30 bg-slate-950/80 backdrop-blur-md overflow-hidden shadow-[inset_0_0_30px_rgba(0,242,255,0.05)]">
        {/* Quadrant Background Grid Dividers */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-cyan-500/20 border-r border-dashed border-cyan-500/40" />
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-cyan-500/20 border-b border-dashed border-cyan-500/40" />
        
        {/* Center Coordinate Axis Marker */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-cyan-500/40 flex items-center justify-center pointer-events-none">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping" />
        </div>

        {/* Quadrant Labels */}
        {/* Top-Right: 🟢 攻势主升区 */}
        <div className="absolute top-3 right-4 text-right pointer-events-none">
          <div className="text-xs font-mono font-bold text-emerald-400 flex items-center justify-end gap-1">
            <span>🟢 第一象限：攻势主升区 (Breakthrough & Attack)</span>
          </div>
          <div className="text-[10px] text-slate-500 font-mono">动能 v &gt; 0, 加速度 a &gt; 0 | 突破阻力带</div>
        </div>

        {/* Top-Left: ↔️ 震荡蓄势区 */}
        <div className="absolute top-3 left-4 text-left pointer-events-none">
          <div className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1">
            <span>↔️ 第二象限：震荡蓄势箱体 (Oscillation Box)</span>
          </div>
          <div className="text-[10px] text-slate-500 font-mono">动能 v ≈ 0, 相持横盘 | 等待方向突破</div>
        </div>

        {/* Bottom-Left: 🛡️ 退潮防守区 */}
        <div className="absolute bottom-3 left-4 text-left pointer-events-none">
          <div className="text-xs font-mono font-bold text-rose-400 flex items-center gap-1">
            <span>🛡️ 第三象限：退潮防守警戒区 (Defensive & Fallback)</span>
          </div>
          <div className="text-[10px] text-slate-500 font-mono">跌破 MA60 | 处于资金流出与减仓警戒</div>
        </div>

        {/* Bottom-Right: 🌀 混沌观望区 */}
        <div className="absolute bottom-3 right-4 text-right pointer-events-none">
          <div className="text-xs font-mono font-bold text-cyan-400 flex items-center justify-end gap-1">
            <span>🌀 第四象限：混沌分化观望区 (Chaotic & Divergent)</span>
          </div>
          <div className="text-[10px] text-slate-500 font-mono">多空拉锯 | 个股分化大无主线合力</div>
        </div>

        {/* ⚔️ MA20 & MA60 Frontline Ray Overlay */}
        {showFrontlines && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <defs>
              <linearGradient id="ma20Glow" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00ff9d" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#00ff9d" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#00f2ff" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="ma60Glow" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            {/* MA20 Tactical Frontline Ray Curve */}
            <path
              d="M 20 85% Q 300 65%, 55% 40% T 95% 15%"
              fill="none"
              stroke="url(#ma20Glow)"
              strokeWidth="2.5"
              strokeDasharray="6 3"
              className="animate-[dash_20s_linear_infinite]"
            />
            <text x="75%" y="22%" fill="#00ff9d" fontSize="10" fontFamily="monospace" fontWeight="bold">
              ⚔️ MA20 战术前沿防线 (Tactical Line)
            </text>

            {/* MA60 Campaign Line */}
            <path
              d="M 10 95% Q 250 85%, 45% 70% T 85% 55%"
              fill="none"
              stroke="url(#ma60Glow)"
              strokeWidth="2"
            />
            <text x="48%" y="74%" fill="#3b82f6" fontSize="10" fontFamily="monospace" fontWeight="bold">
              🛡️ MA60 战役生命线 (Campaign Line)
            </text>
          </svg>
        )}

        {/* Sector Nodes Rendered in 4-Quadrant space */}
        {filteredSectors.map((sector) => {
          // Map x, y (-100 to 100) to percentage (5% to 95%)
          const posX = 50 + (sector.x / 200) * 80;
          const posY = 50 - (sector.y / 200) * 80;
          const isSelected = sector.id === selectedSectorId;

          // Color calculation
          let glowColor = 'border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,242,255,0.4)]';
          let bgGradient = 'from-cyan-950/80 to-slate-900/90';

          if (sector.quadrant === 'OFFENSIVE') {
            glowColor = 'border-emerald-400 text-emerald-300 shadow-[0_0_20px_rgba(0,255,157,0.5)]';
            bgGradient = 'from-emerald-950/80 to-slate-900/90';
          } else if (sector.quadrant === 'OSCILLATION') {
            glowColor = 'border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(255,184,0,0.4)]';
            bgGradient = 'from-amber-950/80 to-slate-900/90';
          } else if (sector.quadrant === 'DEFENSIVE') {
            glowColor = 'border-rose-500 text-rose-300 shadow-[0_0_15px_rgba(255,59,92,0.4)]';
            bgGradient = 'from-rose-950/80 to-slate-900/90';
          }

          return (
            <div
              key={sector.id}
              onClick={() => onSelectSector(sector.id)}
              style={{
                left: `${posX}%`,
                top: `${posY}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute cursor-pointer transition-all duration-300 z-10 group ${
                isSelected ? 'scale-110 z-30' : 'hover:scale-105 hover:z-20'
              }`}
            >
              {/* ↔️ OSCILLATION BOX Wrapper if Oscillating */}
              {sector.isOscillating && (
                <div className="absolute -inset-4 border-2 border-dashed border-amber-400/80 rounded-xl bg-amber-950/20 backdrop-blur-[2px] pointer-events-none animate-pulse">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-amber-950 border border-amber-400 text-[9px] font-mono text-amber-300 rounded whitespace-nowrap">
                    ↔️ OSCILLATION BOX
                  </div>
                </div>
              )}

              {/* 🏰 BREAKTHROUGH Stronghold Badge */}
              {sector.hasBreakthrough && (
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-emerald-900 to-cyan-900 border border-emerald-400 rounded-full shadow-[0_0_12px_rgba(0,255,157,0.6)] animate-bounce z-20 whitespace-nowrap">
                  <span className="text-xs">🏰</span>
                  <span className="text-[10px] font-mono font-bold text-emerald-300 tracking-wider uppercase">
                    BREAKTHROUGH
                  </span>
                  {sector.breakthroughDays && (
                    <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-black/60 text-cyan-300">
                      T: {sector.breakthroughDays}D
                    </span>
                  )}
                  <ArrowUpRight className="w-3 h-3 text-emerald-300" />
                </div>
              )}

              {/* Sector Bubble Node */}
              <div
                className={`relative rounded-2xl border-2 bg-gradient-to-br ${bgGradient} p-2.5 flex flex-col items-center justify-center shadow-lg transition-all ${glowColor} ${
                  isSelected ? 'ring-4 ring-cyan-400/50' : ''
                }`}
                style={{
                  width: '128px',
                }}
              >
                {/* Sector Header / Name */}
                <div className="flex items-center gap-1.5 font-bold font-sans text-sm text-slate-100 whitespace-nowrap">
                  {sector.name}
                  {isSelected && <Lock className="w-3.5 h-3.5 text-cyan-400" />}
                </div>

                {/* Sub-info: Change % and 20D Return */}
                <div className="flex items-center gap-1.5 mt-1 font-mono text-xs">
                  <span
                    className={`font-bold px-1.5 py-0.5 rounded text-[11px] ${
                      sector.changePct >= 0
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                        : 'bg-rose-950 text-rose-400 border border-rose-500/40'
                    }`}
                    title="今日(1日)涨跌幅"
                  >
                    1日:{sector.changePct >= 0 ? `+${sector.changePct}%` : `${sector.changePct}%`}
                  </span>
                </div>

                {/* Derivative Momentum Pill */}
                <div className="mt-1 text-[9px] font-mono text-slate-400 flex flex-col items-center gap-0.5 bg-black/70 px-2 py-1 rounded-lg border border-slate-800 w-full">
                  <div className="flex justify-between w-full">
                    <span className="text-slate-400">v (1阶速度):</span>
                    <span className={`font-bold ${sector.ret5d && sector.ret5d >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {sector.ret5d ? (sector.ret5d >= 0 ? `+${sector.ret5d}%` : `${sector.ret5d}%`) : '--'}
                    </span>
                  </div>
                  <div className="flex justify-between w-full">
                    <span className="text-slate-400">a (2阶加速):</span>
                    <span className={`font-bold ${sector.acceleration >= 0 ? 'text-cyan-400' : 'text-amber-400'}`}>
                      {sector.acceleration >= 0 ? `+${sector.acceleration}` : `${sector.acceleration}`}
                    </span>
                  </div>
                </div>

                {/* Quick Toggle Buttons on Hover */}
                <div className="absolute -bottom-7 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/90 border border-slate-700 px-1.5 py-0.5 rounded-full text-[10px]">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBreakthrough(sector.id);
                    }}
                    className="hover:text-emerald-300 px-1 text-slate-300"
                    title="切换据点突破标志"
                  >
                    🏰 突破
                  </button>
                  <span className="text-slate-600">|</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleOscillation(sector.id);
                    }}
                    className="hover:text-amber-300 px-1 text-slate-300"
                    title="切换箱体震荡状态"
                  >
                    ↔ 箱体
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
