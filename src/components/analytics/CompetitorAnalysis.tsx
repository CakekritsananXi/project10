
import React, { useState } from 'react';
import { TrendingUp, Eye, Users, Heart, MessageCircle, Share, Target, AlertCircle } from 'lucide-react';

interface Competitor {
  id: string;
  name: string;
  handle: string;
  platform: string;
  avatar: string;
  followers: number;
  engagement: number;
  posts: number;
  growth: number;
  topContent: {
    title: string;
    engagement: number;
    type: string;
  };
}

interface CompetitorInsight {
  type: 'opportunity' | 'threat' | 'trend';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  action: string;
}

const CompetitorAnalysis = () => {
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [timeframe, setTimeframe] = useState('30d');

  const platforms = ['all', 'LinkedIn', 'Twitter', 'Instagram', 'Facebook'];
  const timeframes = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 3 months' }
  ];

  const competitors: Competitor[] = [
    {
      id: '1',
      name: 'TechCorp Solutions',
      handle: '@techcorp',
      platform: 'LinkedIn',
      avatar: '🏢',
      followers: 45200,
      engagement: 7.8,
      posts: 23,
      growth: 12.5,
      topContent: {
        title: 'AI in Customer Service: 2024 Trends',
        engagement: 1250,
        type: 'Article'
      }
    },
    {
      id: '2',
      name: 'InnovateNow',
      handle: '@innovatenow',
      platform: 'Twitter',
      avatar: '🚀',
      followers: 28900,
      engagement: 5.4,
      posts: 67,
      growth: -2.1,
      topContent: {
        title: 'Thread: Building remote teams',
        engagement: 890,
        type: 'Thread'
      }
    },
    {
      id: '3',
      name: 'Digital Pioneers',
      handle: '@digitalpioneers',
      platform: 'Instagram',
      avatar: '💎',
      followers: 38500,
      engagement: 9.2,
      posts: 15,
      growth: 18.7,
      topContent: {
        title: 'Behind-the-scenes office tour',
        engagement: 2100,
        type: 'Reel'
      }
    }
  ];

  const insights: CompetitorInsight[] = [
    {
      type: 'opportunity',
      title: 'Content Gap in Video Content',
      description: 'Competitors are posting 40% less video content than last quarter. Opportunity to increase video presence.',
      impact: 'high',
      action: 'Create more video content'
    },
    {
      type: 'trend',
      title: 'AI Topics Trending',
      description: 'AI-related posts from competitors are getting 60% more engagement than average.',
      impact: 'medium',
      action: 'Develop AI content strategy'
    },
    {
      type: 'threat',
      title: 'Competitor Increasing Frequency',
      description: 'Digital Pioneers increased posting frequency by 300% and gained 18.7% follower growth.',
      impact: 'medium',
      action: 'Review posting schedule'
    }
  ];

  const filteredCompetitors = selectedPlatform === 'all' 
    ? competitors 
    : competitors.filter(comp => comp.platform === selectedPlatform);

  const getGrowthColor = (growth: number) => {
    if (growth > 10) return 'text-emerald-600';
    if (growth > 0) return 'text-amber-600';
    return 'text-red-600';
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-amber-100 text-amber-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-neutral-100 text-neutral-700';
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return Target;
      case 'threat': return AlertCircle;
      case 'trend': return TrendingUp;
      default: return Eye;
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
            <Eye className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Competitor Analysis</h2>
            <p className="text-sm text-neutral-600">Track competitor performance and identify opportunities</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
          >
            {timeframes.map((tf) => (
              <option key={tf.value} value={tf.value}>
                {tf.label}
              </option>
            ))}
          </select>
          
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
          >
            {platforms.map((platform) => (
              <option key={platform} value={platform}>
                {platform === 'all' ? 'All Platforms' : platform}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mb-6">
        <h3 className="font-medium text-neutral-900 mb-3">Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights.map((insight, index) => {
            const IconComponent = getInsightIcon(insight.type);
            return (
              <div
                key={index}
                className="p-4 border border-neutral-200 rounded-xl hover:border-neutral-300 transition-all duration-200"
              >
                <div className="flex items-start space-x-3 mb-3">
                  <IconComponent className="w-5 h-5 text-orange-500 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-neutral-900 text-sm">{insight.title}</h4>
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getImpactColor(insight.impact)}`}>
                        {insight.impact}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 mb-2">{insight.description}</p>
                    <button className="text-xs text-orange-600 hover:text-orange-700 font-medium">
                      {insight.action} →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Competitor Performance */}
      <div>
        <h3 className="font-medium text-neutral-900 mb-4">Competitor Performance</h3>
        <div className="space-y-4">
          {filteredCompetitors.map((competitor) => (
            <div
              key={competitor.id}
              className="p-4 border border-neutral-200 rounded-xl hover:border-neutral-300 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center text-2xl">
                    {competitor.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">{competitor.name}</h4>
                    <div className="flex items-center space-x-2 text-sm text-neutral-600">
                      <span>{competitor.handle}</span>
                      <span>•</span>
                      <span>{competitor.platform}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-neutral-900">
                      {formatNumber(competitor.followers)}
                    </div>
                    <div className="text-xs text-neutral-500">Followers</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-lg font-bold text-neutral-900">
                      {competitor.engagement}%
                    </div>
                    <div className="text-xs text-neutral-500">Engagement</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-lg font-bold text-neutral-900">
                      {competitor.posts}
                    </div>
                    <div className="text-xs text-neutral-500">Posts</div>
                  </div>
                  
                  <div className="text-center">
                    <div className={`text-lg font-bold ${getGrowthColor(competitor.growth)}`}>
                      {competitor.growth > 0 ? '+' : ''}{competitor.growth}%
                    </div>
                    <div className="text-xs text-neutral-500">Growth</div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-neutral-100 pt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-medium text-neutral-900 text-sm mb-1">Top Content</h5>
                    <p className="text-sm text-neutral-600">{competitor.topContent.title}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-sm font-semibold text-neutral-700">
                        {formatNumber(competitor.topContent.engagement)}
                      </div>
                      <div className="text-xs text-neutral-500">Engagements</div>
                    </div>
                    <span className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-lg">
                      {competitor.topContent.type}
                    </span>
                    <button className="bg-sage text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-sage/90 transition-colors duration-200">
                      Analyze
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitorAnalysis;
