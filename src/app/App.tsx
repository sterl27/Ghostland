import React, { useState } from 'react';
import { SearchView } from '@/app/components/SearchView';
import { AnalysisResults } from '@/app/components/AnalysisResults';
import { AuthModal } from '@/app/components/AuthModal';
import { analyzeSong, isServiceConfigured } from '@/lib/songAnalysis';
import { useFavorites, useSearchHistory } from '@/lib/database';
import { useAuth } from '@/contexts/AuthContext';
import { Toaster, toast } from 'sonner';

export interface SongData {
  title: string;
  artist: string;
  youtubeId: string;
  genre: string;
  year: number;
  bpm: number;
  key: string;
  energy: number;
  danceability: number;
  valence: number;
  acousticness: number;
  instrumentalness: number;
  centralPhrase: string;
  analysis: string;
  artistInsight: string;
  themes: string[];
  spotifyId?: string;
  albumArt?: string;
}

// Demo song data (used as fallback when API is not configured)
const DEMO_SONGS: Record<string, SongData> = {
  'sad sad city': {
    title: 'SAD SAD CITY',
    artist: 'Ghostland Observatory',
    youtubeId: 'Qsy7kJyizoc',
    genre: 'Electro-Rock / Synth-Pop',
    year: 2008,
    bpm: 128,
    key: 'D Minor',
    energy: 85,
    danceability: 78,
    valence: 35,
    acousticness: 12,
    instrumentalness: 45,
    centralPhrase: "Ain't no party in a sad sad city",
    analysis: "This phrase serves as the thematic anchor of the track. Within the context of Ghostland Observatory's high-octane \"electro-clash\" sound, the phrase introduces a stark contrast between the energetic beat and the underlying lyrical melancholy. It suggests a place where external vibrancy fails to mask internal emptiness, creating a powerful juxtaposition that defines the song's emotional landscape.",
    artistInsight: "Known for their explosive live shows, the duo combines raw rock energy with synthesized beats. The Austin-based pair of Aaron Behrens and Thomas Turner have created a unique sound that defies easy categorization.",
    themes: ['Urban Isolation', 'Melancholy', 'Nightlife', 'Existential']
  },
  'midnight city': {
    title: 'MIDNIGHT CITY',
    artist: 'M83',
    youtubeId: 'dX3k_QDnzHE',
    genre: 'Synthwave / Dream Pop',
    year: 2011,
    bpm: 105,
    key: 'A Major',
    energy: 72,
    danceability: 65,
    valence: 68,
    acousticness: 8,
    instrumentalness: 35,
    centralPhrase: "Waiting in a car, waiting for a ride in the dark",
    analysis: "The song captures the essence of youthful longing and nocturnal adventure. The iconic saxophone solo and driving synths create a sense of endless possibility that defined the synthwave revival of the early 2010s.",
    artistInsight: "Anthony Gonzalez's M83 project evolved from shoegaze beginnings to become one of the defining acts of modern synthwave, blending 80s nostalgia with contemporary electronic production.",
    themes: ['Youth', 'Nostalgia', 'Freedom', 'Night']
  },
  'blinding lights': {
    title: 'BLINDING LIGHTS',
    artist: 'The Weeknd',
    youtubeId: '4NRXx6U8ABQ',
    genre: 'Synthwave / Pop',
    year: 2020,
    bpm: 171,
    key: 'F Minor',
    energy: 78,
    danceability: 52,
    valence: 33,
    acousticness: 0,
    instrumentalness: 0,
    centralPhrase: "I'm blinded by the lights",
    analysis: "A masterclass in retro-futurism, the track channels 80s synth-pop through a modern lens. The driving A-ha inspired synths paired with desperate lyrics about longing create an intoxicating blend of euphoria and heartache.",
    artistInsight: "The Weeknd's artistic evolution reached its peak with the 'After Hours' era, embracing a Las Vegas noir aesthetic while delivering some of the decade's most memorable pop moments.",
    themes: ['Longing', 'Sin City', 'Obsession', 'Isolation']
  }
};

// Check for demo song match (for suggested searches)
function findDemoSong(query: string): SongData | null {
  const normalizedQuery = query.toLowerCase().trim();
  for (const [key, song] of Object.entries(DEMO_SONGS)) {
    if (normalizedQuery.includes(key) ||
        normalizedQuery.includes(song.artist.toLowerCase()) ||
        key.includes(normalizedQuery)) {
      return song;
    }
  }
  return null;
}

function App() {
  const [view, setView] = useState<'search' | 'results'>('search');
  const [songData, setSongData] = useState<SongData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const { user } = useAuth();
  const { favorites, isFavorited, toggleFavorite } = useFavorites();
  const { history: searchHistory, addToHistory } = useSearchHistory();

  const handleSearch = async (query: string) => {
    setIsLoading(true);

    // First check if it's a demo song (for quick response on suggested searches)
    const demoSong = findDemoSong(query);

    // If API is not configured, use demo songs only
    if (!isServiceConfigured()) {
      if (demoSong) {
        setSongData(demoSong);
        setView('results');
      } else {
        toast.error('Service not configured. Try one of the suggested songs!');
      }
      setIsLoading(false);
      return;
    }

    // Use the real API
    const result = await analyzeSong(query);

    if (result.success) {
      setSongData(result.data);
      setView('results');
      // Add to search history if logged in
      if (user) {
        addToHistory({
          query,
          spotifyId: result.data.spotifyId,
          title: result.data.title,
          artist: result.data.artist,
        });
      }
    } else {
      // If API fails and we have a matching demo song, use that
      if (demoSong) {
        setSongData(demoSong);
        setView('results');
        toast.info('Using cached data for this song');
        // Add to search history if logged in
        if (user) {
          addToHistory({
            query,
            title: demoSong.title,
            artist: demoSong.artist,
          });
        }
      } else {
        toast.error(result.error);
      }
    }

    setIsLoading(false);
  };

  const handleBack = () => {
    setView('search');
    setSongData(null);
  };

  const handleToggleFavorite = async () => {
    if (!songData) return;
    if (!user) {
      setShowAuthModal(true);
      toast.info('Sign in to save favorites');
      return;
    }

    const result = await toggleFavorite({
      spotifyId: songData.spotifyId || `${songData.title}-${songData.artist}`,
      title: songData.title,
      artist: songData.artist,
      genre: songData.genre,
      youtubeId: songData.youtubeId,
    });

    if (result.error) {
      toast.error('Failed to update favorites');
    } else {
      toast.success(isFavorited(songData.spotifyId || `${songData.title}-${songData.artist}`)
        ? 'Removed from favorites'
        : 'Added to favorites'
      );
    }
  };

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#fff',
            border: '1px solid #333',
          },
        }}
      />
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      {view === 'search' ? (
        <SearchView
          onSearch={handleSearch}
          isLoading={isLoading}
          onAuthClick={() => setShowAuthModal(true)}
          searchHistory={searchHistory}
        />
      ) : (
        songData && (
          <AnalysisResults
            song={songData}
            onBack={handleBack}
            onToggleFavorite={handleToggleFavorite}
            isFavorited={isFavorited(songData.spotifyId || `${songData.title}-${songData.artist}`)}
          />
        )
      )}
    </>
  );
}

export default App;
