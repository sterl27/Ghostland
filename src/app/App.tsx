import React, { useState } from 'react';
import { SearchView } from '@/app/components/SearchView';
import { AnalysisResults } from '@/app/components/AnalysisResults';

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
}

// Demo song data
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

function App() {
  const [view, setView] = useState<'search' | 'results'>('search');
  const [songData, setSongData] = useState<SongData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (query: string) => {
    setIsLoading(true);

    // Simulate API call with timeout
    setTimeout(() => {
      const normalizedQuery = query.toLowerCase().trim();

      // Try to find a matching song
      let foundSong: SongData | null = null;

      for (const [key, song] of Object.entries(DEMO_SONGS)) {
        if (normalizedQuery.includes(key) ||
            normalizedQuery.includes(song.artist.toLowerCase()) ||
            key.includes(normalizedQuery)) {
          foundSong = song;
          break;
        }
      }

      // Default to Sad Sad City if no match
      if (!foundSong) {
        foundSong = DEMO_SONGS['sad sad city'];
      }

      setSongData(foundSong);
      setIsLoading(false);
      setView('results');
    }, 1500);
  };

  const handleBack = () => {
    setView('search');
    setSongData(null);
  };

  return (
    <>
      {view === 'search' ? (
        <SearchView onSearch={handleSearch} isLoading={isLoading} />
      ) : (
        songData && <AnalysisResults song={songData} onBack={handleBack} />
      )}
    </>
  );
}

export default App;
