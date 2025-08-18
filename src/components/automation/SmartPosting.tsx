
import React, { useState } from 'react';
import { Brain, Clock, TrendingUp, Users, Calendar, Zap } from 'lucide-react';

const SmartPosting = () => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['linkedin', 'twitter']);
  const [postingMode, setPostingMode] = useState<'immediate' | 'optimal' | 'scheduled'>('optimal');

  const platforms = [
    { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: 'blue' },
    { id: 'twitter', name: 'Twitter', icon: '🐦', color: 'sky' },
    { id: 'instagram', name: 'Instagram', icon: '📸', color: 'pink' },
    { id: 'facebook', name: 'Facebook', icon: '📘', color: 'blue' },
    { id: 'tiktok', name: 'TikTok', icon: '🎵', color: 'red' }
  ];

  const optimalTimes = [
    { platform: 'LinkedIn', time: '9:00 AM', engagement: '+85%', audience: '2.3K' },
    { platform: 'Twitter', time: '2:30 PM', engagement: '+72%', audience: '1.8K' },
    { platform: 'Instagram', time: '7:00 PM', engagement: '+94%', audience: '3.1K' }
  ];

  const aiSuggestions = [
    {
      type: 'hashtags',
      title: 'Trending Hashtags',
      suggestions: ['#AI', '#ContentMarketing', '#TechTrends', '#Innovation'],
      impact: '+23% reach'
    },
    {
      type: 'timing',
      title: 'Optimal Posting Time',
      suggestions: ['Post in 2 hours for maximum engagement'],
      impact: '+45% engagement'
    },
    {
      type: 'content',
      title: 'Content Enhancement',
      suggestions: ['Add a question to boost comments', 'Include industry statistics'],
      impact: '+18% interaction'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <Brain className="w-8 h-8" />
          <div>
            <h2 className="text-2xl font-bold">Smart Posting Engine</h2>
            <p className="opacity-90">AI-powered content optimization and scheduling</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">Engagement Boost</span>
            </div>
            <div className="text-2xl font-bold">+47%</div>
            <div className="text-xs opacity-75">vs manual posting</div>
          </div>
          
          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Time Saved</span>
            </div>
            <div className="text-2xl font-bold">15h</div>
            <div className="text-xs opacity-75">per week</div>
          </div>
          
          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-1">
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">Reach Increase</span>
            </div>
            <div className="text-2xl font-bold">+62%</div>
            <div className="text-xs opacity-75">average growth</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Selection */}
        <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Select Platforms</h3>
          <div className="space-y-3">
            {platforms.map((platform) => (
              <label
                key={platform.id}
                className="flex items-center space-x-3 p-3 border border-neutral-200 rounded-lg hover:border-neutral-300 transition-colors cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedPlatforms.includes(platform.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedPlatforms([...selectedPlatforms, platform.id]);
                    } else {
                      setSelectedPlatforms(selectedPlatforms.filter(p => p !== platform.id));
                    }
                  }}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-xl">{platform.icon}</span>
                <span className="font-medium text-neutral-900">{platform.name}</span>
                <div className="ml-auto">
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-lg">
                    Connected
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Posting Mode */}
        <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Posting Mode</h3>
          <div className="space-y-3">
            <label className="flex items-start space-x-3 p-3 border border-neutral-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer">
              <input
                type="radio"
                name="postingMode"
                value="immediate"
                checked={postingMode === 'immediate'}
                onChange={(e) => setPostingMode(e.target.value as any)}
                className="w-4 h-4 text-blue-600 mt-1"
              />
              <div>
                <div className="font-medium text-neutral-900">Post Immediately</div>
                <div className="text-sm text-neutral-600">Publish content right away across selected platforms</div>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-3 border border-neutral-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer">
              <input
                type="radio"
                name="postingMode"
                value="optimal"
                checked={postingMode === 'optimal'}
                onChange={(e) => setPostingMode(e.target.value as any)}
                className="w-4 h-4 text-blue-600 mt-1"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-neutral-900">Smart Scheduling</span>
                  <Zap className="w-4 h-4 text-orange-500" />
                </div>
                <div className="text-sm text-neutral-600">AI determines the best time for maximum engagement</div>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-3 border border-neutral-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer">
              <input
                type="radio"
                name="postingMode"
                value="scheduled"
                checked={postingMode === 'scheduled'}
                onChange={(e) => setPostingMode(e.target.value as any)}
                className="w-4 h-4 text-blue-600 mt-1"
              />
              <div>
                <div className="font-medium text-neutral-900">Custom Schedule</div>
                <div className="text-sm text-neutral-600">Set specific dates and times for each platform</div>
              </div>
            </label>
          </div>
        </div>

        {/* Optimal Times */}
        <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Optimal Posting Times</h3>
          <div className="space-y-3">
            {optimalTimes.map((time, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-neutral-500" />
                  <div>
                    <div className="font-medium text-neutral-900">{time.platform}</div>
                    <div className="text-sm text-neutral-600">{time.time}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-green-600">{time.engagement}</div>
                  <div className="text-xs text-neutral-500">{time.audience} audience</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">AI Suggestions</h3>
          <div className="space-y-4">
            {aiSuggestions.map((suggestion, index) => (
              <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-neutral-900">{suggestion.title}</h4>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-lg">
                    {suggestion.impact}
                  </span>
                </div>
                <div className="space-y-1">
                  {suggestion.suggestions.map((item, idx) => (
                    <div key={idx} className="text-sm text-neutral-700 flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between bg-white rounded-xl p-6 shadow-soft border border-neutral-100">
        <div className="text-sm text-neutral-600">
          Ready to post to {selectedPlatforms.length} platform{selectedPlatforms.length !== 1 ? 's' : ''}
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 text-neutral-600 hover:text-neutral-800 transition-colors">
            Save as Draft
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl transition-colors">
            {postingMode === 'immediate' ? 'Post Now' : 'Schedule Post'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SmartPosting;
