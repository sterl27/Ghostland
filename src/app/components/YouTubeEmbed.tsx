import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  artist: string;
}

export const YouTubeEmbed: React.FC<YouTubeEmbedProps> = ({ videoId, title, artist }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0${isMuted ? '&mute=1' : ''}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative group rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800"
    >
      {/* Aspect ratio container */}
      <div className="aspect-video relative">
        {!isPlaying ? (
          <>
            {/* Thumbnail */}
            <img
              src={thumbnailUrl}
              alt={`${title} by ${artist}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to hqdefault if maxresdefault doesn't exist
                (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
              }}
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Play button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="relative">
                {/* Pulsing ring */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 rounded-full bg-purple-500/50"
                />

                {/* Play button */}
                <div className="relative w-20 h-20 rounded-full bg-purple-600 hover:bg-purple-500 flex items-center justify-center shadow-2xl shadow-purple-500/50 transition-colors">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </motion.button>

            {/* Song info overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-purple-400 uppercase tracking-wider font-semibold mb-1">
                    Now Playing
                  </p>
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                  <p className="text-sm text-neutral-400">{artist}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMuted(!isMuted);
                    }}
                    className="w-10 h-10 rounded-full bg-neutral-800/80 hover:bg-neutral-700 flex items-center justify-center transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-neutral-400" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-neutral-400" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Embedded YouTube player */}
            <iframe
              src={embedUrl}
              title={`${title} by ${artist}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />

            {/* Controls overlay (visible on hover) */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="text-xs text-neutral-400">{artist}</p>
                </div>
                <button
                  onClick={() => {
                    const iframe = document.querySelector('iframe');
                    if (iframe) {
                      iframe.requestFullscreen();
                    }
                  }}
                  className="w-8 h-8 rounded-lg bg-neutral-800/80 hover:bg-neutral-700 flex items-center justify-center transition-colors"
                >
                  <Maximize2 className="w-4 h-4 text-neutral-400" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Decorative glow */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 -z-10 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};
