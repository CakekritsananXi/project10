
import React, { useState } from 'react';
import { TrendingUp, Target, Clock, Users, Zap, BarChart3 } from 'lucide-react';

interface PredictionResult {
  overallScore: number;
  breakdown: {
    timing: number;
    keywords: number;
    length: number;
    sentiment: number;
    trending: number;
  };
  recommendations: string[];
  estimatedReach: number;
  estimatedEngagement: number;
  confidenceLevel: number;
}

const ContentPredictor = () => {
  const [content, setContent] = useState('');
  const [platform, setPlatform] = useState('LinkedIn');
  const [scheduledTime, setScheduledTime] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);

  const platforms = ['LinkedIn', 'Twitter', 'Instagram', 'Facebook'];

  const analyzePrediction = async () => {
    if (!content.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Mock prediction results
    const mockPrediction: PredictionResult = {
      overallScore: 7.8,
      breakdown: {
        timing: 8.2,
        keywords: 7.5,
        length: 8.9,
        sentiment: 7.1,
        trending: 6.8
      },
      recommendations: [
        'Add 2-3 relevant hashtags to increase discoverability',
        'Consider posting at 2 PM EST for better reach',
        'Include a call-to-action to boost engagement',
        'Add more industry-specific keywords'
      ],
      estimatedReach: 3400,
      estimatedEngagement: 245,
      confidenceLevel: 89
    };
    
    setPrediction(mockPrediction);
    setIsAnalyzing(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-emerald-600';
    if (score >= 6) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreBackground = (score: number) => {
    if (score >= 8) return 'bg-emerald-100';
    if (score >= 6) return 'bg-amber-100';
    return 'bg-red-100';
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">Content Performance Predictor</h2>
          <p className="text-sm text-neutral-600">Predict engagement before you publish</p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
            >
              {platforms.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Scheduled Time (Optional)
            </label>
            <input
              type="datetime-local"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Content to Analyze
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your content here for AI analysis..."
            rows={4}
            className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200 resize-none"
          />
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-neutral-500">
              {content.length} characters
            </span>
            <button
              onClick={analyzePrediction}
              disabled={isAnalyzing || !content.trim()}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity duration-200 flex items-center space-x-2 disabled:opacity-50"
            >
              <Zap className="w-4 h-4" />
              <span>{isAnalyzing ? 'Analyzing...' : 'Predict Performance'}</span>
            </button>
          </div>
        </div>
      </div>

      {isAnalyzing && (
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-emerald-500 border-t-transparent"></div>
            <span className="text-neutral-600">AI is analyzing your content performance...</span>
          </div>
        </div>
      )}

      {prediction && !isAnalyzing && (
        <div className="space-y-6">
          {/* Overall Score */}
          <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-emerald-800">Overall Performance Score</h3>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-emerald-600">{prediction.overallScore}/10</span>
                <span className="text-sm text-emerald-700">{prediction.confidenceLevel}% confidence</span>
              </div>
            </div>
            <p className="text-sm text-emerald-700">
              Your content is predicted to perform {prediction.overallScore >= 8 ? 'excellently' : prediction.overallScore >= 6 ? 'well' : 'moderately'}
            </p>
          </div>

          {/* Detailed Breakdown */}
          <div>
            <h3 className="font-medium text-neutral-900 mb-3">Performance Breakdown</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {Object.entries(prediction.breakdown).map(([metric, score]) => (
                <div key={metric} className="p-3 border border-neutral-200 rounded-lg text-center">
                  <div className={`text-lg font-bold mb-1 ${getScoreColor(score)}`}>
                    {score}/10
                  </div>
                  <div className="text-xs text-neutral-600 capitalize">{metric}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Estimated Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-800">Estimated Reach</span>
              </div>
              <p className="text-2xl font-bold text-blue-600">{formatNumber(prediction.estimatedReach)}</p>
              <p className="text-sm text-blue-700">people reached</p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
              <div className="flex items-center space-x-2 mb-2">
                <Target className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-purple-800">Estimated Engagement</span>
              </div>
              <p className="text-2xl font-bold text-purple-600">{prediction.estimatedEngagement}</p>
              <p className="text-sm text-purple-700">likes, comments, shares</p>
            </div>
            
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <span className="font-medium text-emerald-800">Engagement Rate</span>
              </div>
              <p className="text-2xl font-bold text-emerald-600">
                {((prediction.estimatedEngagement / prediction.estimatedReach) * 100).toFixed(1)}%
              </p>
              <p className="text-sm text-emerald-700">predicted rate</p>
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h3 className="font-medium text-neutral-900 mb-3">AI Recommendations</h3>
            <div className="space-y-2">
              {prediction.recommendations.map((rec, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-3 bg-amber-50 rounded-lg border border-amber-200"
                >
                  <div className="w-5 h-5 bg-amber-200 rounded-full flex items-center justify-center mt-0.5">
                    <span className="text-amber-700 text-xs font-bold">{index + 1}</span>
                  </div>
                  <p className="text-sm text-amber-800">{rec}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 pt-4 border-t border-neutral-200">
            <button className="bg-sage text-white px-4 py-2 rounded-lg font-medium hover:bg-sage/90 transition-colors duration-200">
              Apply Recommendations
            </button>
            <button className="border border-neutral-200 text-neutral-700 px-4 py-2 rounded-lg font-medium hover:bg-neutral-50 transition-colors duration-200">
              Schedule Post
            </button>
            <button className="border border-neutral-200 text-neutral-700 px-4 py-2 rounded-lg font-medium hover:bg-neutral-50 transition-colors duration-200">
              Save to Drafts
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentPredictor;
