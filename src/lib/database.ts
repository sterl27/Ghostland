import { useState, useEffect, useCallback } from 'react';
import { supabase } from './supabase';
import { useAuth } from '@/contexts/AuthContext';

// Types
export interface Favorite {
  id: string;
  user_id: string;
  spotify_id: string;
  title: string;
  artist: string;
  genre: string | null;
  album_art: string | null;
  youtube_id: string | null;
  created_at: string;
}

export interface SearchHistoryItem {
  id: string;
  user_id: string;
  query: string;
  spotify_id: string | null;
  title: string | null;
  artist: string | null;
  searched_at: string;
}

// ============================================
// FAVORITES HOOK
// ============================================
export function useFavorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Fetch all favorites
  const fetchFavorites = useCallback(async () => {
    if (!user) {
      setFavorites([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setFavorites(data || []);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching favorites:', err);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  // Check if a song is favorited
  const isFavorited = useCallback((spotifyId: string): boolean => {
    return favorites.some(f => f.spotify_id === spotifyId);
  }, [favorites]);

  // Add a favorite
  const addFavorite = useCallback(async (song: {
    spotifyId: string;
    title: string;
    artist: string;
    genre?: string;
    albumArt?: string;
    youtubeId?: string;
  }) => {
    if (!user) return { error: new Error('Must be logged in') };

    try {
      const { data, error: insertError } = await supabase
        .from('favorites')
        .insert({
          user_id: user.id,
          spotify_id: song.spotifyId,
          title: song.title,
          artist: song.artist,
          genre: song.genre || null,
          album_art: song.albumArt || null,
          youtube_id: song.youtubeId || null,
        })
        .select()
        .single();

      if (insertError) throw insertError;

      setFavorites(prev => [data, ...prev]);
      return { data, error: null };
    } catch (err) {
      console.error('Error adding favorite:', err);
      return { data: null, error: err as Error };
    }
  }, [user]);

  // Remove a favorite
  const removeFavorite = useCallback(async (spotifyId: string) => {
    if (!user) return { error: new Error('Must be logged in') };

    try {
      const { error: deleteError } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('spotify_id', spotifyId);

      if (deleteError) throw deleteError;

      setFavorites(prev => prev.filter(f => f.spotify_id !== spotifyId));
      return { error: null };
    } catch (err) {
      console.error('Error removing favorite:', err);
      return { error: err as Error };
    }
  }, [user]);

  // Toggle favorite
  const toggleFavorite = useCallback(async (song: {
    spotifyId: string;
    title: string;
    artist: string;
    genre?: string;
    albumArt?: string;
    youtubeId?: string;
  }) => {
    if (isFavorited(song.spotifyId)) {
      return removeFavorite(song.spotifyId);
    } else {
      return addFavorite(song);
    }
  }, [isFavorited, addFavorite, removeFavorite]);

  // Load favorites on mount and user change
  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  return {
    favorites,
    isLoading,
    error,
    isFavorited,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    refetch: fetchFavorites,
  };
}

// ============================================
// SEARCH HISTORY HOOK
// ============================================
export function useSearchHistory() {
  const { user } = useAuth();
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Fetch search history
  const fetchHistory = useCallback(async (limit = 10) => {
    if (!user) {
      setHistory([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('search_history')
        .select('*')
        .eq('user_id', user.id)
        .order('searched_at', { ascending: false })
        .limit(limit);

      if (fetchError) throw fetchError;
      setHistory(data || []);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching search history:', err);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  // Add to search history
  const addToHistory = useCallback(async (search: {
    query: string;
    spotifyId?: string;
    title?: string;
    artist?: string;
  }) => {
    if (!user) return { error: new Error('Must be logged in') };

    try {
      const { data, error: insertError } = await supabase
        .from('search_history')
        .insert({
          user_id: user.id,
          query: search.query,
          spotify_id: search.spotifyId || null,
          title: search.title || null,
          artist: search.artist || null,
        })
        .select()
        .single();

      if (insertError) throw insertError;

      // Add to beginning of history, keeping only latest entries
      setHistory(prev => [data, ...prev.slice(0, 9)]);
      return { data, error: null };
    } catch (err) {
      console.error('Error adding to history:', err);
      return { data: null, error: err as Error };
    }
  }, [user]);

  // Clear all history
  const clearHistory = useCallback(async () => {
    if (!user) return { error: new Error('Must be logged in') };

    try {
      const { error: deleteError } = await supabase
        .from('search_history')
        .delete()
        .eq('user_id', user.id);

      if (deleteError) throw deleteError;

      setHistory([]);
      return { error: null };
    } catch (err) {
      console.error('Error clearing history:', err);
      return { error: err as Error };
    }
  }, [user]);

  // Load history on mount and user change
  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  return {
    history,
    isLoading,
    error,
    addToHistory,
    clearHistory,
    refetch: fetchHistory,
  };
}
