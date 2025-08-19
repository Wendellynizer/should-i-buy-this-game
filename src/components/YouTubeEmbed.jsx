'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Play, ExternalLink, Search, Loader2 } from 'lucide-react';

export function YouTubeEmbed({ youtubeData, gameName }) {
  const [isLoading, setIsLoading] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(youtubeData);
  
  const handleManualSearch = async () => {
    setIsLoading(true);
    try {
      // Try to find a gameplay video manually
      const { youtubeService } = await import('../lib/youtubeService');
      const video = await youtubeService.searchYouTubeGameplay(gameName);
      if (video) {
        setCurrentVideo(video);
      }
    } catch (error) {
      console.error('Manual YouTube search failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!currentVideo) {
    return (
      <Card className="w-full bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Play className="w-5 h-5 text-red-500" />
            Gameplay Video
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-slate-900 rounded-lg flex flex-col items-center justify-center p-6 text-center">
            <Play className="w-12 h-12 mx-auto mb-4 text-slate-600" />
            <p className="text-slate-400 mb-4">No gameplay video available for this game</p>
            <Button
              onClick={handleManualSearch}
              disabled={isLoading}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Search YouTube
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Determine embed URL based on video data
  const getEmbedUrl = (video) => {
    // Always use the video ID directly for proper embedding
    return `https://www.youtube.com/embed/${video.videoId}?rel=0&modestbranding=1&showinfo=0&iv_load_policy=3&enablejsapi=1`;
  };

  const getWatchUrl = (video) => {
    return `https://www.youtube.com/watch?v=${video.videoId}`;
  };

  const embedUrl = getEmbedUrl(currentVideo);
  const watchUrl = getWatchUrl(currentVideo);

  return (
    <Card className="w-full bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Play className="w-5 h-5 text-red-500" />
          Gameplay Video
        </CardTitle>
        
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
            YouTube
          </Badge>
          
          <a 
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-xs transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            Watch on YouTube
          </a>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          <div className="aspect-video bg-black rounded-lg overflow-hidden border border-slate-700">
            <iframe
              src={embedUrl}
              title={currentVideo.title}
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-white font-medium text-sm line-clamp-2">
              {currentVideo.title}
            </h3>
            
            {currentVideo.channelTitle && (
              <p className="text-slate-400 text-xs">
                by {currentVideo.channelTitle}
              </p>
            )}
            
            {currentVideo.description && (
              <p className="text-slate-500 text-xs line-clamp-3">
                {currentVideo.description}
              </p>
            )}
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
          <p className="text-slate-400 text-xs text-center">
            💡 Watch gameplay to see if the game matches your style
          </p>
          
          {/* Additional search option */}
          <div className="mt-2 flex justify-center">
            <Button
              onClick={handleManualSearch}
              disabled={isLoading}
              variant="ghost"
              size="sm"
              className="text-slate-400 hover:text-white hover:bg-slate-700"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-3 h-3 mr-1" />
                  Find different video
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}