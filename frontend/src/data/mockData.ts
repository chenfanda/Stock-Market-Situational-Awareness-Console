import type { SectorNode, MetaModelStatus, LayerInfo } from '../types/msa';
import realtimeData from './realtimeData.json';

export const INITIAL_META_STATUS: MetaModelStatus = (realtimeData as any).metaStatus;

export const INITIAL_SECTORS: SectorNode[] = (realtimeData as any).sectors;

export const FIVE_LAYERS: LayerInfo[] = [
  {
    id: 1,
    name: '🥇 1. 宏观战略层',
    subtitle: '外生大局与流动性',
    iconName: 'Globe',
    status: 'OPTIMAL',
    score: 85,
    details: [
      { label: '全市场估值百分位 (PE/PB)', value: '31.2% (处于中低区位)', status: 'good' },
      { label: '中国 M2 货币供应增速', value: '8.8% (充沛流动性)', status: 'good' },
      { label: '剩余流动性得分 (残差)', value: '+1.82 (宽松环境)', status: 'good' },
      { label: '战略指令划分', value: '【夏长·满仓攻势】', status: 'good' }
    ]
  },
  {
    id: 2,
    name: '🥈 2. 中观战役层',
    subtitle: '真实A股20大主攻战场',
    iconName: 'Swords',
    status: 'OPTIMAL',
    score: 89,
    details: [
      { label: '成交额榜首行业', value: `${(realtimeData as any).sectors[0]?.name} (￥${(realtimeData as any).sectors[0]?.volume}亿)`, status: 'good' },
      { label: '申万行业多头排列比例', value: '62.4%', status: 'good' },
      { label: '负相关避险对 (Seesaw)', value: '电子 ↔ 国有大行 (-0.20)', status: 'neutral' },
      { label: '实时数据更新戳', value: (realtimeData as any).metaStatus.lastUpdated, status: 'good' }
    ]
  },
  {
    id: 3,
    name: '🥉 3. 微观战术层',
    subtitle: '单兵载体与 Alpha 筛选',
    iconName: 'Target',
    status: 'OPTIMAL',
    score: 82,
    details: [
      { label: '实时监控板块总数', value: '496 个行业板块拉取', status: 'good' },
      { label: '据点突破战区数', value: `${(realtimeData as any).sectors.filter((s: any) => s.hasBreakthrough).length} 个攻克`, status: 'good' },
      { label: '震荡相持锁定战区数', value: `${(realtimeData as any).sectors.filter((s: any) => s.isOscillating).length} 个锁定`, status: 'neutral' },
      { label: '领涨先锋', value: `${(realtimeData as any).sectors.sort((a: any, b: any) => b.changePct - a.changePct)[0]?.name} (+${(realtimeData as any).sectors.sort((a: any, b: any) => b.changePct - a.changePct)[0]?.changePct}%)`, status: 'good' }
    ]
  },
  {
    id: 4,
    name: '⚔️ 4. 交易战斗层',
    subtitle: '1-Min 盘口与流动性',
    iconName: 'Zap',
    status: 'OPTIMAL',
    score: 91,
    details: [
      { label: '筹码山峰安全垫 (Safety Cushion)', value: '+5.5% (MA20 前线保护)', status: 'good' },
      { label: 'Level 2 买卖盘压单比', value: '2.35 (极强主买吃单)', status: 'good' },
      { label: '成交量变盘共振窗口', value: '14:15 预计再次量能共振', status: 'good' },
      { label: '买卖执行模式', value: 'VWAP 减速挂单介入', status: 'good' }
    ]
  },
  {
    id: 5,
    name: '🧠 5. 元模型总指挥',
    subtitle: '信号熵与注意力分配',
    iconName: 'Brain',
    status: 'OPTIMAL',
    score: 88,
    details: [
      { label: '4层信号离散度 (Entropy)', value: `${(realtimeData as any).metaStatus.entropy} (实时估算)`, status: 'good' },
      { label: 'VaR 风险测算', value: `${(realtimeData as any).metaStatus.varRisk}% (安全区)`, status: 'good' },
      { label: '仓位控制配给', value: `${(realtimeData as any).metaStatus.recommendedPosition}% 建议仓位`, status: 'good' },
      { label: '全局熔断/止损机制', value: '🟢 正常 (未触发熔断)', status: 'good' }
    ]
  }
];
