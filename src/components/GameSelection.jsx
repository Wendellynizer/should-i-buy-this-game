'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Calendar, Star } from 'lucide-react';

export function GameSelection({ searchTerm, gameOptions, onSelectGame, onBack, loading }) {
  if (!gameOptions || gameOptions.length === 0) {
    return null;
  }

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.getFullYear();
    } catch {
      return dateString;
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto mt-6 border-blue-500/50 bg-blue-950/30 backdrop-blur-sm shadow-lg">
      <CardHeader className="text-center pb-4">
        <div className="flex items-center justify-between mb-4">
          <Button
            onClick={onBack}
            variant="outline"
            size="sm"
            className="bg-slate-800/50 border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Search
          </Button>
          
          <Badge variant="outline" className="border-blue-500/50 text-blue-300">
            {gameOptions.length} results
          </Badge>
        </div>
        
        <CardTitle className="text-xl text-blue-400">
          Multiple Games Found
        </CardTitle>
        <p className="text-white/90 text-sm mt-2">
          We found {gameOptions.length} games matching "<span className="text-white font-semibold">{searchTerm}</span>". 
          Choose the one you're looking for:
        </p>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="grid gap-4">
          {gameOptions.map((game, index) => (
            <div
              key={game.appid || index}
              className="bg-slate-900/60 border border-slate-600/60 rounded-lg p-4 hover:bg-slate-800/80 transition-colors backdrop-blur-sm"
            >
              <div className="flex items-start gap-4">
                {/* Game Cover Image */}
                <div className="flex-shrink-0">
                  <img
                   src={game.header_image || `https://steamcdn-a.akamaihd.net/steam/apps/${game.appid}/header.jpg`}
                    alt={game.name}
                    className="w-24 h-16 sm:w-32 sm:h-20 object-cover rounded-lg bg-slate-800"
                    onError={(e) => {
                      e.currentTarget.src = "/images/steam.jpg"; // fallback if not found
                    }}
                  />
                </div>
                
                {/* Game Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-white text-lg line-clamp-2 pr-2">
                      {game.name}
                    </h3>
                    
                    <div className="flex flex-col sm:items-end gap-1">
                      {game.metacritic?.score && (
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-400 fill-current" />
                          <span className="text-yellow-300 text-sm font-medium">
                            {game.metacritic.score}
                          </span>
                        </div>
                      )}
                      
                      {game.release_date?.date && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-slate-400" />
                          <span className="text-slate-300 text-sm">
                            {formatDate(game.release_date.date)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Description */}
                  {game.short_description && (
                    <p className="text-slate-300 text-sm line-clamp-2 mb-3">
                      {game.short_description}
                    </p>
                  )}
                  
                  {/* Action */}
                  <div className="flex justify-end">
                    <Button
                      onClick={() => onSelectGame(game.appid, game.name)}
                      disabled={loading}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                    >
                      {loading ? 'Loading...' : 'Select This Game'}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {gameOptions.length > 10 && (
          <div className="mt-4 pt-4 border-t border-slate-600/60 text-center">
            <p className="text-slate-400 text-sm">
              Showing first 10 results. Try a more specific search term to narrow down results.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}