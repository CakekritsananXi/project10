
import React, { useState } from 'react';
import { Search, TrendingUp, AlertCircle, CheckCircle, Plus } from 'lucide-react';

interface ContentGap {
  topic: string;
  opportunity: 'high' | 'medium' | 'low';
  searchVolume: number;
  competitorCoverage: number;
  yourCoverage: number;
  suggestedFormats: string[];
  keyPhrases: string[];
}

const ContentGaps = () => {
  const [selectedPillar, setSelectedPillar] = useState('all');

  const contentGaps: ContentGap[] = [
    {
      topic: 'AI Implementation Strategies',
      opportunity: 'high',
      searchVolume: 12500,
      competitorCoverage: 85,
      yourCoverage: 15,
      suggestedFormats: ['Blog post', 'Video series', 'Infographic'],
      keyPhrases: ['AI strategy', 'implementation guide', 'business AI']
    },
    {
      topic: 'Remote Team Management',
      opportunity: 'medium',
      searchVolume: 8300,
      competitorCoverage: 70,
      yourCoverage: 45,
      suggestedFormats: ['Case study', 'Webinar', 'Checklist'],
      keyPhrases: ['remote management', 'team productivity', 'virtual leadership']
    },
    {
      topic: 'Cybersecurity Best Practices',
      opportunity: 'high',
      searchVolume: 15200,
      competitorCoverage: 90,
      yourCoverage: 10,
      suggestedFormats: ['Guide series', 'Video tutorials', 'Tool comparison'],
      keyPhrases: ['cybersecurity tips', 'data protection', 'security protocols']
    },
    {
      topic: 'Sustainable Business Practices',
      opportunity: 'medium',
      searchVolume: 6800,
      competitorCoverage: 60,
      yourCoverage: 30,
      suggestedFormats: ['Interview series', 'Report', 'Social posts'],
      keyPhrases: ['sustainability', 'green business', 'eco-friendly practices']
    }
  ];

  const getOpportunityColor = (opportunity: string) => {
    switch (opportunity) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-amber-100 text-amber-700';
      default: return 'bg-green-100 text-green-700';
    }
  };

  const getOpportunityIcon = (opportunity: string) => {
    switch (opportunity) {
      case 'high': return <AlertCircle className="w-4 h-4" />;
      case 'medium': return <TrendingUp className="w-4 h-4" />;
      default: return <CheckCircle className="w-4 h-4" />;
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">Content Gap Analysis</h2>
          <p className="text-sm text-neutral-600 mt-1">Identify untapped content opportunities</p>
        </div>
        
        <button className="bg-sage text-white px-4 py-2 rounded-lg font-medium hover:bg-sage/90 transition-colors duration-200 flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Create Content</span>
        </button>
      </div>

      <div className="space-y-4">
        {contentGaps.map((gap, index) => (
          <div key={index} className="border border-neutral-200 rounded-xl p-5 hover:border-neutral-300 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-medium text-neutral-900">{gap.topic}</h3>
                  <span className={`px-2 py-1 rounded-lg text-xs font-medium flex items-center space-x-1 ${getOpportunityColor(gap.opportunity)}`}>
                    {getOpportunityIcon(gap.opportunity)}
                    <span>{gap.opportunity} opportunity</span>
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-neutral-600 mb-3">
                  <div className="flex items-center space-x-1">
                    <Search className="w-4 h-4" />
                    <span>{formatNumber(gap.searchVolume)} searches/month</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <div className="text-xs text-neutral-600 mb-1">Competitor Coverage</div>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-neutral-100 rounded-full h-2">
                        <div 
                          className="h-2 bg-red-500 rounded-full transition-all duration-500"
                          style={{ width: `${gap.competitorCoverage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-neutral-900">{gap.competitorCoverage}%</span>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-neutral-600 mb-1">Your Coverage</div>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-neutral-100 rounded-full h-2">
                        <div 
                          className="h-2 bg-sage rounded-full transition-all duration-500"
                          style={{ width: `${gap.yourCoverage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-neutral-900">{gap.yourCoverage}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="text-xs font-medium text-neutral-700 mb-2">Suggested Formats</div>
                <div className="flex flex-wrap gap-2">
                  {gap.suggestedFormats.map((format, idx) => (
                    <span key={idx} className="px-2 py-1 bg-sage/10 text-sage rounded-lg text-xs font-medium">
                      {format}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <div className="text-xs font-medium text-neutral-700 mb-2">Key Phrases</div>
                <div className="flex flex-wrap gap-2">
                  {gap.keyPhrases.map((phrase, idx) => (
                    <span key={idx} className="px-2 py-1 bg-neutral-100 text-neutral-700 rounded-lg text-xs">
                      {phrase}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-neutral-100">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-red-600 mb-1">4</div>
            <div className="text-sm text-neutral-600">High Priority Gaps</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-warm-amber mb-1">67%</div>
            <div className="text-sm text-neutral-600">Avg Gap Coverage</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-sage mb-1">42k</div>
            <div className="text-sm text-neutral-600">Total Opportunity</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentGaps;
