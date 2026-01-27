import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Activity } from 'lucide-react';

interface AudioVisualizerProps {
  isActive?: boolean;
  barCount?: number;
  color?: string;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isActive = true,
  barCount = 32,
  color = 'purple'
}) => {
  const [bars, setBars] = useState<number[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Initialize bars with random heights
    setBars(Array.from({ length: barCount }, () => Math.random() * 100));

    if (isActive) {
      intervalRef.current = setInterval(() => {
        setBars(prevBars =>
          prevBars.map((bar) => {
            // Smooth random movement
            const change = (Math.random() - 0.5) * 40;
            const newValue = bar + change;
            return Math.max(10, Math.min(100, newValue));
          })
        );
      }, 100);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, barCount]);

  const getBarColor = (index: number) => {
    const colors = {
      purple: `rgba(168, 85, 247, ${0.4 + (index / barCount) * 0.6})`,
      pink: `rgba(236, 72, 153, ${0.4 + (index / barCount) * 0.6})`,
      blue: `rgba(59, 130, 246, ${0.4 + (index / barCount) * 0.6})`,
    };
    return colors[color as keyof typeof colors] || colors.purple;
  };

  return (
    <div className="relative w-full h-full min-h-[200px] flex items-end justify-center gap-[2px] p-4 bg-neutral-900/50 rounded-2xl border border-neutral-800 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 to-transparent" />

      {/* Center line */}
      <div className="absolute left-0 right-0 bottom-1/2 h-px bg-neutral-700/50" />

      {/* Bars */}
      {bars.map((height, index) => (
        <motion.div
          key={index}
          className="relative flex-1 max-w-3 rounded-full"
          style={{
            background: `linear-gradient(to top, ${getBarColor(index)}, rgba(168, 85, 247, 0.1))`,
          }}
          animate={{
            height: isActive ? `${height}%` : '10%',
          }}
          transition={{
            duration: 0.1,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Label */}
      <div className="absolute top-4 left-4 flex items-center gap-2 text-purple-400">
        <Activity className="w-4 h-4" />
        <span className="text-xs font-semibold uppercase tracking-wider">
          Audio Waveform
        </span>
      </div>

      {/* Inactive overlay */}
      {!isActive && (
        <div className="absolute inset-0 flex items-center justify-center bg-neutral-900/80">
          <p className="text-neutral-500 text-sm">Paused</p>
        </div>
      )}
    </div>
  );
};

// Circular visualizer variant
export const CircularVisualizer: React.FC<{ value: number; label: string; color?: string }> = ({
  value,
  label,
  color = 'purple'
}) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  const colorMap = {
    purple: { stroke: '#a855f7', glow: 'rgba(168, 85, 247, 0.4)' },
    pink: { stroke: '#ec4899', glow: 'rgba(236, 72, 153, 0.4)' },
    blue: { stroke: '#3b82f6', glow: 'rgba(59, 130, 246, 0.4)' },
    green: { stroke: '#22c55e', glow: 'rgba(34, 197, 94, 0.4)' },
    orange: { stroke: '#f97316', glow: 'rgba(249, 115, 22, 0.4)' },
  };

  const colors = colorMap[color as keyof typeof colorMap] || colorMap.purple;

  return (
    <div className="relative flex flex-col items-center">
      <svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="8"
        />
        {/* Progress circle */}
        <motion.circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={colors.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{
            filter: `drop-shadow(0 0 8px ${colors.glow})`,
          }}
        />
      </svg>

      {/* Center value */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-2xl font-bold text-white"
        >
          {value}
        </motion.span>
        <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
          %
        </span>
      </div>

      {/* Label */}
      <p className="mt-3 text-xs text-neutral-400 uppercase tracking-wider font-medium">
        {label}
      </p>
    </div>
  );
};
