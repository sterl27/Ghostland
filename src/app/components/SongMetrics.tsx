import React from 'react';
import { motion } from 'motion/react';
import { Zap, Heart, Music, Waves, Piano, Mic } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MetricBarProps {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  delay?: number;
}

const MetricBar: React.FC<MetricBarProps> = ({ label, value, icon: Icon, color, delay = 0 }) => {
  const colorClasses = {
    purple: { bg: 'bg-purple-500', glow: 'shadow-purple-500/50', text: 'text-purple-400' },
    pink: { bg: 'bg-pink-500', glow: 'shadow-pink-500/50', text: 'text-pink-400' },
    blue: { bg: 'bg-blue-500', glow: 'shadow-blue-500/50', text: 'text-blue-400' },
    green: { bg: 'bg-green-500', glow: 'shadow-green-500/50', text: 'text-green-400' },
    orange: { bg: 'bg-orange-500', glow: 'shadow-orange-500/50', text: 'text-orange-400' },
    cyan: { bg: 'bg-cyan-500', glow: 'shadow-cyan-500/50', text: 'text-cyan-400' },
  };

  const colors = colorClasses[color as keyof typeof colorClasses] || colorClasses.purple;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center",
            "bg-neutral-800 group-hover:bg-neutral-700 transition-colors"
          )}>
            <Icon className={cn("w-4 h-4", colors.text)} />
          </div>
          <span className="text-sm font-medium text-neutral-300">{label}</span>
        </div>
        <span className="text-sm font-bold text-white">{value}%</span>
      </div>

      <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
          className={cn(
            "h-full rounded-full",
            colors.bg,
            "shadow-lg",
            colors.glow
          )}
        />
      </div>
    </motion.div>
  );
};

interface SongMetricsProps {
  energy: number;
  danceability: number;
  valence: number;
  acousticness: number;
  instrumentalness: number;
  bpm: number;
  songKey: string;
}

export const SongMetrics: React.FC<SongMetricsProps> = ({
  energy,
  danceability,
  valence,
  acousticness,
  instrumentalness,
  bpm,
  songKey,
}) => {
  const metrics = [
    { label: 'Energy', value: energy, icon: Zap, color: 'orange' },
    { label: 'Danceability', value: danceability, icon: Music, color: 'pink' },
    { label: 'Valence (Mood)', value: valence, icon: Heart, color: 'purple' },
    { label: 'Acousticness', value: acousticness, icon: Waves, color: 'cyan' },
    { label: 'Instrumentalness', value: instrumentalness, icon: Piano, color: 'blue' },
  ];

  return (
    <div className="bg-neutral-900/50 backdrop-blur-md border border-neutral-800 rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-purple-400">
          <Mic className="w-5 h-5" />
          <span className="font-bold text-sm tracking-wide uppercase">Audio Features</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-neutral-500 uppercase tracking-wider">BPM</p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-lg font-bold text-white"
            >
              {bpm}
            </motion.p>
          </div>
          <div className="w-px h-8 bg-neutral-700" />
          <div className="text-right">
            <p className="text-xs text-neutral-500 uppercase tracking-wider">Key</p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-lg font-bold text-white"
            >
              {songKey}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Metric Bars */}
      <div className="space-y-5">
        {metrics.map((metric, index) => (
          <MetricBar
            key={metric.label}
            {...metric}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Visual representation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-6 pt-6 border-t border-neutral-800"
      >
        <div className="flex items-center justify-between">
          <p className="text-xs text-neutral-500 uppercase tracking-wider">Mood Spectrum</p>
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <span>Sad</span>
            <div className="w-32 h-2 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-yellow-500" />
            <span>Happy</span>
          </div>
        </div>

        <div className="mt-3 relative h-4">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-yellow-500/20 rounded-full" />
          <motion.div
            initial={{ left: '0%' }}
            animate={{ left: `${valence}%` }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white shadow-lg shadow-white/25"
          />
        </div>
      </motion.div>
    </div>
  );
};
