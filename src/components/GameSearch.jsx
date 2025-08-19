'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export function GameSearch({ onSearch, loading }) {
  const [query, setQuery] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.trim() && !loading) {
      await onSearch(query.trim());
    }
  };

  const handleQuickSearch = async (gameName) => {
    setQuery(gameName);
    await onSearch(gameName);
  };

  const popularGames = [
    'Cyberpunk 2077',
    'The Witcher 3',
    'Red Dead Redemption 2',
    'Elden Ring',
    // 'Counter Strike',
    'Minecraft',
    'Grand Theft Auto V',
  ];

  return (
    <Card className="p-6 w-full max-w-2xl mx-auto bg-slate-950/90 border-slate-600/70 backdrop-blur-sm shadow-2xl">
      <div className="space-y-4">
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            🎮 Should I Buy This Game?
          </h1>
          <p className="text-white/90 text-sm sm:text-base">
            Get instant recommendations from Steam data with reviews, charts, and gameplay analysis
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search Steam games... (e.g., 'Cyberpunk', 'Witcher')"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 pr-4 py-3 text-base bg-slate-900/90 border-slate-500 text-white placeholder-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
              disabled={loading}
            />
          </div>
          
          <Button 
            type="submit" 
            disabled={!query.trim() || loading}
            className="w-full py-3 text-base font-medium bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 transition-smooth btn-hover disabled:hover:scale-100"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing Game...
              </>
            ) : (
              'Get Recommendation'
            )}
          </Button>
        </form>

        <div className="space-y-3">
          <p className="text-slate-300 text-sm text-center font-medium">Popular searches:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {popularGames.map((game) => (
              <button
                key={game}
                onClick={() => handleQuickSearch(game)}
                disabled={loading}
                className="px-3 py-1.5 text-xs bg-slate-800/80 hover:bg-slate-600 disabled:bg-slate-800 text-slate-200 rounded-full transition-smooth btn-hover disabled:hover:scale-100"
              >
                {game}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}