
import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, MessageSquare, Eye, Edit } from 'lucide-react';

interface ApprovalItem {
  id: string;
  title: string;
  type: 'blog' | 'social' | 'email' | 'video';
  author: string;
  avatar: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected' | 'revision';
  reviewers: string[];
  comments: number;
  priority: 'low' | 'medium' | 'high';
}

const ApprovalWorkflow = () => {
  const [filter, setFilter] = useState('all');
  
  const approvalItems: ApprovalItem[] = [
    {
      id: '1',
      title: 'Q1 Product Launch Blog Post',
      type: 'blog',
      author: 'Sarah Chen',
      avatar: 'SC',
      submittedAt: '2 hours ago',
      status: 'pending',
      reviewers: ['Mike', 'Lisa'],
      comments: 3,
      priority: 'high'
    },
    {
      id: '2',
      title: 'LinkedIn Thought Leadership Series',
      type: 'social',
      author: 'David Kim',
      avatar: 'DK',
      submittedAt: '4 hours ago',
      status: 'revision',
      reviewers: ['Sarah'],
      comments: 7,
      priority: 'medium'
    },
    {
      id: '3',
      title: 'Weekly Newsletter Template',
      type: 'email',
      author: 'Emma Wilson',
      avatar: 'EW',
      submittedAt: '1 day ago',
      status: 'approved',
      reviewers: ['Mike', 'Sarah', 'Lisa'],
      comments: 2,
      priority: 'low'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-emerald-100 text-emerald-700';
      case 'rejected': return 'bg-red-100 text-red-700';
      case 'revision': return 'bg-amber-100 text-amber-700';
      default: return 'bg-blue-100 text-blue-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-amber-500';
      default: return 'border-l-green-500';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'blog': return '📝';
      case 'social': return '📱';
      case 'email': return '📧';
      case 'video': return '🎥';
      default: return '📄';
    }
  };

  const filteredItems = filter === 'all' 
    ? approvalItems 
    : approvalItems.filter(item => item.status === filter);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-neutral-900">Approval Workflow</h2>
        
        <div className="flex bg-neutral-100 rounded-xl p-1">
          {['all', 'pending', 'revision', 'approved'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                filter === status
                  ? 'bg-white text-sage shadow-soft'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`border-l-4 ${getPriorityColor(item.priority)} bg-neutral-50 rounded-r-xl p-4 hover:bg-neutral-100 transition-colors duration-200`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <div className="text-2xl">{getTypeIcon(item.type)}</div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium text-neutral-900 text-sm">{item.title}</h3>
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-xs text-neutral-600 mb-2">
                    <div className="flex items-center space-x-1">
                      <div className="w-5 h-5 bg-sage rounded-full flex items-center justify-center text-white text-xs font-medium">
                        {item.avatar}
                      </div>
                      <span>{item.author}</span>
                    </div>
                    <span>•</span>
                    <span>{item.submittedAt}</span>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <MessageSquare className="w-3 h-3" />
                      <span>{item.comments} comments</span>
                    </div>
                  </div>
                  
                  <div className="text-xs text-neutral-500">
                    Reviewers: {item.reviewers.join(', ')}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <button className="p-2 hover:bg-white rounded-lg transition-colors duration-200">
                  <Eye className="w-4 h-4 text-neutral-500" />
                </button>
                <button className="p-2 hover:bg-white rounded-lg transition-colors duration-200">
                  <Edit className="w-4 h-4 text-neutral-500" />
                </button>
                {item.status === 'pending' && (
                  <>
                    <button className="p-2 hover:bg-emerald-50 rounded-lg transition-colors duration-200">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                    </button>
                    <button className="p-2 hover:bg-red-50 rounded-lg transition-colors duration-200">
                      <XCircle className="w-4 h-4 text-red-600" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="text-center py-8 text-neutral-500">
          <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>No items in this status</p>
        </div>
      )}
    </div>
  );
};

export default ApprovalWorkflow;
