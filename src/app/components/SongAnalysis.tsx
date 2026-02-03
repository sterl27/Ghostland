import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Play, Music, Mic2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for merging tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Background Image
const BG_IMAGE = "https://images.unsplash.com/photo-1585436016231-8291116b42a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBjaXR5JTIwbmVvbiUyMG5pZ2h0JTIwcHVycGxlJTIwZGFya3xlbnwxfHx8fDE3Njg4MTIwNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const ARTIST_IMAGE = "https://images.unsplash.com/photo-1571917687754-6618c32e4992?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc2luZ2VyJTIwc3RhZ2UlMjBsYXNlcnMlMjBncmVlbiUyMGxpZ2h0fGVufDF8fHx8MTc2ODgxMjA3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-neutral-900/50 backdrop-blur-md border border-white/10 rounded-3xl p-6 overflow-hidden", className)}>
    {children}
  </div>
);

export const SongAnalysis = () => {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500/30">
      {/* Background with Overlay */}
      <div className="fixed inset-0 z-0">
        <img 
          src={BG_IMAGE} 
          alt="Background" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col gap-12">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6"
        >
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300 text-xs font-bold tracking-wider uppercase backdrop-blur-sm shadow-[0_0_15px_rgba(168,85,247,0.3)]">
            Advanced AI Analysis
          </div>
          
          <div className="space-y-2">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 drop-shadow-2xl">
              SAD SAD CITY
            </h1>
            <h2 className="text-xl md:text-2xl font-light tracking-[0.2em] text-neutral-400 uppercase">
              Ghostland Observatory
            </h2>
          </div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Analysis Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="h-full bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 border-neutral-800">
              <div className="flex items-center gap-2 mb-6 text-purple-400">
                <Sparkles className="w-5 h-5" />
                <span className="font-bold text-sm tracking-wide uppercase">The Central Phrase</span>
              </div>
              
              <div className="mb-8 relative">
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-transparent rounded-full opacity-50" />
                <blockquote className="text-4xl md:text-5xl font-bold leading-tight pl-6">
                  "Ain't no party in a <span className="text-purple-400 italic">sad sad city</span>"
                </blockquote>
              </div>
              
              <div className="prose prose-invert prose-lg text-neutral-300 leading-relaxed max-w-none">
                <p>
                  This phrase serves as the thematic anchor of the track. Within the context of 
                  Ghostland Observatory's high-octane "electro-clash" sound, the phrase introduces 
                  a stark contrast between the energetic beat and the underlying lyrical melancholy.
                </p>
                <p className="mt-4">
                  It suggests a place where external vibrancy fails to mask internal emptiness, 
                  creating a powerful juxtaposition that defines the song's emotional landscape.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Artist Insight Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-1 flex flex-col gap-6"
          >
            <Card className="relative group p-0 border-0 h-[400px]">
               <img 
                 src={ARTIST_IMAGE} 
                 alt="Ghostland Observatory Performance" 
                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
               
               <div className="absolute bottom-0 left-0 right-0 p-6">
                 <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-green-400">
                      <Mic2 className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">Live Performance</span>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
                 </div>
                 <h3 className="text-2xl font-bold text-white mb-1">Artist Insight</h3>
                 <p className="text-sm text-neutral-300 line-clamp-2">
                   Known for their explosive live shows, the duo combines raw rock energy with synthesized beats.
                 </p>
               </div>
            </Card>
            
            {/* Additional Stats / Info Mini-Card */}
            <Card className="bg-neutral-900/60 border-neutral-800 flex items-center justify-between">
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                   <Music className="w-5 h-5" />
                 </div>
                 <div>
                   <div className="text-xs text-neutral-400 uppercase tracking-wider font-medium">Genre</div>
                   <div className="text-sm font-bold text-white">Electro-Rock / Synth-Pop</div>
                 </div>
               </div>
               <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-neutral-200 transition-colors">
                 <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
               </button>
            </Card>
          </motion.div>

        </div>
      </div>
      
      {/* Floating Chat Input Placeholder (to match "Continue this chat") */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-xl px-4 z-50">
        <div className="bg-neutral-900/90 backdrop-blur-xl border border-neutral-700/50 rounded-full p-1.5 pl-6 flex items-center shadow-2xl">
          <input 
            type="text" 
            placeholder="Ask more about this song..." 
            className="bg-transparent border-none outline-none text-neutral-200 placeholder-neutral-500 flex-1 text-sm h-10"
          />
          <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full p-2.5 transition-colors">
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
