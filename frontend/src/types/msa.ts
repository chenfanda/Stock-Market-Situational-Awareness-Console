export type QuadrantType = 'OFFENSIVE' | 'OSCILLATION' | 'DEFENSIVE' | 'CHAOTIC';

export interface CYQPoint {
  price: number;
  volume: number; // Volume percentage at this price level
  isCurrentPrice?: boolean;
  isPeak?: boolean;
}

export interface SectorNode {
  id: string;
  name: string;
  code: string;
  category: '申万三级' | '热门概念' | '行业主线' | '申万三级行业' | '真实行业板块';
  quadrant: QuadrantType;
  x: number; // Position in 4-quadrant map (-100 to 100)
  y: number; // Position in 4-quadrant map (-100 to 100)
  volume: number; // Billions RMB (bubble radius)
  changePct: number; // % change today (1D)
  ret5d?: number; // % 5-day return
  ret20d?: number; // % 20-day cumulative return
  ret60d?: number; // % 60-day cumulative return
  momentum: number; // Speed v (0 - 100)
  acceleration: number; // Acceleration a (-50 to 50)
  
  // Tactical features
  hasBreakthrough: boolean; // 🏰 据点攻攻克标志
  breakthroughDays?: number | null; // T: 6D (持续天数)
  isOscillating: boolean; // ↔️ 震荡相持箱体
  oscillationRange?: { min: number; max: number } | null;
  
  ma20OffsetPct: number; // Distance from MA20 tactical frontline (%)
  ma60OffsetPct: number; // Distance from MA60 campaign line (%)
  safetyCushionPct: number; // Safety cushion % (+5.5%)
  
  // CYQ & Profile
  cyqPeaks: CYQPoint[];
  currentPrice: number;
  
  // Quant metrics
  alphaScore: number;
  netInflow: number; // Million RMB
  orderBookImbalance: number; // Buy/Sell ratio
  winRate: number; // %
}

export interface MetaModelStatus {
  regimeScore: number; // 0-100 (大势得分)
  regimeState: string; // e.g. "夏长·主升攻势"
  entropy: number; // 0-1 (信号熵: 0.15 低熵共振)
  entropyState: string;
  varRisk: number; // VaR %
  recommendedPosition: number; // % (e.g. 85%)
  isFused: boolean; // 是否熔断
  lastUpdated: string;
}

export interface LayerInfo {
  id: number;
  name: string;
  subtitle: string;
  iconName: string;
  status: 'OPTIMAL' | 'WARNING' | 'NEUTRAL';
  score: number;
  details: { label: string; value: string | number; status?: 'good' | 'bad' | 'neutral' }[];
}
