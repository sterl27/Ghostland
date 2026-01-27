import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Sparkles,
  Music,
  Mic2,
  MessageSquare,
  BookOpen,
  Hash,
  Share2,
  Heart,
  Calendar,
  Clock
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { YouTubeEmbed } from './YouTubeEmbed';
import { AudioVisualizer, CircularVisualizer } from './AudioVisualizer';
import { SongMetrics } from './SongMetrics';
import type { SongData } from '../App';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BG_IMAGE = "https://images.unsplash.com/photo-1585436016231-8291116b42a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBjaXR5JTIwbmVvbiUyMG5pZ2h0JTIwcHVycGxlJTIwZGFya3xlbnwxfHx8fDE3Njg4MTIwNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080";

interface AnalysisResultsProps {
  song: SongData;
  onBack: () => void;
  onToggleFavorite?: () => void;
  isFavorited?: boolean;
}

type TabType = 'overview' | 'lyrics' | 'audio' | 'themes';

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-neutral-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 overflow-hidden", className)}>
    {children}
  </div>
);

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ song, onBack, onToggleFavorite, isFavorited = false }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [chatInput, setChatInput] = useState('');

  const tabs = [
    { id: 'overview' as const, label: 'Overview', icon: BookOpen },
    { id: 'lyrics' as const, label: 'Lyrics', icon: MessageSquare },
    { id: 'audio' as const, label: 'Audio', icon: Music },
    { id: 'themes' as const, label: 'Themes', icon: Hash },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500/30">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <img
          src={BG_IMAGE}
          alt="Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-black/50 backdrop-blur-xl border-b border-neutral-800/50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="text-sm font-medium">New Search</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={onToggleFavorite}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                    isFavorited
                      ? "bg-pink-500/20 hover:bg-pink-500/30"
                      : "bg-neutral-800 hover:bg-neutral-700"
                  )}
                >
                  <Heart
                    className={cn(
                      "w-5 h-5 transition-colors",
                      isFavorited ? "text-pink-500 fill-pink-500" : "text-neutral-400"
                    )}
                  />
                </button>
                <button className="w-10 h-10 rounded-full bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center transition-colors">
                  <Share2 className="w-5 h-5 text-neutral-400" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">
          {/* Song Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300 text-xs font-bold tracking-wider uppercase backdrop-blur-sm shadow-[0_0_15px_rgba(168,85,247,0.3)] mb-6">
              <Sparkles className="w-3 h-3 mr-2" />
              AI Analysis Complete
            </div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 mb-3">
              {song.title}
            </h1>
            <h2 className="text-xl md:text-2xl font-light tracking-[0.2em] text-neutral-400 uppercase mb-4">
              {song.artist}
            </h2>

            <div className="flex items-center justify-center gap-6 text-sm text-neutral-500">
              <span className="flex items-center gap-2">
                <Music className="w-4 h-4" />
                {song.genre}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {song.year}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {song.bpm} BPM
              </span>
            </div>
          </motion.div>

          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center p-1 rounded-xl bg-neutral-900/80 border border-neutral-800">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all",
                    activeTab === tab.id
                      ? "bg-purple-600 text-white shadow-lg shadow-purple-500/25"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-800"
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {/* YouTube Embed */}
              <YouTubeEmbed
                videoId={song.youtubeId}
                title={song.title}
                artist={song.artist}
              />

              {/* Central Phrase Analysis */}
              <Card className="bg-gradient-to-br from-neutral-900/80 to-neutral-950/80">
                <div className="flex items-center gap-2 mb-6 text-purple-400">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-bold text-sm tracking-wide uppercase">The Central Phrase</span>
                </div>

                <div className="mb-6 relative">
                  <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-transparent rounded-full opacity-50" />
                  <blockquote className="text-2xl md:text-3xl font-bold leading-tight pl-6">
                    "{song.centralPhrase.split(' ').map((word, i) => (
                      <span key={i}>
                        {word.toLowerCase().includes('sad') || word.toLowerCase().includes('city') || word.toLowerCase().includes('lights') || word.toLowerCase().includes('blinded')
                          ? <span className="text-purple-400 italic">{word}</span>
                          : word}
                        {' '}
                      </span>
                    ))}"
                  </blockquote>
                </div>

                <p className="text-neutral-300 leading-relaxed">
                  {song.analysis}
                </p>
              </Card>

              {/* Audio Metrics */}
              <SongMetrics
                energy={song.energy}
                danceability={song.danceability}
                valence={song.valence}
                acousticness={song.acousticness}
                instrumentalness={song.instrumentalness}
                bpm={song.bpm}
                songKey={song.key}
              />

              {/* Artist Insight */}
              <Card className="bg-gradient-to-br from-neutral-900/80 to-neutral-950/80">
                <div className="flex items-center gap-2 mb-6 text-green-400">
                  <Mic2 className="w-5 h-5" />
                  <span className="font-bold text-sm tracking-wide uppercase">Artist Insight</span>
                  <div className="ml-auto w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
                </div>

                <p className="text-neutral-300 leading-relaxed mb-6">
                  {song.artistInsight}
                </p>

                <div className="flex flex-wrap gap-2">
                  {song.themes.map((theme) => (
                    <span
                      key={theme}
                      className="px-3 py-1 rounded-full bg-neutral-800 border border-neutral-700 text-xs text-neutral-300"
                    >
                      #{theme}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'lyrics' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto"
            >
              <Card className="bg-gradient-to-br from-neutral-900/80 to-neutral-950/80">
                <div className="flex items-center gap-2 mb-6 text-purple-400">
                  <MessageSquare className="w-5 h-5" />
                  <span className="font-bold text-sm tracking-wide uppercase">Lyric Analysis</span>
                </div>

                <div className="space-y-6">
                  <div className="p-4 rounded-xl bg-neutral-800/50 border-l-4 border-purple-500">
                    <p className="text-lg font-semibold text-white mb-2">Central Theme</p>
                    <p className="text-neutral-300">
                      The lyrics explore {song.themes.slice(0, 2).join(' and ').toLowerCase()}, creating a narrative that resonates with listeners seeking meaning in {song.genre.toLowerCase()} music.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-neutral-800/50 border-l-4 border-pink-500">
                    <p className="text-lg font-semibold text-white mb-2">Emotional Arc</p>
                    <p className="text-neutral-300">
                      With a valence score of {song.valence}%, this track sits on the {song.valence > 50 ? 'happier' : 'more melancholic'} end of the emotional spectrum, balancing {song.valence > 50 ? 'optimism with depth' : 'introspection with energy'}.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-neutral-800/50 border-l-4 border-blue-500">
                    <p className="text-lg font-semibold text-white mb-2">Key Imagery</p>
                    <p className="text-neutral-300">
                      The song paints vivid pictures through its use of {song.themes[0].toLowerCase()}-related imagery, establishing a {song.valence < 50 ? 'moody, atmospheric' : 'vibrant, energetic'} tone throughout.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'audio' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Audio Visualizer */}
              <Card className="p-0 overflow-hidden">
                <AudioVisualizer isActive={true} barCount={48} />
              </Card>

              {/* Circular metrics */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                <Card className="flex flex-col items-center justify-center py-8">
                  <CircularVisualizer value={song.energy} label="Energy" color="orange" />
                </Card>
                <Card className="flex flex-col items-center justify-center py-8">
                  <CircularVisualizer value={song.danceability} label="Danceability" color="pink" />
                </Card>
                <Card className="flex flex-col items-center justify-center py-8">
                  <CircularVisualizer value={song.valence} label="Mood" color="purple" />
                </Card>
                <Card className="flex flex-col items-center justify-center py-8">
                  <CircularVisualizer value={song.acousticness} label="Acoustic" color="blue" />
                </Card>
                <Card className="flex flex-col items-center justify-center py-8">
                  <CircularVisualizer value={song.instrumentalness} label="Instrumental" color="green" />
                </Card>
              </div>

              {/* Technical Details */}
              <Card>
                <div className="flex items-center gap-2 mb-6 text-purple-400">
                  <Music className="w-5 h-5" />
                  <span className="font-bold text-sm tracking-wide uppercase">Technical Details</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center p-4 rounded-xl bg-neutral-800/50">
                    <p className="text-3xl font-bold text-white mb-1">{song.bpm}</p>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider">BPM</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-neutral-800/50">
                    <p className="text-3xl font-bold text-white mb-1">{song.key}</p>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider">Key</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-neutral-800/50">
                    <p className="text-3xl font-bold text-white mb-1">{song.year}</p>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider">Released</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-neutral-800/50">
                    <p className="text-3xl font-bold text-white mb-1">{Math.round(song.bpm / 60 * 100) / 100}</p>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider">BPS</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'themes' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl mx-auto"
            >
              <Card className="bg-gradient-to-br from-neutral-900/80 to-neutral-950/80">
                <div className="flex items-center gap-2 mb-8 text-purple-400">
                  <Hash className="w-5 h-5" />
                  <span className="font-bold text-sm tracking-wide uppercase">Thematic Analysis</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {song.themes.map((theme, index) => (
                    <motion.div
                      key={theme}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="group relative p-6 rounded-xl bg-neutral-800/50 border border-neutral-700/50 hover:border-purple-500/50 transition-all cursor-pointer overflow-hidden"
                    >
                      {/* Gradient background on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div className="relative">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-2xl font-bold text-white">#{theme}</span>
                          <span className="text-xs text-purple-400 uppercase tracking-wider">Theme {index + 1}</span>
                        </div>

                        <p className="text-sm text-neutral-400">
                          {getThemeDescription(theme, song)}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Theme connections visualization */}
                <div className="mt-8 pt-8 border-t border-neutral-800">
                  <p className="text-xs text-neutral-500 uppercase tracking-wider mb-4">Theme Interconnections</p>
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    {song.themes.map((theme, i) => (
                      <React.Fragment key={theme}>
                        <span className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 text-sm text-purple-300">
                          {theme}
                        </span>
                        {i < song.themes.length - 1 && (
                          <span className="text-neutral-600">—</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </main>

        {/* Floating Chat Input */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-xl px-4 z-50">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-neutral-900/90 backdrop-blur-xl border border-neutral-700/50 rounded-full p-1.5 pl-6 flex items-center shadow-2xl"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask more about this song..."
              className="bg-transparent border-none outline-none text-neutral-200 placeholder-neutral-500 flex-1 text-sm h-10"
            />
            <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full p-2.5 transition-colors">
              <Sparkles className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// Helper function to generate theme descriptions
function getThemeDescription(theme: string, song: SongData): string {
  const descriptions: Record<string, string> = {
    'Urban Isolation': `The song explores feelings of disconnection within the urban landscape, contrasting ${song.energy > 70 ? 'high energy' : 'subdued'} production with themes of loneliness.`,
    'Melancholy': `A deep sense of sadness permeates the track, enhanced by ${song.valence < 50 ? 'the low valence score' : 'subtle emotional undertones'} in the musical arrangement.`,
    'Nightlife': `The song captures the essence of nocturnal adventures, with ${song.bpm > 120 ? 'driving rhythms' : 'atmospheric beats'} that evoke late-night energy.`,
    'Existential': `Philosophical undertones question meaning and purpose, wrapped in ${song.genre.toLowerCase()} aesthetics.`,
    'Youth': `Captures the spirit of being young, with ${song.energy > 70 ? 'energetic production' : 'nostalgic undertones'} that resonate across generations.`,
    'Nostalgia': `The track evokes memories of the past through its ${song.acousticness > 30 ? 'organic sounds' : 'synthetic textures'} and emotional delivery.`,
    'Freedom': `Themes of liberation and breaking free are expressed through ${song.danceability > 60 ? 'infectious grooves' : 'expansive soundscapes'}.`,
    'Night': `The darkness serves as a canvas for exploration, with ${song.valence < 50 ? 'introspective' : 'celebratory'} musical choices.`,
    'Longing': `A deep yearning permeates the track, enhanced by the ${song.key} tonality and ${song.bpm} BPM tempo.`,
    'Sin City': `References to excess and hedonism are explored through the ${song.genre} lens.`,
    'Obsession': `The track explores fixation and desire with ${song.energy > 70 ? 'intense' : 'brooding'} musical arrangements.`,
    'Isolation': `Themes of being alone are contrasted with the ${song.instrumentalness > 30 ? 'instrumental' : 'vocal'} focus of the production.`,
  };

  return descriptions[theme] || `This theme adds depth to the song's narrative, connecting with the ${song.genre} aesthetic.`;
}
