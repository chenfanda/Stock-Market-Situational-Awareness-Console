import React, { useState, useEffect, useCallback } from 'react';
import type { SectorNode, MetaModelStatus } from './types/msa';
import { INITIAL_SECTORS, INITIAL_META_STATUS } from './data/mockData';
import { Header } from './components/Header';
import { TacticalMap } from './components/TacticalMap';
import { ElevationProfile } from './components/ElevationProfile';
import { FiveLayerMatrix } from './components/FiveLayerMatrix';
import { TacticalControls } from './components/TacticalControls';

export const App: React.FC = () => {
  const [sectors, setSectors] = useState<SectorNode[]>(INITIAL_SECTORS);
  const [selectedSectorId, setSelectedSectorId] = useState<string>('sec-1');
  const [metaStatus, setMetaStatus] = useState<MetaModelStatus>(INITIAL_META_STATUS);
  const [activeView, setActiveView] = useState<'MAP' | 'LAYERS'>('MAP');
  const [isAudioOn, setIsAudioOn] = useState<boolean>(true);
  const [isLiveSimulating, setIsLiveSimulating] = useState<boolean>(true);

  // Web Audio Synthesizer for Tactical UI Audio Feedback
  const playTacticalSound = useCallback(
    (type: 'click' | 'breakthrough' | 'alarm') => {
      if (!isAudioOn) return;
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'click') {
          osc.frequency.setValueAtTime(800, audioCtx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.05);
          gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.05);
        } else if (type === 'breakthrough') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(520, audioCtx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(1040, audioCtx.currentTime + 0.15);
          gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.2);
        } else if (type === 'alarm') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(300, audioCtx.currentTime);
          osc.frequency.linearRampToValueAtTime(150, audioCtx.currentTime + 0.3);
          gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
          gain.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.3);
        }
      } catch (e) {
        // Fallback silent
      }
    },
    [isAudioOn]
  );

  // Live simulation tick (simulating 1-Min VWAP price movements and momentum)
  useEffect(() => {
    if (!isLiveSimulating) return;

    const interval = setInterval(() => {
      setSectors((prevSectors) =>
        prevSectors.map((sector) => {
          // Slight random price fluctuation (-0.5% to +0.6%)
          const delta = (Math.random() - 0.48) * 0.4;
          const newChangePct = +(sector.changePct + delta).toFixed(2);
          const newPrice = +(sector.currentPrice * (1 + delta / 100)).toFixed(2);
          const newMomentum = Math.min(100, Math.max(0, sector.momentum + Math.round(delta * 5)));

          return {
            ...sector,
            changePct: newChangePct,
            currentPrice: newPrice,
            momentum: newMomentum,
            safetyCushionPct: +(sector.safetyCushionPct + delta * 0.2).toFixed(1),
          };
        })
      );

      // Update timestamp in metaStatus
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now
        .getMinutes()
        .toString()
        .padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')} (1-Min VWAP Live)`;

      setMetaStatus((prev) => ({
        ...prev,
        lastUpdated: timeStr,
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [isLiveSimulating]);

  // Select Sector Handler
  const handleSelectSector = (id: string) => {
    setSelectedSectorId(id);
    playTacticalSound('click');
  };

  // Toggle Breakthrough
  const handleToggleBreakthrough = (id: string) => {
    setSectors((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              hasBreakthrough: !s.hasBreakthrough,
              breakthroughDays: !s.hasBreakthrough ? 1 : undefined,
              quadrant: !s.hasBreakthrough ? 'OFFENSIVE' : s.quadrant,
            }
          : s
      )
    );
    playTacticalSound('breakthrough');
  };

  // Toggle Oscillation Box
  const handleToggleOscillation = (id: string) => {
    setSectors((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              isOscillating: !s.isOscillating,
              quadrant: !s.isOscillating ? 'OSCILLATION' : s.quadrant,
            }
          : s
      )
    );
    playTacticalSound('click');
  };

  // Add custom new Breakthrough Stronghold
  const handleAddBreakthrough = () => {
    const newSector: SectorNode = {
      id: `sec-${Date.now()}`,
      name: '商业航天 🚀',
      code: '886077',
      category: '热门概念',
      quadrant: 'OFFENSIVE',
      x: 70,
      y: 80,
      volume: 16.5,
      changePct: 7.42,
      momentum: 96,
      acceleration: 35,
      hasBreakthrough: true,
      breakthroughDays: 1,
      isOscillating: false,
      ma20OffsetPct: 8.5,
      ma60OffsetPct: 18.2,
      safetyCushionPct: 6.8,
      currentPrice: 38.50,
      alphaScore: 94.5,
      netInflow: 1120,
      orderBookImbalance: 2.85,
      winRate: 82.0,
      cyqPeaks: [
        { price: 28, volume: 15 },
        { price: 32, volume: 40 },
        { price: 38.5, volume: 95, isCurrentPrice: true },
        { price: 45, volume: 50, isPeak: true },
      ],
    };

    setSectors((prev) => [newSector, ...prev]);
    setSelectedSectorId(newSector.id);
    playTacticalSound('breakthrough');
  };

  // Trigger Simulated Shock / Alarm
  const handleTriggerShock = () => {
    setMetaStatus((prev) => ({
      ...prev,
      regimeScore: 35,
      regimeState: '冬藏·紧急避险',
      entropy: 0.85,
      entropyState: '高熵发散 (大幅跳水)',
      recommendedPosition: 20,
      isFused: true,
    }));

    setSectors((prev) =>
      prev.map((s) => ({
        ...s,
        quadrant: 'DEFENSIVE',
        changePct: -5.4,
        momentum: 12,
        safetyCushionPct: -3.2,
      }))
    );

    playTacticalSound('alarm');
  };

  // Reset State
  const handleResetSectors = () => {
    setSectors(INITIAL_SECTORS);
    setMetaStatus(INITIAL_META_STATUS);
    setSelectedSectorId('sec-1');
    playTacticalSound('click');
  };

  const selectedSector = sectors.find((s) => s.id === selectedSectorId);

  return (
    <div className="w-screen h-screen flex flex-col bg-slate-950 text-slate-100 overflow-hidden font-sans select-none">
      {/* Top Header */}
      <Header
        metaStatus={metaStatus}
        activeView={activeView}
        onToggleView={setActiveView}
        isAudioOn={isAudioOn}
        onToggleAudio={() => setIsAudioOn(!isAudioOn)}
        isLiveSimulating={isLiveSimulating}
        onToggleLiveSim={() => setIsLiveSimulating(!isLiveSimulating)}
        onTriggerShock={handleTriggerShock}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative">
        {activeView === 'MAP' ? (
          <>
            {/* 4-Quadrant Tactical Map */}
            <TacticalMap
              sectors={sectors}
              selectedSectorId={selectedSectorId}
              onSelectSector={handleSelectSector}
              onToggleBreakthrough={handleToggleBreakthrough}
              onToggleOscillation={handleToggleOscillation}
            />

            {/* Right Elevation Profile Chart Panel */}
            <ElevationProfile sector={selectedSector} />
          </>
        ) : (
          /* 5-Layer Decision Architecture View */
          <FiveLayerMatrix />
        )}
      </main>

      {/* Bottom Tactical Controls Bar */}
      <TacticalControls
        onAddBreakthrough={handleAddBreakthrough}
        onResetSectors={handleResetSectors}
        onTriggerShock={handleTriggerShock}
        isLiveSimulating={isLiveSimulating}
        onToggleLiveSim={() => setIsLiveSimulating(!isLiveSimulating)}
      />
    </div>
  );
};

export default App;
