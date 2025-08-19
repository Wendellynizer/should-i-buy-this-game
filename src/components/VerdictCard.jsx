'use client';

import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function VerdictCard({ gameData }) {
  const getVerdictConfig = (verdict) => {
    switch (verdict) {
      case 'good':
        return {
          icon: '🟢',
          text: 'Worth Buying',
          bgColor: 'bg-green-900/30',
          borderColor: 'border-green-500',
          textColor: 'text-green-400'
        };
      case 'neutral':
        return {
          icon: '🟡',
          text: 'Wait for Sale',
          bgColor: 'bg-yellow-900/30',
          borderColor: 'border-yellow-500',
          textColor: 'text-yellow-400'
        };
      case 'bad':
        return {
          icon: '🔴',
          text: 'Skip This One',
          bgColor: 'bg-red-900/30',
          borderColor: 'border-red-500',
          textColor: 'text-red-400'
        };
      default:
        return {
          icon: '⚪',
          text: 'Unknown',
          bgColor: 'bg-gray-900/30',
          borderColor: 'border-gray-500',
          textColor: 'text-gray-400'
        };
    }
  };

  const config = getVerdictConfig(gameData.verdict);
  
  const getVerdictMessage = () => {
    const score = gameData.verdictScore;
    const verdict = gameData.verdict;
    
    if (verdict === 'good') {
      if (score >= 85) return 'Excellent choice! High ratings and great value.';
      return 'Solid pick with good reviews and content.';
    } else if (verdict === 'neutral') {
      if (score >= 60) return 'Good game, but better on sale or for genre fans.';
      return 'Mixed reviews - wait for a discount.';
    } else {
      return 'Poor reviews and value - consider alternatives.';
    }
  };

  return (
    <Card className={`${config.bgColor} ${config.borderColor} border-2`}>
      <CardHeader className="pb-3">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <img
              src={gameData.coverImage}
              alt={gameData.name}
              className="w-20 h-24 sm:w-24 sm:h-32 object-cover rounded-lg"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 line-clamp-2">
              {gameData.name}
            </h2>
            
            <div className="flex items-center gap-2 mb-3">
              <span className="text-3xl">{config.icon}</span>
              <div>
                <div className={`text-lg font-semibold ${config.textColor}`}>
                  {config.text}
                </div>
                <Badge variant="outline" className="text-xs">
                  Score: {gameData.verdictScore}/100
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          <p className="text-gray-300 text-sm leading-relaxed">
            {getVerdictMessage()}
          </p>
          
          {gameData.description && (
            <p className="text-gray-400 text-xs line-clamp-3">
              {gameData.description}
            </p>
          )}
          
          {gameData.steamData?.price_overview && (
            <div className="flex items-center gap-2 pt-2">
              <span className="text-white font-semibold">
                {gameData.steamData.price_overview.final_formatted}
              </span>
              {gameData.steamData.price_overview.discount_percent > 0 && (
                <>
                  <span className="text-gray-500 line-through text-sm">
                    {gameData.steamData.price_overview.initial_formatted}
                  </span>
                  <Badge className="bg-green-600 text-white text-xs">
                    -{gameData.steamData.price_overview.discount_percent}%
                  </Badge>
                </>
              )}
            </div>
          )}
          
          {gameData.steamData?.is_free && (
            <Badge className="bg-blue-600 text-white">
              Free to Play
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}