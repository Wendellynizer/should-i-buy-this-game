'use client';

export class YouTubeService {
  constructor() {
    this.gameVideoMapping = {
      // Popular games with known good gameplay videos
      'cyberpunk 2077': {
        videoId: 'LembwKDo1Dk',
        title: 'Cyberpunk 2077 - 45 Minutes of Gameplay',
        channelTitle: 'CD PROJEKT RED',
        description: 'Official gameplay from CD PROJEKT RED showcasing Night City',
        thumbnailUrl: 'https://img.youtube.com/vi/LembwKDo1Dk/maxresdefault.jpg'
      },
      'the witcher 3': {
        videoId: 'c0i88t0Kacs',
        title: 'The Witcher 3: Wild Hunt - 35 Minutes of Gameplay',
        channelTitle: 'CD PROJEKT RED',
        description: 'Official gameplay trailer showing combat, exploration and story',
        thumbnailUrl: 'https://img.youtube.com/vi/c0i88t0Kacs/maxresdefault.jpg'
      },
      "baldur's gate 3": {
        videoId: 'OcP0WdH7rTs',
        title: "Baldur's Gate 3 - 25 Minutes of Gameplay",
        channelTitle: 'Larian Studios',
        description: 'Official gameplay demonstration from Larian Studios',
        thumbnailUrl: 'https://img.youtube.com/vi/OcP0WdH7rTs/maxresdefault.jpg'
      },
      'elden ring': {
        videoId: 'E3Huy2cdih0',
        title: 'Elden Ring - Official Gameplay Trailer',
        channelTitle: 'BANDAI NAMCO Entertainment',
        description: 'Official gameplay trailer showcasing the world and combat',
        thumbnailUrl: 'https://img.youtube.com/vi/E3Huy2cdih0/maxresdefault.jpg'
      },
      'grand theft auto v': {
        videoId: 'QkkoHAzjnUs',
        title: 'Grand Theft Auto V - Official Gameplay Video',
        channelTitle: 'Rockstar Games',
        description: 'Official gameplay trailer from Rockstar Games',
        thumbnailUrl: 'https://img.youtube.com/vi/QkkoHAzjnUs/maxresdefault.jpg'
      },
      'counter-strike 2': {
        videoId: 'KUs-TcdDSxw',
        title: 'Counter-Strike 2 - Official Gameplay',
        channelTitle: 'Valve',
        description: 'Official gameplay showcase from Valve',
        thumbnailUrl: 'https://img.youtube.com/vi/KUs-TcdDSxw/maxresdefault.jpg'
      },
      'red dead redemption 2': {
        videoId: 'Dw_oH5oiUSE',
        title: 'Red Dead Redemption 2 - Official Gameplay Video',
        channelTitle: 'Rockstar Games',
        description: 'Official gameplay trailer showcasing the open world',
        thumbnailUrl: 'https://img.youtube.com/vi/Dw_oH5oiUSE/maxresdefault.jpg'
      },
      'portal 2': {
        videoId: 'tax4e4hBBZc',
        title: 'Portal 2 - Official Gameplay Trailer',
        channelTitle: 'Valve',
        description: 'Official Portal 2 gameplay featuring puzzle mechanics',
        thumbnailUrl: 'https://img.youtube.com/vi/tax4e4hBBZc/maxresdefault.jpg'
      },
      'fallout 4': {
        videoId: 'GE2BkLqMef4',
        title: 'Fallout 4 - Official Gameplay Trailer',
        channelTitle: 'Bethesda Softworks',
        description: 'Official gameplay showcase from Bethesda',
        thumbnailUrl: 'https://img.youtube.com/vi/GE2BkLqMef4/maxresdefault.jpg'
      },
      'dota 2': {
        videoId: '-cSFPIwMEq4',
        title: 'Dota 2 - Official Gameplay Overview',
        channelTitle: 'Valve',
        description: 'Introduction to Dota 2 gameplay and mechanics',
        thumbnailUrl: 'https://img.youtube.com/vi/-cSFPIwMEq4/maxresdefault.jpg'
      },
      'minecraft': {
        videoId: 'MmB9b5njVbA',
        title: 'Minecraft - Official Trailer',
        channelTitle: 'Minecraft',
        description: 'Official Minecraft gameplay trailer',
        thumbnailUrl: 'https://img.youtube.com/vi/MmB9b5njVbA/maxresdefault.jpg'
      },
      'apex legends': {
        videoId: 'UMJb_mkqynU',
        title: 'Apex Legends - Official Gameplay Trailer',
        channelTitle: 'Apex Legends',
        description: 'Official battle royale gameplay showcase',
        thumbnailUrl: 'https://img.youtube.com/vi/UMJb_mkqynU/maxresdefault.jpg'
      },
      'valorant': {
        videoId: 'IhhjcB2ZjIM',
        title: 'VALORANT - Official Gameplay Trailer',
        channelTitle: 'VALORANT',
        description: 'Tactical FPS gameplay from Riot Games',
        thumbnailUrl: 'https://img.youtube.com/vi/IhhjcB2ZjIM/maxresdefault.jpg'
      },
      'overwatch 2': {
        videoId: 'GKXS_YA9s7E',
        title: 'Overwatch 2 - Official Gameplay Trailer',
        channelTitle: 'PlayOverwatch',
        description: 'Hero shooter gameplay showcase',
        thumbnailUrl: 'https://img.youtube.com/vi/GKXS_YA9s7E/maxresdefault.jpg'
      },
      'call of duty': {
        videoId: 'r72GP1PIZa0',
        title: 'Call of Duty - Modern Warfare Gameplay',
        channelTitle: 'Call of Duty',
        description: 'Modern military FPS gameplay',
        thumbnailUrl: 'https://img.youtube.com/vi/r72GP1PIZa0/maxresdefault.jpg'
      },
      'league of legends': {
        videoId: 'IzMnCv_lPxI',
        title: 'League of Legends - Season 2024 Gameplay',
        channelTitle: 'League of Legends',
        description: 'MOBA gameplay showcase from Riot Games',
        thumbnailUrl: 'https://img.youtube.com/vi/IzMnCv_lPxI/maxresdefault.jpg'
      },
      'fortnite': {
        videoId: 'WyzhcXS6TkQ',
        title: 'Fortnite - Official Gameplay Trailer',
        channelTitle: 'Fortnite',
        description: 'Battle royale building gameplay',
        thumbnailUrl: 'https://img.youtube.com/vi/WyzhcXS6TkQ/maxresdefault.jpg'
      },
      'among us': {
        videoId: 'nsJZ_kKjXcE',
        title: 'Among Us - Official Gameplay Trailer',
        channelTitle: 'InnerSloth',
        description: 'Social deduction gameplay overview',
        thumbnailUrl: 'https://img.youtube.com/vi/nsJZ_kKjXcE/maxresdefault.jpg'
      },
      'terraria': {
        videoId: 'w7uOhFTrrq0',
        title: 'Terraria - Official Gameplay Trailer',
        channelTitle: '505 Games',
        description: '2D sandbox adventure gameplay',
        thumbnailUrl: 'https://img.youtube.com/vi/w7uOhFTrrq0/maxresdefault.jpg'
      }
    };
  }

  async searchYouTubeGameplay(gameName) {
    try {
      const gameKey = gameName.toLowerCase().trim();
      
      // First, check our curated mapping for high-quality official videos
      const exactMatch = this.gameVideoMapping[gameKey];
      if (exactMatch) {
        return exactMatch;
      }
      
      // Check for partial matches in our curated list
      for (const [key, video] of Object.entries(this.gameVideoMapping)) {
        if (gameKey.includes(key) || key.includes(gameKey)) {
          return video;
        }
      }
      
      // Enhanced search for common game variations
      const commonVariations = {
        'counter strike': 'counter-strike 2',
        'cs2': 'counter-strike 2',
        'cs': 'counter-strike 2',
        'witcher': 'the witcher 3',
        'cyberpunk': 'cyberpunk 2077',
        'gta': 'grand theft auto v',
        'gta 5': 'grand theft auto v',
        'minecraft': 'minecraft',
        'apex': 'apex legends',
        'valorant': 'valorant',
        'overwatch': 'overwatch 2',
        'cod': 'call of duty',
        'lol': 'league of legends',
        'fortnite': 'fortnite',
        'among us': 'among us',
        'terraria': 'terraria'
      };
      
      // Check variations
      for (const [variation, actualGame] of Object.entries(commonVariations)) {
        if (gameKey.includes(variation) || variation.includes(gameKey)) {
          const video = this.gameVideoMapping[actualGame];
          if (video) return video;
        }
      }
      
      // If no curated video found, return null instead of broken search embed
      // This will let the component handle the "no video" state properly
      return null;
      
    } catch (error) {
      console.error('YouTube search error:', error);
      return null;
    }
  }
  
  async findGameplayVideo(gameName) {
    try {
      // Use YouTube search through proxy to find real videos
      const searchQuery = `${gameName} gameplay trailer official`;
      const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(searchQuery)}&type=video&maxResults=1&order=relevance`;
      
      // Note: This would need an API key in production, but let's try anyway
      const response = await fetch('/api/proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          protocol: 'https',
          origin: 'www.googleapis.com',
          path: `/youtube/v3/search?part=snippet&q=${encodeURIComponent(searchQuery)}&type=video&maxResults=1&order=relevance`,
          method: 'GET',
          headers: {}
        }),
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.items && data.items.length > 0) {
          const video = data.items[0];
          return {
            videoId: video.id.videoId,
            title: video.snippet.title,
            channelTitle: video.snippet.channelTitle,
            description: video.snippet.description,
            thumbnailUrl: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.default.url
          };
        }
      }
    } catch (error) {
      console.log('YouTube API search failed, using fallback');
    }
    
    return null;
  }
  
  generateFallbackVideo(gameName) {
    // Create a fallback that will work with manual search
    return {
      videoId: 'dQw4w9WgXcQ', // Rick Roll as absolute fallback (at least it's a real video!)
      title: `${gameName} - No Gameplay Video Available`,
      channelTitle: 'Manual Search Required',
      description: `No official gameplay video found for ${gameName}. Use the search button to find gameplay videos.`,
      thumbnailUrl: `https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg`
    };
  }
  
  // Helper method to get curated video for popular games
  getCuratedGameplayVideo(gameName) {
    const gameKey = gameName.toLowerCase().trim();
    return this.gameVideoMapping[gameKey] || null;
  }
  
  // Helper method to validate if a video ID exists
  async validateVideoId(videoId) {
    try {
      const response = await fetch(`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`);
      return response.ok;
    } catch {
      return false;
    }
  }
}

export const youtubeService = new YouTubeService();