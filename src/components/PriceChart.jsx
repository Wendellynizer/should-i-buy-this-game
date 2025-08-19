'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { Badge } from '../components/ui/badge';
import { TrendingDown, TrendingUp } from 'lucide-react';

export function PriceChart({ gameData }) {
  // Generate mock price history data
  const generatePriceHistory = () => {
    const currentPrice = gameData.steamData?.price_overview?.final || 2999; // in cents
    const history = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    
    let price = currentPrice + Math.floor(Math.random() * 1000);
    
    for (let i = 0; i < 6; i++) {
      // Simulate price fluctuations
      const change = (Math.random() - 0.5) * 500;
      price = Math.max(price + change, currentPrice * 0.5);
      
      history.push({
        month: months[i],
        price: Math.floor(price / 100), // Convert to dollars
        originalPrice: Math.floor(price)
      });
    }
    
    return history;
  };

  const priceHistory = generatePriceHistory();
  const currentPrice = gameData.steamData?.price_overview?.final ? 
    Math.floor(gameData.steamData.price_overview.final / 100) : 29.99;
  const lowestPrice = Math.min(...priceHistory.map(p => p.price));
  const isGoodDeal = currentPrice <= lowestPrice * 1.1; // Within 10% of lowest
  
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800/90 p-3 rounded-lg border border-slate-600 shadow-lg backdrop-blur-sm">
          <p className="text-slate-300 text-sm">{`Month: ${label}`}</p>
          <p className="text-green-400 font-semibold">
            {`Price: $${payload[0].value.toFixed(2)}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="w-full bg-slate-950/90 border-slate-700/80 backdrop-blur-sm shadow-lg">
      <CardHeader className="border-b border-slate-700/50">
        <CardTitle className="text-white flex items-center gap-2">
          <span className="text-lg">💰</span>
          Price History
        </CardTitle>
        
        <div className="flex flex-wrap gap-2 pt-2">
          <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
            Current: ${currentPrice}
          </Badge>
          <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
            Lowest: ${lowestPrice.toFixed(2)}
          </Badge>
          {isGoodDeal ? (
            <Badge className="bg-green-600 text-white text-xs">
              <TrendingDown className="w-3 h-3 mr-1" />
              Good Deal
            </Badge>
          ) : (
            <Badge className="bg-red-600 text-white text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              Wait for Sale
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="h-48 sm:h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={priceHistory}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis 
                dataKey="month" 
                stroke="#CBD5E1"
                fontSize={12}
              />
              <YAxis 
                stroke="#CBD5E1"
                fontSize={12}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#10B981" 
                strokeWidth={3}
                dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#10B981', strokeWidth: 2, fill: '#059669' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-slate-400 text-xs">
            6-month price trend • Lower is better
          </p>
        </div>
        
        {gameData.steamData?.price_overview?.discount_percent && 
         gameData.steamData.price_overview.discount_percent > 0 && (
          <div className="mt-3 p-3 bg-green-900/30 border border-green-500/30 rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-green-400 font-semibold">Current Sale:</span>
              <span className="text-white">
                -{gameData.steamData.price_overview.discount_percent}%
              </span>
              <span className="text-xs text-slate-400">
                (Save ${((gameData.steamData.price_overview.initial - 
                          gameData.steamData.price_overview.final) / 100).toFixed(2)})
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}