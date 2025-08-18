
import React, { useState, useEffect } from 'react';
import { Brain, Sparkles, TrendingUp, Target, Lightbulb, Clock, Users } from 'lucide-react';

interface ContentSuggestion {
  id: string;
  title: string;
  description: string;
  pillar: string;
  estimatedEngagement: number;
  trendingScore: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeToCreate: string;
  keywords: string[];
  reasoning: string;
}

const AIContentAssistant = () => {
  const [suggestions, setSuggestions] = useState<ContentSuggestion[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedPillar, setSelectedPillar] = useState('all');

  const pillars = ['all', 'Thought Leadership', 'Product Education', 'Industry Insights', 'Community Building'];

  // Simulate AI-generated content suggestions
  const generateSuggestions = async () => {
    setIsGenerating(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockSuggestions: ContentSuggestion[] = [
      {
        id: '1',
        title: 'The Rise of AI Agents in Customer Service',
        description: 'Explore how AI agents are transforming customer support, reducing response times by 60%, and improving satisfaction scores.',
        pillar: 'Industry Insights',
        estimatedEngagement: 8.5,
        trendingScore: 94,
        difficulty: 'Medium',
        timeToCreate: '3-4 hours',
        keywords: ['AI agents', 'customer service', 'automation', 'support'],
        reasoning: 'AI customer service is trending +127% this month. Your audience shows high engagement with AI topics.'
      },
      {
        id: '2',
        title: 'Building Remote Team Culture: 10 Proven Strategies',
        description: 'A comprehensive guide to fostering strong team culture in distributed teams, with actionable frameworks and real examples.',
        pillar: 'Thought Leadership',
        estimatedEngagement: 7.2,
        trendingScore: 78,
        difficulty: 'Easy',
        timeToCreate: '2-3 hours',
        keywords: ['remote work', 'team culture', 'leadership', 'management'],
        reasoning: 'Remote work content consistently performs well for your audience. Easy to create with existing expertise.'
      },
      {
        id: '3',
        title: 'Product Deep Dive: Advanced Analytics Dashboard',
        description: 'Showcase new dashboard features with interactive demos, use cases, and customer success metrics.',
        pillar: 'Product Education',
        estimatedEngagement: 6.8,
        trendingScore: 65,
        difficulty: 'Hard',
        timeToCreate: '5-6 hours',
        keywords: ['product update', 'analytics', 'dashboard', 'features'],
        reasoning: 'Product education content drives 23% more qualified leads. Requires collaboration with product team.'
      },
      {
        id: '4',
        title: 'Community Spotlight: Creator Success Stories',
        description: 'Feature community members who achieved significant growth using your platform, with before/after metrics.',
        pillar: 'Community Building',
        estimatedEngagement: 9.1,
        trendingScore: 87,
        difficulty: 'Medium',
        timeToCreate: '4-5 hours',
        keywords: ['community', 'success stories', 'case studies', 'growth'],
        reasoning: 'User-generated content drives highest engagement. Community stories increase retention by 34%.'
      }
    ];
    
    setSuggestions(mockSuggestions);
    setIsGenerating(false);
  };

  useEffect(() => {
    generateSuggestions();
  }, []);

  const filteredSuggestions = selectedPillar === 'all' 
    ? suggestions 
    : suggestions.filter(s => s.pillar === selectedPillar);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-emerald-100 text-emerald-700';
      case 'Medium': return 'bg-amber-100 text-amber-700';
      case 'Hard': return 'bg-red-100 text-red-700';
      default: return 'bg-neutral-100 text-neutral-700';
    }
  };

  const getEngagementColor = (score: number) => {
    if (score >= 8) return 'text-emerald-600';
    if (score >= 6) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">AI Content Assistant</h2>
            <p className="text-sm text-neutral-600">Smart suggestions based on trends and performance</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={selectedPillar}
            onChange={(e) => setSelectedPillar(e.target.value)}
            className="px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
          >
            {pillars.map((pillar) => (
              <option key={pillar} value={pillar}>
                {pillar === 'all' ? 'All Pillars' : pillar}
              </option>
            ))}
          </select>
          
          <button
            onClick={generateSuggestions}
            disabled={isGenerating}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity duration-200 flex items-center space-x-2 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isGenerating ? 'Generating...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {isGenerating ? (
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-purple-500 border-t-transparent"></div>
            <span className="text-neutral-600">AI is analyzing trends and generating suggestions...</span>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSuggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="p-5 border border-neutral-200 rounded-xl hover:border-neutral-300 transition-all duration-200 hover:shadow-soft group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-neutral-900 mb-2 group-hover:text-purple-600 transition-colors duration-200">
                    {suggestion.title}
                  </h3>
                  <p className="text-neutral-600 text-sm mb-3">
                    {suggestion.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Target className="w-4 h-4 text-purple-500" />
                  <div>
                    <p className="text-xs text-neutral-500">Est. Engagement</p>
                    <p className={`font-semibold ${getEngagementColor(suggestion.estimatedEngagement)}`}>
                      {suggestion.estimatedEngagement}/10
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <div>
                    <p className="text-xs text-neutral-500">Trending Score</p>
                    <p className="font-semibold text-emerald-600">{suggestion.trendingScore}%</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <div>
                    <p className="text-xs text-neutral-500">Time to Create</p>
                    <p className="font-semibold text-neutral-700">{suggestion.timeToCreate}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getDifficultyColor(suggestion.difficulty)}`}>
                    {suggestion.difficulty}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span className="text-sm font-medium text-neutral-700">AI Reasoning</span>
                </div>
                <p className="text-sm text-neutral-600 bg-amber-50 p-3 rounded-lg">
                  {suggestion.reasoning}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-neutral-500">Keywords:</span>
                  <div className="flex flex-wrap gap-1">
                    {suggestion.keywords.slice(0, 3).map((keyword, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-lg"
                      >
                        {keyword}
                      </span>
                    ))}
                    {suggestion.keywords.length > 3 && (
                      <span className="text-xs text-neutral-500">+{suggestion.keywords.length - 3} more</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-purple-600 font-medium">{suggestion.pillar}</span>
                  <button className="bg-sage text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-sage/90 transition-colors duration-200">
                    Use Idea
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AIContentAssistant;
