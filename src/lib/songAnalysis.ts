import { supabase } from './supabase';
import type { SongData } from '@/app/App';

export interface SongAnalysisError {
  error: string;
}

export type SongAnalysisResult =
  | { success: true; data: SongData }
  | { success: false; error: string };

/**
 * Search for a song and get full analysis data
 * Uses Supabase Edge Function that combines Spotify + OpenAI APIs
 */
export async function analyzeSong(query: string): Promise<SongAnalysisResult> {
  try {
    const { data, error } = await supabase.functions.invoke('song-analysis', {
      body: { query },
    });

    if (error) {
      console.error('Supabase function error:', error);
      return {
        success: false,
        error: error.message || 'Failed to analyze song. Please try again.',
      };
    }

    if (data?.error) {
      return {
        success: false,
        error: data.error,
      };
    }

    // Validate required fields
    if (!data?.title || !data?.artist) {
      return {
        success: false,
        error: 'Invalid response from server. Please try again.',
      };
    }

    return {
      success: true,
      data: data as SongData,
    };
  } catch (err) {
    console.error('Song analysis error:', err);
    return {
      success: false,
      error: err instanceof Error ? err.message : 'An unexpected error occurred',
    };
  }
}

/**
 * Check if the song analysis service is configured
 * Returns false if Supabase is not set up
 */
export function isServiceConfigured(): boolean {
  try {
    const url = import.meta.env.VITE_SUPABASE_URL;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
    return Boolean(url && key);
  } catch {
    return false;
  }
}
