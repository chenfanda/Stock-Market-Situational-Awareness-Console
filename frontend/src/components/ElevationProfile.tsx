import React from 'react';
import type { SectorNode } from '../types/msa';
import { Shield, Mountain, Zap, Activity, CheckCircle2 } from 'lucide-react';

interface ElevationProfileProps {
  sector: SectorNode | undefined;
}

export const ElevationProfile: React.FC<ElevationProfileProps> = ({ sector }) => {
  if (!sector) {
    return (
      <div className="w-80 bg-slate-950 border-l border-slate-800 p-4 flex flex-col items-center justify-center text-slate-500 font-mono text-xs text-center">
        <Shield className="w-12 h-12 text-slate-700 mb-2 animate-pulse" />
        <span>请在战术地图中点击选中任意战区/板块，查看其筹码剖面与防线详情</span>
      </div>
    );
  }

  // Calculate SVG mountain curve points for CYQ profile
  const svgWidth = 280;
  const svgHeight = 140;
  const cyqPoints = sector.cyqPeaks || [];

  // Generate SVG path for CYQ mountain
  const maxVol = Math.max(...cyqPoints.map((p) => p.volume), 100);
  const minPrice = cyqPoints[0]?.price || sector.currentPrice * 0.8;
  const maxPrice = cyqPoints[cyqPoints.length - 1]?.price || sector.currentPrice * 1.2;

  const pointsString = cyqPoints
    .map((pt) => {
      const x = ((pt.price - minPrice) / (maxPrice - minPrice || 1)) * (svgWidth - 40) + 20;
      const y = svgHeight - (pt.volume / maxVol) * (svgHeight - 30) - 15;
      return `${x},${y}`;
    })
    .join(' L ');

  const areaString = `M 20,${svgHeight - 15} L ${pointsString} L ${svgWidth - 20},${svgHeight - 15} Z`;

  // Find current price X coordinate
  const currentPtX =
    ((sector.currentPrice - minPrice) / (maxPrice - minPrice || 1)) * (svgWidth - 40) + 20;

  return (
    <aside className="w-96 bg-slate-950/95 border-l border-cyan-500/30 p-4 text-slate-100 flex flex-col gap-4 overflow-y-auto z-20 shadow-[-10px_0_30px_rgba(0,0,0,0.5)]">
      {/* Header / Locked Sector Name */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <h2 className="font-bold text-base font-mono text-cyan-300 flex items-center gap-1.5">
              {sector.name}
            </h2>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-400">
              {sector.code}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-mono mt-0.5">
            分类: <span className="text-slate-300">{sector.category}</span> | 象限:{' '}
            <span className="text-emerald-400 font-bold">{sector.quadrant}</span>
          </p>
        </div>
        <div className="text-right font-mono">
          <div className="text-lg font-bold text-slate-100">￥{sector.currentPrice.toFixed(2)}</div>
          <div
            className={`text-xs font-bold ${
              sector.changePct >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {sector.changePct >= 0 ? `+${sector.changePct}%` : `${sector.changePct}%`}
          </div>
        </div>
      </div>

      {/* ⛰️ CYQ Frontline Elevation Profile Chart (战术防线剖面图) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 relative shadow-inner">
        <div className="flex items-center justify-between text-xs font-mono mb-2">
          <span className="text-cyan-400 font-bold flex items-center gap-1">
            <Mountain className="w-4 h-4 text-cyan-400" /> ⛰️ 筹码密集峰与阻力剖面图
          </span>
          <span className="text-[10px] text-slate-400">CYQ Cost Peak</span>
        </div>

        {/* SVG Mountain Chart */}
        <div className="relative w-full h-36 bg-slate-950/80 rounded-lg border border-slate-800 overflow-hidden">
          <svg className="w-full h-full" viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
            <defs>
              <linearGradient id="mountainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00f2ff" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#090d16" stopOpacity="0.9" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Grid Lines */}
            <line x1="20" y1="30" x2={svgWidth - 20} y2="30" stroke="#1e293b" strokeDasharray="3 3" />
            <line x1="20" y1="70" x2={svgWidth - 20} y2="70" stroke="#1e293b" strokeDasharray="3 3" />
            <line x1="20" y1="110" x2={svgWidth - 20} y2="110" stroke="#1e293b" strokeDasharray="3 3" />

            {/* Mountain Area Fill */}
            <path d={areaString} fill="url(#mountainGrad)" />

            {/* Mountain Stroke Line */}
            <path
              d={`M ${pointsString}`}
              fill="none"
              stroke="#00f2ff"
              strokeWidth="2"
              filter="url(#glow)"
            />

            {/* CYQ Overhead Resistance Peak Marker */}
            {sector.cyqPeaks.map((peak, idx) => {
              if (!peak.isPeak) return null;
              const px =
                ((peak.price - minPrice) / (maxPrice - minPrice || 1)) * (svgWidth - 40) + 20;
              const py = svgHeight - (peak.volume / maxVol) * (svgHeight - 30) - 15;
              return (
                <g key={idx}>
                  <circle cx={px} cy={py} r="4" fill="#ffb800" filter="url(#glow)" />
                  <text
                    x={px}
                    y={py - 8}
                    fill="#ffb800"
                    fontSize="9"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    套牢峰 ￥{peak.price}
                  </text>
                </g>
              );
            })}

            {/* 📍 Current Price Laser Pointer */}
            <line
              x1={currentPtX}
              y1="10"
              x2={currentPtX}
              y2={svgHeight - 15}
              stroke="#00ff9d"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <circle cx={currentPtX} cy="30" r="5" fill="#00ff9d" filter="url(#glow)" />
            <text
              x={currentPtX + 6}
              y="25"
              fill="#00ff9d"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="bold"
            >
              前线冲锋位置
            </text>
          </svg>
        </div>

        {/* 🛡️ SAFETY CUSHION BADGE (防守安全垫) */}
        <div className="mt-3 bg-emerald-950/80 border border-emerald-500/60 rounded-lg p-2 flex items-center justify-between text-xs font-mono shadow-[0_0_12px_rgba(0,255,157,0.2)]">
          <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>🛡️ 防守安全垫 (Safety Cushion)</span>
          </div>
          <span className="text-sm font-bold text-emerald-400 bg-emerald-900/60 px-2 py-0.5 rounded border border-emerald-400/40">
            +{sector.safetyCushionPct}%
          </span>
        </div>
      </div>

      {/* MA20 & MA60 Frontline Analysis */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-xs font-mono flex flex-col gap-2">
        <div className="text-slate-300 font-bold flex items-center gap-1">
          <Zap className="w-4 h-4 text-cyan-400" /> ⚔️ 攻守分界线与多周期动能 (Multi-Period Returns)
        </div>
        
        {/* Multi-Period Performance Matrix */}
        <div className="grid grid-cols-3 gap-1.5 bg-slate-950 p-2 rounded-lg border border-slate-800 text-[10px]">
          <div className="text-center">
            <div className="text-slate-500">5日累计</div>
            <div className={`font-bold mt-0.5 ${sector.ret5d && sector.ret5d >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {sector.ret5d ? (sector.ret5d >= 0 ? `+${sector.ret5d}%` : `${sector.ret5d}%`) : '--'}
            </div>
          </div>
          <div className="text-center border-x border-slate-800">
            <div className="text-slate-500">20日累计</div>
            <div className={`font-bold mt-0.5 ${sector.ret20d && sector.ret20d >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {sector.ret20d ? (sector.ret20d >= 0 ? `+${sector.ret20d}%` : `${sector.ret20d}%`) : '--'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-slate-500">60日趋势</div>
            <div className={`font-bold mt-0.5 ${sector.ret60d && sector.ret60d >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {sector.ret60d ? (sector.ret60d >= 0 ? `+${sector.ret60d}%` : `${sector.ret60d}%`) : '--'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-1">
          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <div className="text-[10px] text-slate-400">MA20 战术前沿防线</div>
            <div className="text-emerald-400 font-bold text-sm mt-0.5">
              +{sector.ma20OffsetPct}%
            </div>
            <div className="text-[9px] text-slate-500 mt-0.5">攻势保持正常</div>
          </div>
          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <div className="text-[10px] text-slate-400">MA60 战役生命线</div>
            <div className="text-cyan-400 font-bold text-sm mt-0.5">
              +{sector.ma60OffsetPct}%
            </div>
            <div className="text-[9px] text-slate-500 mt-0.5">底线退潮支撑距</div>
          </div>
        </div>
      </div>

      {/* Quantitative & Order Book Metrics */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-xs font-mono flex flex-col gap-2">
        <div className="text-slate-300 font-bold flex items-center gap-1">
          <Activity className="w-4 h-4 text-purple-400" /> 📊 战斗量能与 Level 2 挂单比
        </div>
        <div className="space-y-1.5 mt-1 text-slate-300">
          <div className="flex justify-between items-center bg-slate-950 px-2 py-1 rounded">
            <span className="text-slate-400">主力资金净流入</span>
            <span className={`font-bold ${sector.netInflow >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {sector.netInflow >= 0 ? `+￥${sector.netInflow}M` : `-￥${Math.abs(sector.netInflow)}M`}
            </span>
          </div>
          <div className="flex justify-between items-center bg-slate-950 px-2 py-1 rounded">
            <span className="text-slate-400">L2 买卖盘压单比</span>
            <span className="font-bold text-cyan-400">{sector.orderBookImbalance} : 1 (主买吃单)</span>
          </div>
          <div className="flex justify-between items-center bg-slate-950 px-2 py-1 rounded">
            <span className="text-slate-400">Alpha 因子评分</span>
            <span className="font-bold text-purple-300">{sector.alphaScore} / 100</span>
          </div>
          <div className="flex justify-between items-center bg-slate-950 px-2 py-1 rounded">
            <span className="text-slate-400">战术共振胜率</span>
            <span className="font-bold text-emerald-400">{sector.winRate}%</span>
          </div>
        </div>
      </div>

      {/* Tactical Directive Notice */}
      <div className="mt-auto bg-cyan-950/40 border border-cyan-500/30 rounded-xl p-3 text-xs font-mono text-cyan-300 flex items-start gap-2">
        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">元模型战术批复：</span>
          <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
            该战区处于【攻势主升段】，突破据点生效（T:{sector.breakthroughDays || 1}D）。建议紧盯 MA20 防线（缓冲空间 +{sector.safetyCushionPct}%），维持中加仓配给。
          </p>
        </div>
      </div>
    </aside>
  );
};
