
import React from 'react';
import { Clock, MessageCircle, Heart, Share2, TrendingUp, Users } from 'lucide-react';
import LoadingState from '../common/LoadingState';

interface ActivityItem {
  id: string;
  type: 'post' | 'engagement' | 'follower' | 'mention';
  title: string;
  description: string;
  timestamp: string;
  platform?: string;
  metrics?: {
    likes?: number;
    comments?: number;
    shares?: number;
  };
}

interface RecentActivityProps {
  data?: ActivityItem[] | null;
  loading?: boolean;
}

const RecentActivity: React.FC<RecentActivityProps> = ({ data, loading = false }) => {
  // Default mock data for demonstration
  const defaultActivities: ActivityItem[] = [
    {
      id: '1',
      type: 'post',
      title: 'New blog post published',
      description: '"5 AI Tools Every Content Creator Should Know" went live on LinkedIn',
      timestamp: '2 hours ago',
      platform: 'LinkedIn',
      metrics: { likes: 42, comments: 8, shares: 12 }
    },
    {
      id: '2',
      type: 'engagement',
      title: 'High engagement detected',
      description: 'Your Instagram story about remote work tips is performing 300% above average',
      timestamp: '4 hours ago',
      platform: 'Instagram'
    },
    {
      id: '3',
      type: 'follower',
      title: 'Follower milestone reached',
      description: 'Congratulations! You\'ve reached 10K followers on Twitter',
      timestamp: '6 hours ago',
      platform: 'Twitter'
    },
    {
      id: '4',
      type: 'mention',
      title: 'Brand mention',
      description: '@techinfluencer mentioned your brand in a positive review',
      timestamp: '8 hours ago',
      platform: 'Twitter'
    }
  ];

  const activities = data || defaultActivities;

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'post': return MessageCircle;
      case 'engagement': return Heart;
      case 'follower': return Users;
      case 'mention': return Share2;
      default: return TrendingUp;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'post': return 'text-blue-600 bg-blue-100';
      case 'engagement': return 'text-red-600 bg-red-100';
      case 'follower': return 'text-green-600 bg-green-100';
      case 'mention': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPlatformColor = (platform?: string) => {
    switch (platform?.toLowerCase()) {
      case 'linkedin': return 'bg-blue-600';
      case 'instagram': return 'bg-gradient-to-r from-purple-600 to-pink-600';
      case 'twitter': return 'bg-blue-400';
      case 'facebook': return 'bg-blue-700';
      default: return 'bg-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Recent Activity</h2>
        <LoadingState size="sm" message="Loading recent activity..." />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-neutral-900">Recent Activity</h2>
        <button className="text-sage hover:text-sage/80 text-sm font-medium transition-colors duration-200">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => {
          const IconComponent = getActivityIcon(activity.type);
          const colorClasses = getActivityColor(activity.type);
          const platformColor = getPlatformColor(activity.platform);

          return (
            <div key={activity.id} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-neutral-50 transition-colors duration-200">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClasses}`}>
                <IconComponent className="w-5 h-5" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-medium text-neutral-900 truncate">{activity.title}</h3>
                  {activity.platform && (
                    <span className={`px-2 py-1 ${platformColor} text-white text-xs rounded-lg font-medium`}>
                      {activity.platform}
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-neutral-600 mb-2">{activity.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-xs text-neutral-500">
                    <Clock className="w-3 h-3" />
                    <span>{activity.timestamp}</span>
                  </div>
                  
                  {activity.metrics && (
                    <div className="flex items-center space-x-3 text-xs text-neutral-600">
                      {activity.metrics.likes && (
                        <div className="flex items-center space-x-1">
                          <Heart className="w-3 h-3" />
                          <span>{activity.metrics.likes}</span>
                        </div>
                      )}
                      {activity.metrics.comments && (
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-3 h-3" />
                          <span>{activity.metrics.comments}</span>
                        </div>
                      )}
                      {activity.metrics.shares && (
                        <div className="flex items-center space-x-1">
                          <Share2 className="w-3 h-3" />
                          <span>{activity.metrics.shares}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentActivity;
