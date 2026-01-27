import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Music2, Sparkles, Disc3, Radio, Headphones, Loader2, LogIn, History } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '@/contexts/AuthContext';
import { UserMenu } from './UserMenu';
import type { SearchHistoryItem } from '@/lib/database';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BG_IMAGE = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzJTIwcHVycGxlfGVufDF8fHx8MTc2ODgxMjA3Mnww&ixlib=rb-4.1.0&q=80&w=1920";

interface SearchViewProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
  onAuthClick?: () => void;
  searchHistory?: SearchHistoryItem[];
}

const suggestedSearches = [
  { icon: Disc3, text: 'Sad Sad City - Ghostland Observatory' },
  { icon: Radio, text: 'Midnight City - M83' },
  { icon: Headphones, text: 'Blinding Lights - The Weeknd' },
];

export const SearchView: React.FC<SearchViewProps> = ({ onSearch, isLoading, onAuthClick, searchHistory = [] }) => {
  const [query, setQuery] = useState('');
  const { user, loading: authLoading } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    onSearch(suggestion);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500/30 overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <img
          src={BG_IMAGE}
          alt="Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black" />

        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-[128px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px]"
        />
      </div>

      {/* Auth Header */}
      <div className="fixed top-0 right-0 z-50 p-4">
        {!authLoading && (
          user ? (
            <UserMenu />
          ) : (
            <button
              onClick={onAuthClick}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full",
                "bg-neutral-800/80 hover:bg-neutral-700/80 border border-neutral-700/50",
                "text-neutral-300 hover:text-white transition-all duration-200"
              )}
            >
              <LogIn className="w-4 h-4" />
              <span className="text-sm font-medium">Sign In</span>
            </button>
          )
        )}
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12">

        {/* Logo / Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mb-8 shadow-[0_0_60px_rgba(168,85,247,0.5)]"
          >
            <Music2 className="w-10 h-10 text-white" />
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
              GHOSTLAND
            </span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 font-light tracking-wide">
            AI-Powered Song Analysis
          </p>
        </motion.div>

        {/* Search Box */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          onSubmit={handleSubmit}
          className="w-full max-w-2xl mb-12"
        >
          <div className="relative group">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-2xl opacity-50 blur-lg group-hover:opacity-75 transition-opacity duration-500" />

            <div className="relative bg-neutral-900/90 backdrop-blur-xl border border-neutral-700/50 rounded-2xl p-2 flex items-center gap-3 shadow-2xl">
              <div className="pl-4 text-neutral-400">
                <Search className="w-6 h-6" />
              </div>

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for a song or artist..."
                className="flex-1 bg-transparent border-none outline-none text-white placeholder-neutral-500 text-lg py-3"
                disabled={isLoading}
              />

              <button
                type="submit"
                disabled={isLoading || !query.trim()}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300",
                  "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500",
                  "text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40",
                  "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-purple-500/25"
                )}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span className="hidden sm:inline">Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span className="hidden sm:inline">Analyze</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.form>

        {/* Suggested Searches */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="w-full max-w-2xl"
        >
          <p className="text-sm text-neutral-500 uppercase tracking-wider font-medium mb-4 text-center">
            Try these examples
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {suggestedSearches.map((suggestion, index) => (
              <motion.button
                key={suggestion.text}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                onClick={() => handleSuggestionClick(suggestion.text)}
                disabled={isLoading}
                className={cn(
                  "group flex items-center gap-3 px-4 py-3 rounded-xl",
                  "bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700/50 hover:border-purple-500/50",
                  "transition-all duration-300 text-left",
                  "disabled:opacity-50 disabled:cursor-not-allowed"
                )}
              >
                <div className="w-8 h-8 rounded-lg bg-neutral-700/50 group-hover:bg-purple-500/20 flex items-center justify-center transition-colors">
                  <suggestion.icon className="w-4 h-4 text-neutral-400 group-hover:text-purple-400 transition-colors" />
                </div>
                <span className="text-sm text-neutral-300 group-hover:text-white transition-colors">
                  {suggestion.text}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Recent Searches (when logged in) */}
        {user && searchHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="w-full max-w-2xl mt-8"
          >
            <p className="text-sm text-neutral-500 uppercase tracking-wider font-medium mb-4 text-center flex items-center justify-center gap-2">
              <History className="w-4 h-4" />
              Recent Searches
            </p>

            <div className="flex flex-wrap gap-2 justify-center">
              {searchHistory.slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSuggestionClick(item.query)}
                  disabled={isLoading}
                  className={cn(
                    "px-4 py-2 rounded-full",
                    "bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700/50 hover:border-purple-500/50",
                    "text-sm text-neutral-300 hover:text-white transition-all duration-300",
                    "disabled:opacity-50 disabled:cursor-not-allowed"
                  )}
                >
                  {item.title ? `${item.title} - ${item.artist}` : item.query}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Features Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-3"
        >
          {['Lyric Analysis', 'Audio Features', 'Mood Detection', 'Theme Extraction'].map((feature, index) => (
            <span
              key={feature}
              className="px-4 py-2 rounded-full bg-neutral-800/50 border border-neutral-700/50 text-xs text-neutral-400 uppercase tracking-wider"
            >
              {feature}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
