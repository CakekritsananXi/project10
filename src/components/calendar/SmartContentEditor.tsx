
import React, { useState } from 'react';
import { Wand2, Image, Hash, AtSign, BarChart3, Save, Eye } from 'lucide-react';

interface ContentEditorProps {
  content?: string;
  platform?: string;
  onSave?: (content: string) => void;
  onClose?: () => void;
}

const SmartContentEditor = ({ content = '', platform = 'linkedin', onSave, onClose }: ContentEditorProps) => {
  const [editorContent, setEditorContent] = useState(content);
  const [aiSuggestions, setAiSuggestions] = useState([
    'Add relevant emojis to increase engagement',
    'Include a call-to-action at the end',
    'Consider adding 2-3 hashtags for better reach'
  ]);
  const [showAI, setShowAI] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateWithAI = async (prompt: string) => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      const generatedContent = `🚀 Exciting news! We're revolutionizing the way teams collaborate on content strategy.

${prompt}

Our new AI-powered insights help you:
✅ Predict content performance
✅ Optimize posting times
✅ Generate engaging captions
✅ Track competitor trends

What's your biggest content challenge? Let me know in the comments! 👇

#ContentStrategy #AI #SocialMedia #MarketingTech`;
      
      setEditorContent(generatedContent);
      setIsGenerating(false);
    }, 2000);
  };

  const aiPrompts = [
    'Write about AI in content marketing',
    'Share a productivity tip',
    'Announce a product update',
    'Ask an engagement question'
  ];

  const platformLimits = {
    twitter: 280,
    linkedin: 3000,
    instagram: 2200,
    facebook: 63206
  };

  const characterCount = editorContent.length;
  const characterLimit = platformLimits[platform as keyof typeof platformLimits] || 3000;
  const isOverLimit = characterCount > characterLimit;

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-neutral-200 max-w-4xl w-full">
      {/* Header */}
      <div className="border-b border-neutral-100 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-neutral-900">Smart Content Editor</h2>
            <p className="text-sm text-neutral-600 mt-1">
              Creating for {platform.charAt(0).toUpperCase() + platform.slice(1)}
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowAI(!showAI)}
              className={`px-4 py-2 rounded-xl font-medium transition-colors duration-200 flex items-center space-x-2 ${
                showAI 
                  ? 'bg-sage text-white' 
                  : 'border border-neutral-200 text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              <Wand2 className="w-4 h-4" />
              <span>AI Assistant</span>
            </button>
            <button className="px-4 py-2 border border-neutral-200 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors duration-200 flex items-center space-x-2">
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Main Editor */}
        <div className="flex-1 p-6">
          <textarea
            value={editorContent}
            onChange={(e) => setEditorContent(e.target.value)}
            placeholder="What's on your mind? Share your thoughts..."
            className="w-full h-64 p-4 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200 resize-none"
          />
          
          {/* Character Count */}
          <div className="flex items-center justify-between mt-3">
            <div className={`text-sm ${isOverLimit ? 'text-red-600' : 'text-neutral-500'}`}>
              {characterCount} / {characterLimit} characters
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-neutral-100 rounded-lg transition-colors duration-200">
                <Image className="w-4 h-4 text-neutral-500" />
              </button>
              <button className="p-2 hover:bg-neutral-100 rounded-lg transition-colors duration-200">
                <Hash className="w-4 h-4 text-neutral-500" />
              </button>
              <button className="p-2 hover:bg-neutral-100 rounded-lg transition-colors duration-200">
                <AtSign className="w-4 h-4 text-neutral-500" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 mt-6 pt-4 border-t border-neutral-100">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-neutral-200 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              onClick={() => onSave?.(editorContent)}
              disabled={isOverLimit}
              className={`px-6 py-2 rounded-xl font-medium transition-colors duration-200 flex items-center space-x-2 ${
                isOverLimit
                  ? 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
                  : 'bg-sage text-white hover:bg-sage/90'
              }`}
            >
              <Save className="w-4 h-4" />
              <span>Save & Schedule</span>
            </button>
          </div>
        </div>

        {/* AI Assistant Sidebar */}
        {showAI && (
          <div className="w-80 border-l border-neutral-100 p-6">
            <h3 className="font-semibold text-neutral-900 mb-4">AI Assistant</h3>
            
            {/* Quick Prompts */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-neutral-700 mb-3">Quick Generate</h4>
              <div className="space-y-2">
                {aiPrompts.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => generateWithAI(prompt)}
                    disabled={isGenerating}
                    className="w-full text-left p-3 text-sm border border-neutral-200 rounded-lg hover:border-sage hover:bg-sage/5 transition-all duration-200 disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Suggestions */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-neutral-700 mb-3">Suggestions</h4>
              <div className="space-y-2">
                {aiSuggestions.map((suggestion, index) => (
                  <div key={index} className="p-3 bg-neutral-50 rounded-lg">
                    <p className="text-xs text-neutral-600">{suggestion}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Prediction */}
            <div className="bg-gradient-to-r from-sage/10 to-warm-blue/10 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <BarChart3 className="w-4 h-4 text-sage" />
                <h4 className="text-sm font-medium text-neutral-900">Predicted Performance</h4>
              </div>
              <div className="text-2xl font-bold text-neutral-900 mb-1">8.7/10</div>
              <p className="text-xs text-neutral-600">
                Expected to perform above average based on your content history
              </p>
            </div>

            {isGenerating && (
              <div className="mt-4 text-center">
                <div className="inline-flex items-center space-x-2 text-sm text-sage">
                  <div className="w-4 h-4 border-2 border-sage border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating content...</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartContentEditor;
