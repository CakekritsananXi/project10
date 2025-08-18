
import React, { useState } from 'react';
import { Bot, Zap, Clock, Target } from 'lucide-react';
import WorkflowBuilder from '../components/automation/WorkflowBuilder';
import SmartPosting from '../components/automation/SmartPosting';

const Automation = () => {
  const [activeTab, setActiveTab] = useState<'workflows' | 'smart-posting' | 'rules'>('workflows');

  const tabs = [
    {
      id: 'workflows' as const,
      name: 'Workflows',
      icon: Bot,
      description: 'Build automated workflows'
    },
    {
      id: 'smart-posting' as const,
      name: 'Smart Posting',
      icon: Zap,
      description: 'AI-powered posting optimization'
    },
    {
      id: 'rules' as const,
      name: 'Auto Rules',
      icon: Target,
      description: 'Set up automated rules and triggers'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'workflows':
        return <WorkflowBuilder />;
      case 'smart-posting':
        return <SmartPosting />;
      case 'rules':
        return (
          <div className="bg-white rounded-xl p-8 shadow-soft border border-neutral-100 text-center">
            <Clock className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-neutral-900 mb-2">Auto Rules Coming Soon</h3>
            <p className="text-neutral-600">Advanced automation rules and triggers are in development.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Automation Hub</h1>
        <p className="text-lg opacity-90">Streamline your social media management with intelligent automation</p>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-soft border border-neutral-100">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`p-6 text-left transition-all duration-200 hover:bg-neutral-50 ${
                  activeTab === tab.id 
                    ? 'bg-blue-50 border-b-2 border-blue-600' 
                    : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    activeTab === tab.id 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-neutral-100 text-neutral-600'
                  }`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-semibold ${
                      activeTab === tab.id ? 'text-blue-600' : 'text-neutral-900'
                    }`}>
                      {tab.name}
                    </h3>
                    <p className="text-sm text-neutral-600">{tab.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {renderTabContent()}
      </div>
    </div>
  );
};

export default Automation;
