
import React, { useState } from 'react';
import { Play, Plus, Settings, Trash2, Clock, Target, Zap } from 'lucide-react';

interface WorkflowStep {
  id: string;
  type: 'trigger' | 'condition' | 'action';
  name: string;
  config: any;
}

interface Workflow {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'draft';
  steps: WorkflowStep[];
  lastRun?: string;
  totalRuns: number;
  successRate: number;
}

const WorkflowBuilder = () => {
  const [workflows, setWorkflows] = useState<Workflow[]>([
    {
      id: '1',
      name: 'Auto-Post Blog Content',
      description: 'Automatically share new blog posts across all social platforms',
      status: 'active',
      steps: [],
      lastRun: '2 hours ago',
      totalRuns: 45,
      successRate: 98.5
    },
    {
      id: '2',
      name: 'Engagement Response Bot',
      description: 'Auto-respond to comments with personalized messages',
      status: 'active',
      steps: [],
      lastRun: '15 minutes ago',
      totalRuns: 234,
      successRate: 94.2
    },
    {
      id: '3',
      name: 'Competitor Monitoring',
      description: 'Track competitor posts and suggest similar content',
      status: 'draft',
      steps: [],
      totalRuns: 0,
      successRate: 0
    }
  ]);

  const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>(null);

  const workflowTemplates = [
    {
      name: 'Cross-Platform Publisher',
      description: 'Publish content to multiple platforms simultaneously',
      icon: '🔄',
      category: 'Publishing'
    },
    {
      name: 'Hashtag Optimizer',
      description: 'Automatically suggest and add trending hashtags',
      icon: '#️⃣',
      category: 'Optimization'
    },
    {
      name: 'Engagement Booster',
      description: 'Auto-like and comment on relevant posts',
      icon: '❤️',
      category: 'Engagement'
    },
    {
      name: 'Content Recycler',
      description: 'Repost high-performing content after optimal intervals',
      icon: '♻️',
      category: 'Content'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900">Workflow Automation</h2>
          <p className="text-neutral-600">Automate your social media tasks and boost efficiency</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Create Workflow</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-soft border border-neutral-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Zap className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900">12</div>
              <div className="text-sm text-neutral-600">Active Workflows</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-soft border border-neutral-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Play className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900">1,234</div>
              <div className="text-sm text-neutral-600">Total Executions</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-soft border border-neutral-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <Target className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900">96.3%</div>
              <div className="text-sm text-neutral-600">Success Rate</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-soft border border-neutral-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900">45h</div>
              <div className="text-sm text-neutral-600">Time Saved</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Workflow Templates */}
        <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Quick Start Templates</h3>
          <div className="space-y-3">
            {workflowTemplates.map((template, index) => (
              <div
                key={index}
                className="p-4 border border-neutral-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/30 transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">{template.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-neutral-900">{template.name}</h4>
                      <span className="text-xs px-2 py-1 bg-neutral-100 text-neutral-600 rounded-lg">
                        {template.category}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600 mt-1">{template.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Workflows */}
        <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Your Workflows</h3>
          <div className="space-y-3">
            {workflows.map((workflow) => (
              <div
                key={workflow.id}
                className="p-4 border border-neutral-200 rounded-xl hover:border-neutral-300 transition-all duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-neutral-900">{workflow.name}</h4>
                      <span className={`text-xs px-2 py-1 rounded-lg ${getStatusColor(workflow.status)}`}>
                        {workflow.status}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600 mb-2">{workflow.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-neutral-500">
                      <span>Runs: {workflow.totalRuns}</span>
                      <span>Success: {workflow.successRate}%</span>
                      {workflow.lastRun && <span>Last: {workflow.lastRun}</span>}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-neutral-400 hover:text-neutral-600 transition-colors">
                      <Settings className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-neutral-400 hover:text-red-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowBuilder;
