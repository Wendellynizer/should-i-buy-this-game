'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Star, MessageCircle, TrendingUp } from 'lucide-react';

export function ReviewHighlights({ highlights }) {
  const getSourceIcon = (source) => {
    switch (source) {
      case 'steam':
        return '🎮';
      case 'metacritic':
        return '⭐';
      case 'reddit':
        return '🗨️';
      default:
        return '📝';
    }
  };

  const getSourceColor = (source) => {
    switch (source) {
      case 'steam':
        return 'bg-blue-600/80 text-blue-100';
      case 'metacritic':
        return 'bg-yellow-600/80 text-yellow-100';
      case 'reddit':
        return 'bg-orange-600/80 text-orange-100';
      default:
        return 'bg-slate-600/80 text-slate-100';
    }
  };

  const getScoreColor = (score) => {
    if (!score) return 'text-slate-400';
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  // Separate reviews into pros and cons based on score
  const pros = highlights.filter(h => !h.score || h.score >= 70);
  const cons = highlights.filter(h => h.score && h.score < 70);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Pros Section */}
      <Card className="bg-slate-950/70 border-slate-600/60 backdrop-blur-sm shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-green-400">
            <TrendingUp className="h-5 w-5" />
            👍 What Players Love
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {pros.length === 0 ? (
            <p className="text-slate-400 text-sm italic">No positive reviews available</p>
          ) : (
            pros.slice(0, 3).map((highlight, index) => (
              <div key={index} className="bg-slate-800/50 rounded-lg p-4 border border-green-500/20">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getSourceIcon(highlight.source)}</span>
                    <Badge 
                      className={`text-xs font-medium ${getSourceColor(highlight.source)}`}
                      variant="outline"
                    >
                      {highlight.source.charAt(0).toUpperCase() + highlight.source.slice(1)}
                    </Badge>
                  </div>
                  {highlight.score && (
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-current text-yellow-400" />
                      <span className={`text-sm font-bold ${getScoreColor(highlight.score)}`}>
                        {highlight.score}
                      </span>
                    </div>
                  )}
                </div>
                <p className="text-white text-sm leading-relaxed">
                  {highlight.text}
                </p>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Cons Section */}
      <Card className="bg-slate-950/70 border-slate-600/60 backdrop-blur-sm shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-red-400">
            <MessageCircle className="h-5 w-5" />
            👎 Areas of Concern
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {cons.length === 0 ? (
            <div className="bg-slate-800/50 rounded-lg p-4 border border-green-500/20">
              <p className="text-green-300 text-sm">
                No major concerns reported! This game has generally positive feedback.
              </p>
            </div>
          ) : (
            cons.slice(0, 3).map((highlight, index) => (
              <div key={index} className="bg-slate-800/50 rounded-lg p-4 border border-red-500/20">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getSourceIcon(highlight.source)}</span>
                    <Badge 
                      className={`text-xs font-medium ${getSourceColor(highlight.source)}`}
                      variant="outline"
                    >
                      {highlight.source.charAt(0).toUpperCase() + highlight.source.slice(1)}
                    </Badge>
                  </div>
                  {highlight.score && (
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-current text-yellow-400" />
                      <span className={`text-sm font-bold ${getScoreColor(highlight.score)}`}>
                        {highlight.score}
                      </span>
                    </div>
                  )}
                </div>
                <p className="text-white text-sm leading-relaxed">
                  {highlight.text}
                </p>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Community Summary */}
      {highlights.length > 0 && (
        <Card className="lg:col-span-2 bg-slate-950/70 border-slate-600/60 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <h4 className="text-lg font-semibold text-white">
                📊 Community Consensus
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Average Score */}
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-white mb-1">
                    {highlights.filter(h => h.score).length > 0
                      ? Math.round(
                          highlights.filter(h => h.score).reduce((acc, h) => acc + h.score, 0) /
                          highlights.filter(h => h.score).length
                        )
                      : 'N/A'}
                  </div>
                  <div className="text-slate-300 text-sm">Average Score</div>
                </div>

                {/* Total Reviews */}
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-white mb-1">
                    {highlights.length}
                  </div>
                  <div className="text-slate-300 text-sm">Reviews Analyzed</div>
                </div>

                {/* Positive Ratio */}
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-white mb-1">
                    {highlights.length > 0 
                      ? Math.round((pros.length / highlights.length) * 100)
                      : 0}%
                  </div>
                  <div className="text-slate-300 text-sm">Positive</div>
                </div>
              </div>

              <p className="text-slate-400 text-sm">
                Reviews aggregated from Steam user feedback, critic reviews, and community discussions
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}