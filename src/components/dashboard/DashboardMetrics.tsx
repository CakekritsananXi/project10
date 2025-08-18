
import React from 'react';
import { TrendingUp, Users, MessageCircle, Heart } from 'lucide-react';

interface MetricCard {
  title: string;
  value: string;
  change: number;
  icon: React.ElementType;
  color: string;
}

const DashboardMetrics = () => {
  const metrics: MetricCard[] = [
    {
      title: 'Total Followers',
      value: '124.5K',
      change: 12.5,
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Engagement Rate',
      value: '4.8%',
      change: 8.2,
      icon: Heart,
      color: 'text-red-500'
    },
    {
      title: 'Posts This Month',
      value: '42',
      change: -5.1,
      icon: MessageCircle,
      color: 'text-green-600'
    },
    {
      title: 'Reach',
      value: '89.2K',
      change: 15.3,
      icon: TrendingUp,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics.map((metric, index) => (
        <div key={index} className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${metric.color.replace('text-', 'bg-')}/10 rounded-xl flex items-center justify-center`}>
              <metric.icon className={`w-6 h-6 ${metric.color}`} />
            </div>
            <div className={`text-sm font-medium ${metric.change >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              {metric.change >= 0 ? '+' : ''}{metric.change}%
            </div>
          </div>
          <div className="text-2xl font-bold text-neutral-900 mb-1">{metric.value}</div>
          <div className="text-sm text-neutral-600">{metric.title}</div>
        </div>
      ))}
    </div>
  );
};

export default DashboardMetrics;
