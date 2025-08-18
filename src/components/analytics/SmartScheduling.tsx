
import React, { useState } from 'react';
import { Clock, Calendar, TrendingUp, Users, Zap, Brain } from 'lucide-react';

interface TimeSlot {
  time: string;
  day: string;
  platform: string;
  engagementScore: number;
  audienceSize: number;
  confidence: number;
}

const SmartScheduling = () => {
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const platforms = ['all', 'LinkedIn', 'Twitter', 'Instagram', 'Facebook'];

  const optimalTimes: TimeSlot[] = [
    {
      time: '2:00 PM',
      day: 'Tuesday',
      platform: 'LinkedIn',
      engagementScore: 9.2,
      audienceSize: 85,
      confidence: 94
    },
    {
      time: '11:30 AM',
      day: 'Wednesday',
      platform: 'Twitter',
      engagementScore: 8.7,
      audienceSize: 78,
      confidence: 89
    },
    {
      time: '7:00 PM',
      day: 'Thursday',
      platform: 'Instagram',
      engagementScore: 8.9,
      audienceSize: 82,
      confidence: 91
    },
    {
      time: '10:00 AM',
      day: 'Friday',
      platform: 'Facebook',
      engagementScore: 7.8,
      audienceSize: 71,
      confidence: 87
    },
    {
      time: '1:00 PM',
      day: 'Monday',
      platform: 'LinkedIn',
      engagementScore: 8.5,
      audienceSize: 79,
      confidence: 88
    }
  ];

  const filteredTimes = selectedPlatform === 'all' 
    ? optimalTimes 
    : optimalTimes.filter(slot => slot.platform === selectedPlatform);

  const analyzeNewTimes = async () => {
    setIsAnalyzing(true);
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsAnalyzing(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 8.5) return 'text-emerald-600 bg-emerald-50';
    if (score >= 7.5) return 'text-amber-600 bg-amber-50';
    return 'text-red-600 bg-red-50';
  };

  const getPlatformIcon = (platform: string) => {
    const iconMap = {
      'LinkedIn': '💼',
      'Twitter': '🐦',
      'Instagram': '📸',
      'Facebook': '👥'
    };
    return iconMap[platform as keyof typeof iconMap] || '📱';
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Smart Scheduling</h2>
            <p className="text-sm text-neutral-600">AI-optimized posting times for maximum engagement</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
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
          
          <button
            onClick={analyzeNewTimes}
            disabled={isAnalyzing}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity duration-200 flex items-center space-x-2 disabled:opacity-50"
          >
            <Zap className="w-4 h-4" />
            <span>{isAnalyzing ? 'Analyzing...' : 'Re-analyze'}</span>
          </button>
        </div>
      </div>

      {isAnalyzing ? (
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-500 border-t-transparent"></div>
            <span className="text-neutral-600">Analyzing audience behavior patterns...</span>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <span className="font-medium text-emerald-800">Best Overall</span>
              </div>
              <p className="text-2xl font-bold text-emerald-600">Tue 2PM</p>
              <p className="text-sm text-emerald-700">LinkedIn • 9.2/10 engagement</p>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-800">Largest Audience</span>
              </div>
              <p className="text-2xl font-bold text-blue-600">85%</p>
              <p className="text-sm text-blue-700">of your audience online</p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
              <div className="flex items-center space-x-2 mb-2">
                <Brain className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-purple-800">AI Confidence</span>
              </div>
              <p className="text-2xl font-bold text-purple-600">94%</p>
              <p className="text-sm text-purple-700">prediction accuracy</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-medium text-neutral-900 mb-3">Recommended Time Slots</h3>
            {filteredTimes.map((slot, index) => (
              <div
                key={index}
                className="p-4 border border-neutral-200 rounded-xl hover:border-neutral-300 transition-all duration-200 hover:shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{getPlatformIcon(slot.platform)}</span>
                      <div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-neutral-500" />
                          <span className="font-semibold text-neutral-900">
                            {slot.day} at {slot.time}
                          </span>
                          <span className="text-sm text-neutral-500">• {slot.platform}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className={`px-3 py-1 rounded-lg font-semibold ${getScoreColor(slot.engagementScore)}`}>
                        {slot.engagementScore}/10
                      </div>
                      <p className="text-xs text-neutral-500 mt-1">Engagement</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="px-3 py-1 rounded-lg font-semibold text-blue-600 bg-blue-50">
                        {slot.audienceSize}%
                      </div>
                      <p className="text-xs text-neutral-500 mt-1">Audience</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="px-3 py-1 rounded-lg font-semibold text-purple-600 bg-purple-50">
                        {slot.confidence}%
                      </div>
                      <p className="text-xs text-neutral-500 mt-1">Confidence</p>
                    </div>
                    
                    <button className="bg-sage text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-sage/90 transition-colors duration-200">
                      Schedule
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartScheduling;
