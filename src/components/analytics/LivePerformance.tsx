
import React, { useState, useEffect } from 'react';
import { TrendingUp, Eye, Heart, MessageCircle, Share, Zap } from 'lucide-react';

interface LiveMetric {
  platform: string;
  icon: string;
  views: number;
  viewsChange: number;
  engagement: number;
  engagementChange: number;
  lastUpdate: string;
}

const LivePerformance = () => {
  const [isLive, setIsLive] = useState(true);
  const [metrics, setMetrics] = useState<LiveMetric[]>([
    {
      platform: 'LinkedIn',
      icon: '💼',
      views: 12847,
      viewsChange: 15.2,
      engagement: 847,
      engagementChange: 8.5,
      lastUpdate: 'Just now'
    },
    {
      platform: 'Twitter',
      icon: '🐦',
      views: 8932,
      viewsChange: -3.1,
      engagement: 567,
      engagementChange: 12.3,
      lastUpdate: '2 min ago'
    },
    {
      platform: 'Instagram',
      icon: '📸',
      views: 15634,
      viewsChange: 22.7,
      engagement: 1234,
      engagementChange: 18.9,
      lastUpdate: '1 min ago'
    }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setMetrics(prev => 
        prev.map(metric => ({
          ...metric,
          views: metric.views + Math.floor(Math.random() * 10),
          engagement: metric.engagement + Math.floor(Math.random() * 3),
          lastUpdate: 'Just now'
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isLive]);

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  const getChangeColor = (change: number) => {
    return change >= 0 ? 'text-emerald-600' : 'text-red-600';
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <h2 className="text-lg font-semibold text-neutral-900">Live Performance</h2>
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
            isLive ? 'bg-emerald-100 text-emerald-700' : 'bg-neutral-100 text-neutral-600'
          }`}>
            <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-400'}`} />
            <span>{isLive ? 'LIVE' : 'PAUSED'}</span>
          </div>
        </div>
        
        <button
          onClick={() => setIsLive(!isLive)}
          className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 ${
            isLive 
              ? 'bg-red-100 text-red-700 hover:bg-red-200' 
              : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
          }`}
        >
          {isLive ? 'Pause' : 'Resume'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {metrics.map((metric, index) => (
          <div key={index} className="border border-neutral-200 rounded-xl p-4 hover:border-neutral-300 transition-all duration-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-xl">{metric.icon}</span>
                <span className="font-medium text-neutral-900 text-sm">{metric.platform}</span>
              </div>
              <span className="text-xs text-neutral-500">{metric.lastUpdate}</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Eye className="w-3 h-3 text-neutral-500" />
                  <span className="text-xs text-neutral-600">Views</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-neutral-900">{formatNumber(metric.views)}</div>
                  <div className={`text-xs ${getChangeColor(metric.viewsChange)}`}>
                    {metric.viewsChange >= 0 ? '+' : ''}{metric.viewsChange.toFixed(1)}%
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Heart className="w-3 h-3 text-neutral-500" />
                  <span className="text-xs text-neutral-600">Engagement</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-neutral-900">{formatNumber(metric.engagement)}</div>
                  <div className={`text-xs ${getChangeColor(metric.engagementChange)}`}>
                    {metric.engagementChange >= 0 ? '+' : ''}{metric.engagementChange.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="border-t border-neutral-100 pt-4">
        <h3 className="font-medium text-neutral-900 mb-3 text-sm">Quick Actions</h3>
        <div className="flex flex-wrap gap-2">
          <button className="px-3 py-1 bg-sage/10 text-sage rounded-lg text-xs font-medium hover:bg-sage/20 transition-colors duration-200">
            Boost Top Post
          </button>
          <button className="px-3 py-1 bg-warm-blue/10 text-warm-blue rounded-lg text-xs font-medium hover:bg-warm-blue/20 transition-colors duration-200">
            Schedule Follow-up
          </button>
          <button className="px-3 py-1 bg-dusty-purple/10 text-dusty-purple rounded-lg text-xs font-medium hover:bg-dusty-purple/20 transition-colors duration-200">
            Engage with Audience
          </button>
        </div>
      </div>
    </div>
  );
};

export default LivePerformance;
