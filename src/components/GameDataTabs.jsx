'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ReviewHighlights } from '../components/ReviewHighlights';
import { PlayerChart } from '../components/PlayerChart';
import { PriceChart } from '../components/PriceChart';
import { PlaytimeCard } from '../components/PlaytimeCard';
import { SystemRequirements } from '../components/SystemRequirements';
import { YouTubeEmbed } from '../components/YouTubeEmbed';

export function GameDataTabs({ 
  gameData, 
  playtimeData, 
  playerData, 
  reviewHighlights 
}) {
  
  return (
    <div className="w-full">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 h-auto bg-slate-900/70 border border-slate-600/60 backdrop-blur-sm shadow-lg">
          <TabsTrigger 
            value="overview" 
            className="data-[state=active]:bg-blue-600/80 data-[state=active]:text-white text-slate-300 hover:text-white transition-colors text-sm sm:text-base px-2 py-3"
          >
            📊 Overview
          </TabsTrigger>
          <TabsTrigger 
            value="reviews"
            className="data-[state=active]:bg-green-600/80 data-[state=active]:text-white text-slate-300 hover:text-white transition-colors text-sm sm:text-base px-2 py-3"
          >
            ⭐ Reviews
          </TabsTrigger>
          <TabsTrigger 
            value="analytics"
            className="data-[state=active]:bg-purple-600/80 data-[state=active]:text-white text-slate-300 hover:text-white transition-colors text-sm sm:text-base px-2 py-3"
          >
            📈 Analytics  
          </TabsTrigger>
          <TabsTrigger 
            value="specs"
            className="data-[state=active]:bg-red-600/80 data-[state=active]:text-white text-slate-300 hover:text-white transition-colors text-sm sm:text-base px-2 py-3"
          >
            💻 System
          </TabsTrigger>
          <TabsTrigger 
            value="media"
            className="data-[state=active]:bg-pink-600/80 data-[state=active]:text-white text-slate-300 hover:text-white transition-colors text-sm sm:text-base px-2 py-3"
          >
            🎬 Media
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab - Quick Summary */}
        <TabsContent value="overview" className="mt-6">
          <Card className="bg-slate-950/70 border-slate-600/60 backdrop-blur-sm shadow-lg">
            <div className="p-6 space-y-6">
              <div className="text-center">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                  📊 Game Overview
                </h3>
              </div>
              
              {/* Key Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Steam Score */}
                <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border border-blue-500/30 rounded-lg p-4 text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-300 mb-1">
                    {gameData.steamData?.metacritic?.score || gameData.verdictScore || 'N/A'}
                  </div>
                  <div className="text-white font-semibold text-sm">
                    Steam Score
                  </div>
                </div>
                
                {/* Game Play Length */}
                <div className="bg-gradient-to-r from-purple-900/30 to-violet-900/30 border border-purple-500/30 rounded-lg p-4 text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-purple-300 mb-1">
                    {playtimeData.main >= 24 ? 
                      `${Math.round(playtimeData.main / 24)}d` : 
                      `${playtimeData.main}h`
                    }
                  </div>
                  <div className="text-white font-semibold text-sm">
                    Game Length
                  </div>
                </div>
                
                {/* Total Downloads */}
                <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/30 rounded-lg p-4 text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-green-300 mb-1">
                    {playerData.current >= 1000000 ? 
                      `${(playerData.current / 1000000).toFixed(1)}M` :
                      playerData.current >= 1000 ?
                      `${(playerData.current / 1000).toFixed(0)}K` :
                      playerData.current.toLocaleString()
                    }
                  </div>
                  <div className="text-white font-semibold text-sm">
                    Downloads
                  </div>
                </div>
                
                {/* Current Price */}
                <div className="bg-gradient-to-r from-yellow-900/30 to-amber-900/30 border border-yellow-500/30 rounded-lg p-4 text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-yellow-300 mb-1">
                    {gameData.steamData?.is_free ? 'Free' : 
                     gameData.steamData?.price_overview?.final_formatted || 'N/A'}
                  </div>
                  <div className="text-white font-semibold text-sm">
                    Current Price
                  </div>
                </div>
              </div>
              
              {/* Genre Tags */}
              {gameData.steamData?.genres && gameData.steamData.genres.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Genres</h4>
                  <div className="flex flex-wrap gap-2">
                    {gameData.steamData.genres.slice(0, 6).map((genre) => (
                      <Badge 
                        key={genre.id}
                        variant="outline" 
                        className="border-slate-500/50 text-slate-300 hover:bg-slate-700/50"
                      >
                        {genre.description}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Release Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                {gameData.steamData?.release_date && (
                  <div className="bg-slate-800/50 rounded-lg p-3">
                    <span className="text-slate-300 font-semibold">Release Date:</span>
                    <div className="text-white mt-1">
                      {gameData.steamData.release_date.date}
                    </div>
                  </div>
                )}
                
                {gameData.steamData?.developers && gameData.steamData.developers.length > 0 && (
                  <div className="bg-slate-800/50 rounded-lg p-3">
                    <span className="text-slate-300 font-semibold">Developer:</span>
                    <div className="text-white mt-1">
                      {gameData.steamData.developers[0]}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="mt-6">
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                ⭐ Reviews & Community Feedback
              </h3>
              <p className="text-slate-300">
                Aggregated reviews from Steam, Reddit, and gaming communities
              </p>
            </div>
            <ReviewHighlights highlights={reviewHighlights} />
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="mt-6">
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                📈 Analytics & Pricing
              </h3>
              <p className="text-slate-300">
                Player base trends, playtime data, and pricing analysis
              </p>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <PlayerChart playerData={playerData} />
              <PlaytimeCard playtimeData={playtimeData} />
            </div>
            <div className="mt-6">
              <PriceChart gameData={gameData} />
            </div>
          </div>
        </TabsContent>



        {/* System Requirements Tab */}
        <TabsContent value="specs" className="mt-6">
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                💻 System Requirements
              </h3>
              <p className="text-slate-300">
                Minimum and recommended PC specifications
              </p>
            </div>
            <SystemRequirements steamData={gameData.steamData} />
          </div>
        </TabsContent>

        {/* Media Tab */}
        <TabsContent value="media" className="mt-6">
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                🎬 Gameplay & Media
              </h3>
              <p className="text-slate-300">
                Official gameplay videos and screenshots
              </p>
            </div>
            <YouTubeEmbed 
              youtubeData={gameData.youtubeData} 
              gameName={gameData.name} 
            />
            
            {/* Additional Screenshots */}
            {gameData.steamData?.screenshots && gameData.steamData.screenshots.length > 0 && (
              <Card className="bg-slate-950/70 border-slate-600/60 backdrop-blur-sm shadow-lg">
                <div className="p-6">
                  <h4 className="text-lg font-semibold text-white mb-4">
                    📸 Game Screenshots
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {gameData.steamData.screenshots.slice(0, 6).map((screenshot, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={screenshot.path_thumbnail}
                          alt={`${gameData.name} screenshot ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg transition-transform group-hover:scale-105"
                          onError={(e) => {
                            const target = e.target;
                            target.style.display = 'none';
                          }}
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm font-medium">View Full Size</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}