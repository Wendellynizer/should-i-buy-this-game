'use client';

import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function GameBanner({ gameData }) {
  const getVerdictConfig = (verdict) => {
    switch (verdict) {
      case 'good':
        return {
          icon: '🟢',
          text: 'Worth Buying',
          bgGradient: 'from-green-900/40 via-emerald-900/30 to-green-800/20',
          textColor: 'text-green-300',
          badgeColor: 'bg-green-600/80 text-green-100'
        };
      case 'neutral':
        return {
          icon: '🟡',
          text: 'Wait for Sale',
          bgGradient: 'from-yellow-900/40 via-amber-900/30 to-yellow-800/20',
          textColor: 'text-yellow-300',
          badgeColor: 'bg-yellow-600/80 text-yellow-100'
        };
      case 'bad':
        return {
          icon: '🔴',
          text: 'Skip This One',
          bgGradient: 'from-red-900/40 via-rose-900/30 to-red-800/20',
          textColor: 'text-red-300',
          badgeColor: 'bg-red-600/80 text-red-100'
        };
      default:
        return {
          icon: '⚪',
          text: 'Unknown',
          bgGradient: 'from-slate-900/40 via-gray-900/30 to-slate-800/20',
          textColor: 'text-slate-300',
          badgeColor: 'bg-slate-600/80 text-slate-100'
        };
    }
  };

  const config = getVerdictConfig(gameData.verdict);
  
  const getVerdictMessage = () => {
    const score = gameData.verdictScore;
    const verdict = gameData.verdict;
    
    if (verdict === 'good') {
      if (score >= 85) return 'Exceptional game with outstanding ratings and great value';
      return 'Solid choice with good reviews and engaging content';
    } else if (verdict === 'neutral') {
      if (score >= 60) return 'Decent game, but consider waiting for a discount or if you\'re a genre fan';
      return 'Mixed reviews - better to wait for a significant price drop';
    } else {
      return 'Poor ratings and questionable value - consider exploring alternatives';
    }
  };

  // Create a background image overlay effect
  const backgroundImage = gameData.steamData?.background || gameData.coverImage;

  return (
    <div className="relative overflow-hidden rounded-xl">
      {/* Background Image with Overlay */}
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className={`absolute inset-0 bg-gradient-to-br ${config.bgGradient}`} />
        </div>
      )}
      
      {/* Fallback gradient if no background image */}
      {!backgroundImage && (
        <div className={`absolute inset-0 bg-gradient-to-br ${config.bgGradient} from-slate-900 via-slate-800 to-slate-900`} />
      )}

      {/* Content */}
      <Card className="relative bg-transparent border-0 shadow-none">
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Game Cover */}
            <div className="flex-shrink-0">
              <div className="relative">
                <img
                  src={gameData.coverImage}
                  alt={gameData.name}
                  className="w-32 h-40 sm:w-40 sm:h-52 object-cover rounded-lg shadow-2xl border-2 border-white/20"
                  onError={(e) => {
                    const target = e.target;
                    target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgdmlld0JveD0iMCAwIDIwMCAyNjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjYwIiBmaWxsPSIjMzc0MTUxIi8+Cjx0ZXh0IHg9IjEwMCIgeT0iMTMwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOUNBM0FGIiBmb250LXNpemU9IjQwIj7wn46uPC90ZXh0Pgo8L3N2Zz4=';
                  }}
                />
                {/* Verdict Badge Overlay */}
                <div className="absolute -top-2 -right-2">
                  <Badge className={`${config.badgeColor} border-0 shadow-lg text-sm font-bold px-3 py-1`}>
                    {config.icon}
                  </Badge>
                </div>
              </div>
            </div>
            
            {/* Game Info */}
            <div className="flex-1 min-w-0 text-center sm:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">
                {gameData.name}
              </h1>
              
              {/* Verdict */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl sm:text-5xl">{config.icon}</span>
                  <div>
                    <div className={`text-xl sm:text-2xl font-bold ${config.textColor}`}>
                      {config.text}
                    </div>
                    <Badge variant="outline" className="text-sm border-white/30 text-white/80">
                      Score: {gameData.verdictScore}/100
                    </Badge>
                  </div>
                </div>
              </div>
              
              {/* Verdict Message */}
              <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-4 max-w-2xl">
                {getVerdictMessage()}
              </p>
              
              {/* Game Description */}
              {gameData.description && (
                <p className="text-white/70 text-sm sm:text-base line-clamp-3 max-w-2xl mb-4">
                  {gameData.description}
                </p>
              )}
              
              {/* Price and Platform Info */}
              <div className="flex flex-wrap items-center gap-3">
                {gameData.steamData?.price_overview && (
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold text-xl">
                      {gameData.steamData.price_overview.final_formatted}
                    </span>
                    {gameData.steamData.price_overview.discount_percent > 0 && (
                      <>
                        <span className="text-white/50 line-through text-sm">
                          {gameData.steamData.price_overview.initial_formatted}
                        </span>
                        <Badge className="bg-green-600/90 text-white text-sm font-bold">
                          -{gameData.steamData.price_overview.discount_percent}%
                        </Badge>
                      </>
                    )}
                  </div>
                )}
                
                {gameData.steamData?.is_free && (
                  <Badge className="bg-blue-600/90 text-white font-bold text-sm">
                    Free to Play
                  </Badge>
                )}
                
                {gameData.steamData?.metacritic?.score && (
                  <Badge 
                    variant="outline" 
                    className={`border-white/30 font-bold ${
                      gameData.steamData.metacritic.score >= 75 
                        ? 'text-green-300 border-green-400/50' 
                        : gameData.steamData.metacritic.score >= 60
                        ? 'text-yellow-300 border-yellow-400/50'
                        : 'text-red-300 border-red-400/50'
                    }`}
                  >
                    Metacritic: {gameData.steamData.metacritic.score}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}