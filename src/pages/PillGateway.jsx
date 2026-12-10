import { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import ThreeGatewayScene from '../components/gateway/ThreeGatewayScene';

const PillGateway = ({ onSelectMode }) => {
  const [hoveredSide, setHoveredSide] = useState(null); // 'blue' | 'red' | null
  const [launchingSide, setLaunchingSide] = useState(null); // 'design' | 'cyber' | null

  const triggerChoice = (mode) => {
    if (launchingSide) return;
    setLaunchingSide(mode);
    setTimeout(() => {
      onSelectMode(mode);
    }, 580);
  };

  return (
    <div className="relative h-screen w-screen bg-[#020305] text-slate-100 overflow-hidden select-none">
      {/* Real-time Three.js WebGL 3D Scene */}
      <ThreeGatewayScene
        hoveredSide={hoveredSide}
        onHoverSide={setHoveredSide}
        onSelectSide={triggerChoice}
        launchingSide={launchingSide}
      />

      {/* Subtle Vignette for Cinema Depth */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, transparent 40%, rgba(2, 3, 5, 0.85) 100%)',
        }}
      />

      {/* Portal Flash Transition Overlay when a pill is chosen */}
      <div
        className={`pointer-events-none fixed inset-0 z-40 transition-opacity duration-500 ${
          launchingSide ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            launchingSide === 'design'
              ? 'radial-gradient(circle at center, rgba(56, 189, 248, 0.35), #020305 75%)'
              : 'radial-gradient(circle at center, rgba(239, 68, 68, 0.38), #020305 75%)',
        }}
      />

      {/* Top Bar — Subtly Highlighted Name on Left */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 pt-6 sm:pt-7 flex items-center justify-between">
        <span
          className="font-matrix text-lg sm:text-xl font-bold tracking-[0.18em] uppercase text-emerald-300"
          style={{ textShadow: '0 0 14px rgba(16, 185, 129, 0.45)' }}
        >
          S Khushal
        </span>
      </header>

      {/* Centered Prompt — Matrix Typography */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
        className="pointer-events-none fixed top-16 sm:top-20 inset-x-0 z-20 px-6 flex flex-col items-center text-center"
      >
        <p className="font-tech text-[11px] sm:text-xs uppercase tracking-[0.35em] text-emerald-400/85 mb-2">
          Two Disciplines • One Mind
        </p>
        <h1
          className="font-matrix text-base sm:text-xl md:text-2xl font-semibold uppercase tracking-[0.16em] text-white max-w-2xl"
          style={{
            textShadow:
              '0 0 22px rgba(16, 185, 129, 0.45), 0 2px 14px rgba(0, 0, 0, 0.95)',
          }}
        >
          Choose the version of me you&apos;re looking for
        </h1>
      </motion.div>

      {/* Free-Floating Editorial Controls (No boxes, no borders) */}
      <footer className="fixed bottom-0 inset-x-0 z-20 pb-8 sm:pb-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.0, ease: 'easeOut' }}
          className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-10"
        >
          {/* Left: Blue Pill (Free-floating text trigger) */}
          <button
            type="button"
            onMouseEnter={() => setHoveredSide('blue')}
            onMouseLeave={() => setHoveredSide(null)}
            onClick={() => triggerChoice('design')}
            className={`group flex-1 w-full sm:w-auto text-center sm:text-left py-2 transition-all duration-300 focus:outline-none ${
              hoveredSide === 'red' ? 'opacity-45' : 'opacity-100'
            }`}
          >
            <div className="mb-1">
              <span className="font-tech text-xs uppercase tracking-[0.28em] text-sky-400">
                Blue Pill
              </span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <span
                className={`font-matrix text-lg sm:text-xl font-semibold tracking-[0.1em] uppercase transition-colors ${
                  hoveredSide === 'blue' ? 'text-sky-200' : 'text-white'
                }`}
                style={{
                  textShadow:
                    hoveredSide === 'blue'
                      ? '0 0 18px rgba(56, 189, 248, 0.65)'
                      : '0 2px 10px rgba(0,0,0,0.9)',
                }}
              >
                Design &amp; Full-Stack
              </span>
              <span className="font-tech text-xs text-sky-300 opacity-80 group-hover:translate-x-1.5 transition-transform">
                →
              </span>
            </div>
          </button>

          {/* Center Minimal Divider */}
          <span className="hidden sm:inline-block font-matrix text-xs tracking-[0.38em] text-emerald-400/55">
            OR
          </span>

          {/* Right: Red Pill (Free-floating text trigger) */}
          <button
            type="button"
            onMouseEnter={() => setHoveredSide('red')}
            onMouseLeave={() => setHoveredSide(null)}
            onClick={() => triggerChoice('cyber')}
            className={`group flex-1 w-full sm:w-auto text-center sm:text-right py-2 transition-all duration-300 focus:outline-none ${
              hoveredSide === 'blue' ? 'opacity-45' : 'opacity-100'
            }`}
          >
            <div className="mb-1">
              <span className="font-tech text-xs uppercase tracking-[0.28em] text-red-400">
                Red Pill
              </span>
            </div>
            <div className="flex items-center justify-center sm:justify-end gap-3">
              <span className="font-tech text-xs text-red-300 opacity-80 group-hover:-translate-x-1.5 transition-transform">
                ←
              </span>
              <span
                className={`font-matrix text-lg sm:text-xl font-semibold tracking-[0.1em] uppercase transition-colors ${
                  hoveredSide === 'red' ? 'text-red-200' : 'text-white'
                }`}
                style={{
                  textShadow:
                    hoveredSide === 'red'
                      ? '0 0 18px rgba(239, 68, 68, 0.65)'
                      : '0 2px 10px rgba(0,0,0,0.9)',
                }}
              >
                Cybersecurity &amp; CTF
              </span>
            </div>
          </button>
        </motion.div>
      </footer>
    </div>
  );
};

export default PillGateway;
