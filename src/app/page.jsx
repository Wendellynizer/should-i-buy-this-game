'use client';

import { useState, useEffect } from 'react';
// import { Toaster } from '@/components/ui/sonner';
import { Toaster } from 'sonner';
import { toast } from 'sonner';

import { GameSearch } from '../components/GameSearch';
import { GameSuggestions } from '../components/GameSuggestions';
import { GameSelection } from '../components/GameSelection';
import { GameBanner } from '../components/GameBanner';
import { VerdictCard } from '../components/VerdictCard';
import { GameDataTabs } from '../components/GameDataTabs';

import { gameService } from '../lib/gameService';
// import { GameData, PlaytimeData, PlayerData, ReviewHighlight, GameSuggestion } from '../types/ga';

import { sdk } from '@farcaster/miniapp-sdk'

export default function Page() {
  useEffect(() => {
    const initializeFarcaster = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 100))
        
        if (document.readyState !== 'complete') {
          await new Promise(resolve => {
            if (document.readyState === 'complete') {
              resolve(void 0)
            } else {
              window.addEventListener('load', () => resolve(void 0), { once: true })
            }
          })
        }
        
        await sdk.actions.ready()
        console.log('Farcaster SDK initialized successfully - app fully loaded')
      } catch (error) {
        console.error('Failed to initialize Farcaster SDK:', error)
        setTimeout(async () => {
          try {
            await sdk.actions.ready()
            console.log('Farcaster SDK initialized on retry')
          } catch (retryError) {
            console.error('Farcaster SDK retry failed:', retryError)
          }
        }, 1000)
      }
    }

    initializeFarcaster()
  }, [])
  const [gameData, setGameData] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [multipleOptions, setMultipleOptions] = useState([]);
  const [showSelection, setShowSelection] = useState(false);
  const [lastSearchTerm, setLastSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGameSearch = async (query) => {
    setLoading(true);
    setError(null);
    setGameData(null);
    setSuggestions([]);
    setMultipleOptions([]);
    setShowSelection(false);
    setLastSearchTerm(query);

    try {
      toast.loading('Searching for game...', { id: 'search' });
      
      const result = await gameService.searchWithSuggestions(query);
      
      if (result.found) {
        if (result.gameData) {
          // Single game found
          setGameData(result.gameData);
          toast.success(`Found ${result.gameData.name}!`, { id: 'search' });
        } else if (result.multipleOptions && result.multipleOptions.length > 0) {
          // Multiple games found, let user choose
          setMultipleOptions(result.multipleOptions);
          setShowSelection(true);
          toast.success(`Found ${result.multipleOptions.length} games matching "${query}"`, { 
            id: 'search',
            description: 'Choose the game you\'re looking for'
          });
        }
      } else {
        // Game not found, show suggestions
        setSuggestions(result.suggestions || []);
        setError(null);
        toast.error(`"${query}" not found in Steam database`, { 
          id: 'search',
          description: result.suggestions?.length ? 'Check out these similar games!' : 'Try a different search term'
        });
      }
      
    } catch (err) {
      console.error('Search error:', err);
      setError('Failed to search for game. Please try again.');
      setSuggestions([]);
      setMultipleOptions([]);
      setShowSelection(false);
      toast.error('Search failed', { id: 'search' });
    } finally {
      setLoading(false);
    }
  };

  const generateAdditionalData = (gameData) => {
    const playtimeData= gameService.generatePlaytimeData();
    const playerData= gameService.generatePlayerData();
    const reviewHighlights = gameService.generateReviewHighlights(gameData.steamData);
    
    return { playtimeData, playerData, reviewHighlights };
  };

  const handleGameSelection = async (appId, name) => {
    setLoading(true);
    setShowSelection(false);
    
    try {
      toast.loading(`Loading ${name}...`, { id: 'selection' });
      
      const gameData = await gameService.getGameDataByAppId(appId);
      
      if (gameData) {
        setGameData(gameData);
        setMultipleOptions([]);
        toast.success(`Loaded ${gameData.name}!`, { id: 'selection' });
      } else {
        toast.error('Failed to load game details', { id: 'selection' });
        setShowSelection(true); // Show selection again
      }
    } catch (err) {
      console.error('Game selection error:', err);
      toast.error('Failed to load game details', { id: 'selection' });
      setShowSelection(true); // Show selection again
    } finally {
      setLoading(false);
    }
  };
  
  const handleBackToSearch = () => {
    setShowSelection(false);
    setMultipleOptions([]);
    setGameData(null);
  };

  const getVerdictContainerStyle = (verdict) => {
    switch (verdict) {
      case 'good':
        return 'bg-gradient-to-r from-green-950/60 to-emerald-950/60 border border-green-500/50';
      case 'neutral':
        return 'bg-gradient-to-r from-slate-950/60 to-gray-950/60 border border-slate-500/50';
      case 'bad':
        return 'bg-gradient-to-r from-red-950/60 to-rose-950/60 border border-red-500/50';
      default:
        return 'bg-gradient-to-r from-blue-950/60 to-purple-950/60 border border-blue-500/50';
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mb-4">
            <span className="text-6xl">🎮</span>
          </div>
        </div>

        {/* Search Section */}
        <div className="mb-8">
          <GameSearch onSearch={handleGameSearch} loading={loading} />
        </div>

        {/* Error State */}
        {error && (
          <div className="text-center py-8">
            <div className="bg-red-950/50 border border-red-500/50 rounded-lg p-6 max-w-md mx-auto backdrop-blur-sm">
              <span className="text-2xl mb-2 block">😔</span>
              <p className="text-red-300 mb-2 font-semibold">Oops!</p>
              <p className="text-white text-sm">{error}</p>
            </div>
          </div>
        )}
        
        {/* Game Selection (Multiple Options) */}
        {!loading && showSelection && multipleOptions.length > 0 && (
          <GameSelection
            searchTerm={lastSearchTerm}
            gameOptions={multipleOptions}
            onSelectGame={handleGameSelection}
            onBack={handleBackToSearch}
            loading={loading}
          />
        )}
        
        {/* Game Suggestions (Not Found) */}
        {!loading && !gameData && !showSelection && suggestions.length > 0 && (
          <GameSuggestions 
            suggestions={suggestions}
            searchTerm={lastSearchTerm}
            onSelectGame={handleGameSearch}
            loading={loading}
          />
        )}

        {/* Results */}
        {gameData && (() => {
          const { playtimeData, playerData, reviewHighlights } = generateAdditionalData(gameData);
          
          return (
            <div className="space-y-8">
              {/* Game Banner */}
              <GameBanner gameData={gameData} />

              {/* Tabbed Game Data Interface */}
              <GameDataTabs 
                gameData={gameData}
                playtimeData={playtimeData}
                playerData={playerData}
                reviewHighlights={reviewHighlights}
              />

              {/* Final Recommendation */}
              <div className={`${getVerdictContainerStyle(gameData.verdict)} rounded-lg p-6 text-center backdrop-blur-sm`}>
                <h3 className="text-xl font-bold text-white mb-2">
                  Final Verdict
                </h3>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl">
                      {gameData.verdict === 'good' ? '🟢' : 
                       gameData.verdict === 'neutral' ? '🟡' : '🔴'}
                    </span>
                    <span className="text-lg font-semibold text-white">
                      {gameData.verdict === 'good' ? 'Definitely Buy!' : 
                       gameData.verdict === 'neutral' ? 'Wait for Sale' : 'Skip This One'}
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-full px-4 py-2">
                    <span className="text-white font-bold text-lg">
                      Score: {gameData.verdictScore}/100
                    </span>
                  </div>
                </div>
                <p className="text-white/90 text-sm">
                  Based on reviews, pricing, player base, and content analysis
                </p>
              </div>
            </div>
          );
        })()}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin text-4xl mb-4">🎮</div>
            <p className="text-white/80 font-medium">
              Analyzing game data from multiple sources...
            </p>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-400 text-sm">
          <p>
            Data sourced from Steam, community reviews, and price tracking services
          </p>
          <p className="mt-1">
            Recommendations are AI-generated and may vary based on personal preferences
          </p>
        </footer>
      </div>

      <Toaster 
        theme="dark" 
        position="top-center"
        toastOptions={{
          style: {
            background: '#1f2937',
            color: '#f9fafb',
            border: '1px solid #374151'
          }
        }}
      />
    </main>
  );
}