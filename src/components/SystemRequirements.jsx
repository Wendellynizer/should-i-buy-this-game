'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../components/ui/collapsible';
import { Badge } from '../components/ui/badge';
import { Monitor, ChevronDown, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export function SystemRequirements({ steamData }) {
  const [isOpen, setIsOpen] = useState(false);

  // Parse HTML requirements text
  const parseRequirements = (htmlText) => {
    if (!htmlText) return {};
    
    const requirements = {};
    const lines = htmlText.replace(/<[^>]*>/g, '\n').split('\n').filter(line => line.trim());
    
    let currentKey = '';
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.includes(':')) {
        const [key, value] = trimmed.split(':', 2);
        currentKey = key.trim();
        if (value) requirements[currentKey] = value.trim();
      } else if (currentKey && trimmed) {
        requirements[currentKey] = (requirements[currentKey] || '') + ' ' + trimmed;
      }
    }
    
    return requirements;
  };

  // Mock system check
  const checkSystemCompatibility = () => {
    const random = Math.random();
    if (random > 0.7) return { status: 'good', message: 'Your system exceeds requirements' };
    if (random > 0.3) return { status: 'warning', message: 'Your system meets minimum requirements' };
    return { status: 'bad', message: 'Your system may struggle with this game' };
  };

  const minReqs = steamData?.pc_requirements?.minimum ? 
    parseRequirements(steamData.pc_requirements.minimum) : {};
  const recReqs = steamData?.pc_requirements?.recommended ? 
    parseRequirements(steamData.pc_requirements.recommended) : {};

  const compatibility = checkSystemCompatibility();

  const getStatusIcon = (status) => {
    switch (status) {
      case 'good':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case 'bad':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Monitor className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'good':
        return 'border-green-500 bg-green-900/20';
      case 'warning':
        return 'border-yellow-500 bg-yellow-900/20';
      case 'bad':
        return 'border-red-500 bg-red-900/20';
      default:
        return 'border-gray-500 bg-gray-900/20';
    }
  };

  if (!steamData?.pc_requirements?.minimum && !steamData?.pc_requirements?.recommended) {
    return (
      <Card className="w-full bg-slate-950/90 border-slate-700/80 backdrop-blur-sm shadow-lg">
        <CardHeader className="border-b border-slate-700/50">
          <CardTitle className="text-white flex items-center gap-2">
            <Monitor className="w-5 h-5" />
            System Requirements
          </CardTitle>
        </CardHeader>
        <CardContent>

          <p className="text-slate-400 text-center py-4">
            System requirements not available for this game
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full bg-slate-950/90 border-slate-700/80 backdrop-blur-sm shadow-lg">
      <CardHeader className="border-b border-slate-700/50">
        <CardTitle className="text-white flex items-center gap-2">
          <Monitor className="w-5 h-5" />
          <span>System Requirements</span>
        </CardTitle>
        
        <div className={`flex items-center gap-2 p-3 rounded-lg border ${getStatusColor(compatibility.status)}`}>
          {getStatusIcon(compatibility.status)}
          <span className="text-white text-sm font-medium">
            {compatibility.message}
          </span>
        </div>
      </CardHeader>
      
      <CardContent>
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className='mt-4'>
          <CollapsibleTrigger className="flex items-center justify-between w-full p-3 bg-slate-800/70 hover:bg-slate-700/70 rounded-lg border border-slate-600/50 transition-colors">
            <span className="text-white font-medium">View Detailed Requirements</span>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </CollapsibleTrigger>
          
          <CollapsibleContent className="mt-4 space-y-4">
            {Object.keys(minReqs).length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
                    Minimum
                  </Badge>
                </div>
                
                <div className="grid gap-2 text-sm">
                  {Object.entries(minReqs).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-slate-400 font-medium">{key}:</span>
                      <span className="text-slate-200 sm:col-span-2">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {Object.keys(recReqs).length > 0 && (
              <div className="space-y-3 pt-4 border-t border-slate-700">
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-600 text-white text-xs">
                    Recommended
                  </Badge>
                </div>
                
                <div className="grid gap-2 text-sm">
                  {Object.entries(recReqs).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-slate-400 font-medium">{key}:</span>
                      <span className="text-slate-200 sm:col-span-2">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {steamData?.platforms && (
              <div className="pt-4 border-t border-slate-700">
                <p className="text-slate-400 text-sm mb-2">Supported Platforms:</p>
                <div className="flex flex-wrap gap-2">
                  {steamData.platforms.windows && (
                    <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">Windows</Badge>
                  )}
                  {steamData.platforms.mac && (
                    <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">macOS</Badge>
                  )}
                  {steamData.platforms.linux && (
                    <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">Linux</Badge>
                  )}
                </div>
              </div>
            )}
          </CollapsibleContent>
        </Collapsible>
        
        <div className="mt-4 text-center">
          <p className="text-slate-400 text-xs">
            Requirements shown are for PC version
          </p>
        </div>
      </CardContent>
    </Card>
  );
}