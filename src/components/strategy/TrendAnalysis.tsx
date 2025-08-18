
import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Zap, Clock, Eye, MessageCircle } from 'lucide-react';

interface Trend {
  topic: string;
  momentum: 'rising' | 'peaking' | 'declining';
  volume: number;
  volumeChange: number;
  timeframe: string;
  platforms: string[];
  relevanceScore: number;
  examplePosts: number;
}

const TrendAnalysis = () => {
  const [category, setCategory] = useState('all');
  const [timeframe, setTimeframe] = useState('7d');

  const trends: Trend[] = [
    {
      topic: 'AI-Powered Productivity Tools',
      momentum: 'rising',
      volume: 45200,
      volumeChange: 127.5,
      timeframe: 'Last 7 days',
      platforms: ['LinkedIn', 'Twitter', 'Reddit'],
      relevanceScore: 92,
      examplePosts: 1247
    },
    {
      topic: 'Remote Work Mental Health',
      momentum: 'peaking',
      volume: 38900,
      volumeChange: 23.1,
      timeframe: 'Last 3 days',
      platforms: ['LinkedIn', 'Instagram', 'TikTok'],
      relevanceScore: 87,
      examplePosts: 892
    },
    {
      topic: 'Sustainable Tech Practices',
      momentum: 'rising',
      volume: 29300,
      volumeChange: 89.2,
      timeframe: 'Last 5 days',
      platforms: ['LinkedIn', 'Twitter'],
      relevanceScore: 78,
      examplePosts: 654
    },
    {
      topic: 'Crypto Market Predictions',
      momentum: 'declining',
      volume: 52100,
      volumeChange: -15.8,
      timeframe: 'Last 14 days',
      platforms: ['Twitter', 'Reddit', 'YouTube'],
      relevanceScore: 45,
      examplePosts: 2103
    }
  ];

  const getMomentumColor = (momentum: string) => {
    switch (momentum) {
      case 'rising': return 'text-emerald-600';
      case 'peaking': return 'text-amber-600';
      default: return 'text-red-600';
    }
  };

  const getMomentumIcon = (momentum: string) => {
    switch (momentum) {
      case 'rising': return <TrendingUp className="w-4 h-4" />;
      case 'peaking': return <Zap className="w-4 h-4" />;
      default: return <TrendingDown className="w-4 h-4" />;
    }
  };

  const getMomentumBg = (momentum: string) => {
    switch (momentum) {
      case 'rising': return 'bg-emerald-100';
      case 'peaking': return 'bg-amber-100';
      default: return 'bg-red-100';
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  const getRelevanceColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">Trend Analysis</h2>
          <p className="text-sm text-neutral-600 mt-1">Discover emerging topics and conversations</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
          >
            <option value="all">All Categories</option>
            <option value="tech">Technology</option>
            <option value="business">Business</option>
            <option value="lifestyle">Lifestyle</option>
          </select>
          
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {trends.map((trend, index) => (
          <div key={index} className="border border-neutral-200 rounded-xl p-5 hover:border-neutral-300 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="font-medium text-neutral-900">{trend.topic}</h3>
                  <div className={`flex items-center space-x-1 px-2 py-1 ${getMomentumBg(trend.momentum)} rounded-lg`}>
                    <span className={getMomentumColor(trend.momentum)}>
                      {getMomentumIcon(trend.momentum)}
                    </span>
                    <span className={`text-xs font-medium capitalize ${getMomentumColor(trend.momentum)}`}>
                      {trend.momentum}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-neutral-600 mb-3">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{formatNumber(trend.volume)} mentions</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{formatNumber(trend.examplePosts)} posts</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{trend.timeframe}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`text-lg font-bold ${trend.volumeChange >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {trend.volumeChange >= 0 ? '+' : ''}{trend.volumeChange.toFixed(1)}%
                </div>
                <div className="text-xs text-neutral-500">volume change</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-xs text-neutral-600 mb-2">Relevance Score</div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-neutral-100 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        trend.relevanceScore >= 80 ? 'bg-emerald-500' : 
                        trend.relevanceScore >= 60 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${trend.relevanceScore}%` }}
                    />
                  </div>
                  <span className={`text-sm font-medium ${getRelevanceColor(trend.relevanceScore)}`}>
                    {trend.relevanceScore}%
                  </span>
                </div>
              </div>
              
              <div>
                <div className="text-xs text-neutral-600 mb-2">Active Platforms</div>
                <div className="flex flex-wrap gap-1">
                  {trend.platforms.map((platform, idx) => (
                    <span key={idx} className="px-2 py-1 bg-sage/10 text-sage rounded text-xs font-medium">
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
              <button className="text-sage hover:text-sage/80 text-sm font-medium transition-colors duration-200">
                View Examples
              </button>
              <button className="bg-sage/10 text-sage px-3 py-1 rounded-lg text-sm font-medium hover:bg-sage/20 transition-colors duration-200">
                Create Content
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-neutral-100">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-xl font-bold text-emerald-600 mb-1">3</div>
            <div className="text-xs text-neutral-600">Rising Trends</div>
          </div>
          <div>
            <div className="text-xl font-bold text-amber-600 mb-1">1</div>
            <div className="text-xs text-neutral-600">Peaking</div>
          </div>
          <div>
            <div className="text-xl font-bold text-sage mb-1">87%</div>
            <div className="text-xs text-neutral-600">Avg Relevance</div>
          </div>
          <div>
            <div className="text-xl font-bold text-warm-blue mb-1">165k</div>
            <div className="text-xs text-neutral-600">Total Volume</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendAnalysis;
