'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, TrendingUp, Activity } from 'lucide-react';

export function PlayerChart({ playerData }) {
  const formatPlayerCount = (count) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(0)}K`;
    return count.toLocaleString();
  };

  const customTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold">{`${label} 2024`}</p>
          <p className="text-blue-300">
            {`Players: ${formatPlayerCount(payload[0].value)}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="bg-slate-950/70 border-slate-600/60 backdrop-blur-sm shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-white">
          <Activity className="h-5 w-5 text-blue-400" />
          📈 Player Base Trends
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Key Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border border-blue-500/30 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Users className="h-4 w-4 text-blue-300" />
              <span className="text-blue-300 text-sm font-medium">Current</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {formatPlayerCount(playerData.current)}
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/30 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-green-300" />
              <span className="text-green-300 text-sm font-medium">Peak</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {formatPlayerCount(playerData.peak)}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={playerData.history}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 12 }}
                tickFormatter={formatPlayerCount}
              />
              <Tooltip content={customTooltip} />
              <Line 
                type="monotone" 
                dataKey="players" 
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Trend Analysis */}
        <div className="bg-slate-800/50 rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-green-400" />
            Trend Analysis
          </h4>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-300">Growth Rate:</span>
              <span className="text-green-400 font-medium">
                +{Math.round(((playerData.current - playerData.history[0].players) / playerData.history[0].players) * 100)}%
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-slate-300">Player Retention:</span>
              <span className="text-blue-400 font-medium">
                {Math.round((playerData.current / playerData.peak) * 100)}% of peak
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-slate-300">Community Status:</span>
              <span className={`font-medium ${
                playerData.current > playerData.history[0].players ? 'text-green-400' : 
                playerData.current > (playerData.peak * 0.5) ? 'text-yellow-400' : 'text-red-400'
              }`}>
                {playerData.current > playerData.history[0].players ? 'Growing' : 
                 playerData.current > (playerData.peak * 0.5) ? 'Stable' : 'Declining'}
              </span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-slate-400 text-xs">
            Player count data estimated based on Steam activity and community metrics
          </p>
        </div>
      </CardContent>
    </Card>
  );
}