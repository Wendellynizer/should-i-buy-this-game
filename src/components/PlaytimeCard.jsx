'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Clock, Zap, Target } from 'lucide-react';

export function PlaytimeCard({ playtimeData }) {
  const formatTime = (hours) => {
    if (hours >= 24) {
      const days = Math.floor(hours / 24);
      const remainingHours = hours % 24;
      return remainingHours > 0 ? `${days}d ${remainingHours}h` : `${days}d`;
    }
    return `${hours}h`;
  };

  const getTimeDescription = (type, hours) => {
    switch (type) {
      case 'main':
        return hours <= 5 ? 'Quick experience' : 
               hours <= 15 ? 'Standard length' : 
               hours <= 30 ? 'Long adventure' : 'Epic journey';
      case 'mainPlusExtras':
        return 'With side content';
      case 'completionist':
        return 'Everything completed';
      default:
        return '';
    }
  };

  const playtimeItems = [
    {
      key: 'main',
      icon: <Clock className="h-4 w-4 text-blue-300" />,
      label: 'Main Story',
      time: playtimeData.main,
      color: 'from-blue-900/30 to-cyan-900/30',
      border: 'border-blue-500/30'
    },
    {
      key: 'mainPlusExtras',
      icon: <Zap className="h-4 w-4 text-purple-300" />,
      label: 'Main + Extras',
      time: playtimeData.mainPlusExtras,
      color: 'from-purple-900/30 to-violet-900/30',
      border: 'border-purple-500/30'
    },
    {
      key: 'completionist',
      icon: <Target className="h-4 w-4 text-green-300" />,
      label: 'Completionist',
      time: playtimeData.completionist,
      color: 'from-green-900/30 to-emerald-900/30',
      border: 'border-green-500/30'
    }
  ];

  return (
    <Card className="bg-slate-950/70 border-slate-600/60 backdrop-blur-sm shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-white">
          <Clock className="h-5 w-5 text-orange-400" />
          ⏱️ Playtime Estimate
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {playtimeItems.map((item) => (
          <div
            key={item.key}
            className={`bg-gradient-to-r ${item.color} border ${item.border} rounded-lg p-4`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {item.icon}
                <span className="text-white font-medium text-sm">
                  {item.label}
                </span>
              </div>
              <div className="text-right">
                <div className="text-white font-bold text-lg">
                  {formatTime(item.time)}
                </div>
              </div>
            </div>
            
            <div className="text-slate-300 text-xs">
              {getTimeDescription(item.key, item.time)}
            </div>
            
            {/* Progress bar visualization */}
            <div className="mt-2">
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-slate-700/50 rounded-full h-1">
                  <div
                    className="bg-gradient-to-r from-orange-400 to-yellow-400 h-1 rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min((item.time / playtimeData.completionist) * 100, 100)}%`
                    }}
                  />
                </div>
                <span className="text-slate-400 text-xs">
                  {Math.round((item.time / playtimeData.completionist) * 100)}%
                </span>
              </div>
            </div>
          </div>
        ))}
        
        {/* Value Assessment */}
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
          <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
            📊 Value Assessment
          </h4>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-300">Content Depth:</span>
              <span className={`font-medium ${
                playtimeData.main >= 20 ? 'text-green-400' :
                playtimeData.main >= 10 ? 'text-yellow-400' : 'text-orange-400'
              }`}>
                {playtimeData.main >= 20 ? 'Deep' :
                 playtimeData.main >= 10 ? 'Moderate' : 'Light'}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-slate-300">Replay Value:</span>
              <span className={`font-medium ${
                (playtimeData.completionist / playtimeData.main) >= 3 ? 'text-green-400' :
                (playtimeData.completionist / playtimeData.main) >= 2 ? 'text-yellow-400' : 'text-orange-400'
              }`}>
                {(playtimeData.completionist / playtimeData.main) >= 3 ? 'High' :
                 (playtimeData.completionist / playtimeData.main) >= 2 ? 'Medium' : 'Low'}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-slate-300">Side Content:</span>
              <span className="text-blue-400 font-medium">
                +{Math.round(((playtimeData.mainPlusExtras - playtimeData.main) / playtimeData.main) * 100)}% more
              </span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-slate-400 text-xs">
            Playtime estimates based on community data and genre analysis
          </p>
        </div>
      </CardContent>
    </Card>
  );
}