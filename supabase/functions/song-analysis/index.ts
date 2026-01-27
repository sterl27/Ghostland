import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Spotify API helpers
async function getSpotifyToken(): Promise<string> {
  const clientId = Deno.env.get("SPOTIFY_CLIENT_ID");
  const clientSecret = Deno.env.get("SPOTIFY_CLIENT_SECRET");

  if (!clientId || !clientSecret) {
    throw new Error("Spotify credentials not configured");
  }

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
    },
    body: "grant_type=client_credentials",
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(`Spotify auth failed: ${data.error_description || data.error}`);
  }

  return data.access_token;
}

interface SpotifyTrack {
  id: string;
  name: string;
  artists: { id: string; name: string }[];
  album: {
    release_date: string;
    images: { url: string }[];
  };
}

interface SpotifyAudioFeatures {
  energy: number;
  danceability: number;
  valence: number;
  acousticness: number;
  instrumentalness: number;
  tempo: number;
  key: number;
  mode: number;
}

interface SpotifyArtist {
  genres: string[];
  name: string;
  popularity: number;
}

async function searchSpotifyTrack(query: string, token: string): Promise<SpotifyTrack | null> {
  const response = await fetch(
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=1`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  const data = await response.json();
  if (!response.ok || !data.tracks?.items?.length) {
    return null;
  }

  return data.tracks.items[0];
}

async function getAudioFeatures(trackId: string, token: string): Promise<SpotifyAudioFeatures | null> {
  const response = await fetch(
    `https://api.spotify.com/v1/audio-features/${trackId}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (!response.ok) return null;
  return response.json();
}

async function getArtist(artistId: string, token: string): Promise<SpotifyArtist | null> {
  const response = await fetch(
    `https://api.spotify.com/v1/artists/${artistId}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (!response.ok) return null;
  return response.json();
}

// Map Spotify key number to musical key name
function getKeyName(key: number, mode: number): string {
  const keys = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const modeName = mode === 1 ? "Major" : "Minor";
  return key >= 0 && key < 12 ? `${keys[key]} ${modeName}` : "Unknown";
}

// YouTube search - returns video ID
async function searchYouTube(query: string): Promise<string> {
  // Try YouTube Data API if available
  const apiKey = Deno.env.get("YOUTUBE_API_KEY");

  if (apiKey) {
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query + " official music video")}&type=video&maxResults=1&key=${apiKey}`
      );
      const data = await response.json();
      if (data.items?.[0]?.id?.videoId) {
        return data.items[0].id.videoId;
      }
    } catch (e) {
      console.error("YouTube API error:", e);
    }
  }

  // Fallback: Use a simple search approach
  // Return empty string - frontend will construct search URL
  return "";
}

// OpenAI GPT-4 for generating analysis content
interface AIAnalysis {
  centralPhrase: string;
  analysis: string;
  artistInsight: string;
  themes: string[];
}

async function generateAIAnalysis(
  songInfo: {
    title: string;
    artist: string;
    genre: string;
    year: number;
    energy: number;
    danceability: number;
    valence: number;
    acousticness: number;
    instrumentalness: number;
    bpm: number;
    key: string;
  }
): Promise<AIAnalysis> {
  const openaiKey = Deno.env.get("OPENAI_API_KEY");

  if (!openaiKey) {
    // Fallback to generated content based on audio features
    return generateFallbackAnalysis(songInfo);
  }

  const prompt = `You are a music analyst. Analyze this song and provide insights.

Song: "${songInfo.title}" by ${songInfo.artist}
Genre: ${songInfo.genre}
Year: ${songInfo.year}
BPM: ${songInfo.bpm}
Key: ${songInfo.key}

Audio Features (0-100 scale):
- Energy: ${songInfo.energy} (intensity and activity)
- Danceability: ${songInfo.danceability} (rhythm suitability for dancing)
- Valence: ${songInfo.valence} (musical positivity/happiness)
- Acousticness: ${songInfo.acousticness} (acoustic vs electronic)
- Instrumentalness: ${songInfo.instrumentalness} (lack of vocals)

Respond in JSON format with these exact fields:
{
  "centralPhrase": "A memorable phrase or lyric that captures the song's essence (if you don't know the actual lyrics, create a thematic phrase that fits the mood)",
  "analysis": "2-3 sentences interpreting the song's emotional landscape and sonic character based on its audio features and genre",
  "artistInsight": "1-2 sentences about the artist's style and how this song fits their artistic identity",
  "themes": ["Theme1", "Theme2", "Theme3", "Theme4"]
}

The themes should be single words or short phrases (e.g., "Nostalgia", "Urban Isolation", "Euphoria", "Melancholy").`;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("OpenAI error:", data);
      return generateFallbackAnalysis(songInfo);
    }

    const content = data.choices[0]?.message?.content;
    if (!content) {
      return generateFallbackAnalysis(songInfo);
    }

    // Parse JSON from response (handle markdown code blocks)
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return generateFallbackAnalysis(songInfo);
    }

    const parsed = JSON.parse(jsonMatch[0]);
    return {
      centralPhrase: parsed.centralPhrase || "A journey through sound and emotion",
      analysis: parsed.analysis || generateFallbackAnalysis(songInfo).analysis,
      artistInsight: parsed.artistInsight || `${songInfo.artist} brings their unique sound to this ${songInfo.genre} track.`,
      themes: Array.isArray(parsed.themes) ? parsed.themes.slice(0, 4) : generateFallbackAnalysis(songInfo).themes,
    };
  } catch (e) {
    console.error("AI analysis error:", e);
    return generateFallbackAnalysis(songInfo);
  }
}

function generateFallbackAnalysis(songInfo: {
  title: string;
  artist: string;
  genre: string;
  energy: number;
  valence: number;
  danceability: number;
  acousticness: number;
}): AIAnalysis {
  // Generate themes based on audio features
  const themes: string[] = [];

  if (songInfo.valence < 40) themes.push("Melancholy");
  else if (songInfo.valence > 70) themes.push("Euphoria");
  else themes.push("Reflection");

  if (songInfo.energy > 70) themes.push("Intensity");
  else if (songInfo.energy < 30) themes.push("Serenity");
  else themes.push("Balance");

  if (songInfo.danceability > 65) themes.push("Movement");
  else themes.push("Contemplation");

  if (songInfo.acousticness > 50) themes.push("Organic");
  else themes.push("Electronic");

  // Generate mood description
  const moodDesc = songInfo.valence > 50
    ? "uplifting and positive"
    : "introspective and moody";

  const energyDesc = songInfo.energy > 60
    ? "driving energy"
    : "subtle atmosphere";

  return {
    centralPhrase: `Experiencing ${songInfo.genre.toLowerCase()} through a new lens`,
    analysis: `"${songInfo.title}" delivers ${moodDesc} vibes with ${energyDesc}. The track's ${songInfo.danceability > 60 ? "infectious rhythm" : "contemplative pace"} paired with its ${songInfo.acousticness > 50 ? "organic textures" : "electronic production"} creates a distinctive sonic experience.`,
    artistInsight: `${songInfo.artist} showcases their signature approach to ${songInfo.genre}, blending artistic vision with accessible appeal.`,
    themes,
  };
}

// Main handler
serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query } = await req.json();

    if (!query || typeof query !== "string") {
      return new Response(
        JSON.stringify({ error: "Search query is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get Spotify token
    const spotifyToken = await getSpotifyToken();

    // Search for track
    const track = await searchSpotifyTrack(query, spotifyToken);
    if (!track) {
      return new Response(
        JSON.stringify({ error: "Song not found. Try a different search term." }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Fetch audio features and artist info in parallel
    const [audioFeatures, artist] = await Promise.all([
      getAudioFeatures(track.id, spotifyToken),
      getArtist(track.artists[0].id, spotifyToken),
    ]);

    // Search YouTube for music video
    const youtubeId = await searchYouTube(`${track.name} ${track.artists[0].name}`);

    // Prepare song info for AI analysis
    const songInfo = {
      title: track.name,
      artist: track.artists[0].name,
      genre: artist?.genres?.[0] || "Unknown",
      year: parseInt(track.album.release_date?.substring(0, 4)) || new Date().getFullYear(),
      energy: Math.round((audioFeatures?.energy || 0.5) * 100),
      danceability: Math.round((audioFeatures?.danceability || 0.5) * 100),
      valence: Math.round((audioFeatures?.valence || 0.5) * 100),
      acousticness: Math.round((audioFeatures?.acousticness || 0.5) * 100),
      instrumentalness: Math.round((audioFeatures?.instrumentalness || 0) * 100),
      bpm: Math.round(audioFeatures?.tempo || 120),
      key: getKeyName(audioFeatures?.key ?? -1, audioFeatures?.mode ?? 0),
    };

    // Generate AI analysis
    const aiAnalysis = await generateAIAnalysis(songInfo);

    // Build final response matching SongData interface
    const songData = {
      title: track.name.toUpperCase(),
      artist: track.artists[0].name,
      youtubeId,
      genre: songInfo.genre,
      year: songInfo.year,
      bpm: songInfo.bpm,
      key: songInfo.key,
      energy: songInfo.energy,
      danceability: songInfo.danceability,
      valence: songInfo.valence,
      acousticness: songInfo.acousticness,
      instrumentalness: songInfo.instrumentalness,
      centralPhrase: aiAnalysis.centralPhrase,
      analysis: aiAnalysis.analysis,
      artistInsight: aiAnalysis.artistInsight,
      themes: aiAnalysis.themes,
      // Extra data that might be useful
      albumArt: track.album.images?.[0]?.url,
      spotifyId: track.id,
    };

    return new Response(
      JSON.stringify(songData),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error.message || "An unexpected error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
