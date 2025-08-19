'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Lightbulb, TrendingUp } from 'lucide-react';

export function GameSuggestions({ suggestions, searchTerm, onSelectGame, loading }) {
  if (suggestions.length === 0) {
    return null;
  }

  return (
    <Card className="w-full max-w-2xl mx-auto mt-6 border-orange-500/50 bg-orange-950/30 backdrop-blur-sm shadow-lg">
      <CardHeader className="text-center pb-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Lightbulb className="h-5 w-5 text-orange-400" />
          <CardTitle className="text-lg text-orange-400">
            Game Not Found
          </CardTitle>
        </div>
        <p className="text-white/90 text-sm">
          We couldn't find "<span className="text-white font-semibold">{searchTerm}</span>", but here are some great games you might like:
        </p>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="grid gap-3">
          {suggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="bg-slate-900/60 border border-slate-600/60 rounded-lg p-4 hover:bg-slate-800/80 transition-colors backdrop-blur-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1">
                    {suggestion.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center px-2 py-1 text-xs bg-blue-900/30 text-blue-300 rounded-full border border-blue-500/30">
                      {suggestion.category}
                    </span>
                    <TrendingUp className="h-3 w-3 text-green-400" />
                  </div>
                  <p className="text-slate-300 text-sm">
                    {suggestion.reason}
                  </p>
                </div>
                
                <Button
                  onClick={() => onSelectGame(suggestion.name)}
                  disabled={loading}
                  variant="outline"
                  size="sm"
                  className="bg-blue-600/20 border-blue-500/50 text-blue-300 hover:bg-blue-600/40 hover:border-blue-400 flex-shrink-0"
                >
                  Try This
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-slate-600/60">
          <p className="text-slate-300 text-xs text-center">
            💡 Tip: Try searching for specific game titles, genres, or keywords like "RPG", "shooter", or "puzzle"
          </p>
        </div>
      </CardContent>
    </Card>
  );
}