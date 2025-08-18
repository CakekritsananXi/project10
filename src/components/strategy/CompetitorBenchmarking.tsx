
import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Eye, Heart, MessageCircle, BarChart3 } from 'lucide-react';

interface Competitor {
  name: string;
  avatar: string;
  followers: number;
  followersChange: number;
  engagement: number;
  engagementChange: number;
  postsPerWeek: number;
  topContent: string;
  strongestPlatform: string;
}

const CompetitorBenchmarking = () => {
  const [timeframe, setTimeframe] = useState('30d');

  const competitors: Competitor[] = [
    {
      name: 'TechFlow Solutions',
      avatar: 'TF',
      followers: 45200,
      followersChange: 12.5,
      engagement: 4.2,
      engagementChange: -2.1,
      postsPerWeek: 14,
      topContent: 'How-to tutorials',
      strongestPlatform: 'LinkedIn'
    },
    {
      name: 'Innovation Labs',
      avatar: 'IL',
      followers: 38900,
      followersChange: 8.3,
      engagement: 5.7,
      engagementChange: 15.2,
      postsPerWeek: 10,
      topContent: 'Industry insights',
      strongestPlatform: 'Twitter'
    },
    {
      name: 'Digital Pioneers',
      avatar: 'DP',
      followers: 52100,
      followersChange: -3.2,
      engagement: 3.8,
      engagementChange: -5.8,
      postsPerWeek: 18,
      topContent: 'Product demos',
      strongestPlatform: 'Instagram'
    }
  ];

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  const getChangeColor = (change: number) => {
    return change >= 0 ? 'text-emerald-600' : 'text-red-600';
  };

  const getChangeIcon = (change: number) => {
    return change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />;
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">Competitor Benchmarking</h2>
          <p className="text-sm text-neutral-600 mt-1">Track and analyze competitor performance</p>
        </div>
        
        <select
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          className="px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 3 months</option>
        </select>
      </div>

      <div className="space-y-4">
        {competitors.map((competitor, index) => (
          <div key={index} className="border border-neutral-200 rounded-xl p-4 hover:border-neutral-300 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-sage rounded-full flex items-center justify-center text-white font-medium">
                  {competitor.avatar}
                </div>
                <div>
                  <h3 className="font-medium text-neutral-900">{competitor.name}</h3>
                  <p className="text-sm text-neutral-600">Strongest on {competitor.strongestPlatform}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-sm font-medium text-neutral-900">{competitor.postsPerWeek} posts/week</div>
                <div className="text-xs text-neutral-500">Top: {competitor.topContent}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-neutral-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-neutral-600">Followers</span>
                  <div className={`flex items-center space-x-1 ${getChangeColor(competitor.followersChange)}`}>
                    {getChangeIcon(competitor.followersChange)}
                    <span className="text-xs font-medium">
                      {competitor.followersChange > 0 ? '+' : ''}{competitor.followersChange}%
                    </span>
                  </div>
                </div>
                <div className="text-lg font-semibold text-neutral-900">
                  {formatNumber(competitor.followers)}
                </div>
              </div>

              <div className="bg-neutral-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-neutral-600">Engagement Rate</span>
                  <div className={`flex items-center space-x-1 ${getChangeColor(competitor.engagementChange)}`}>
                    {getChangeIcon(competitor.engagementChange)}
                    <span className="text-xs font-medium">
                      {competitor.engagementChange > 0 ? '+' : ''}{competitor.engagementChange}%
                    </span>
                  </div>
                </div>
                <div className="text-lg font-semibold text-neutral-900">
                  {competitor.engagement}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-neutral-100">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-sm text-neutral-600 mb-1">Your Position</div>
            <div className="text-xl font-bold text-sage">#2</div>
            <div className="text-xs text-neutral-500">by engagement</div>
          </div>
          <div>
            <div className="text-sm text-neutral-600 mb-1">Growth Gap</div>
            <div className="text-xl font-bold text-warm-amber">-8.3%</div>
            <div className="text-xs text-neutral-500">vs top performer</div>
          </div>
          <div>
            <div className="text-sm text-neutral-600 mb-1">Opportunity</div>
            <div className="text-xl font-bold text-warm-blue">+22%</div>
            <div className="text-xs text-neutral-500">potential growth</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitorBenchmarking;
