
import React from 'react';
import { TrendingUp, TrendingDown, Users, Heart, MessageCircle, Eye } from 'lucide-react';
import { useAnalytics } from '../../hooks/useApi';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ElementType;
  color: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, icon: Icon, color }) => (
  <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100">
    <div className="flex items-center justify-between mb-4">
      <div className={`w-12 h-12 ${color.replace('text-', 'bg-')}/10 rounded-xl flex items-center justify-center`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div className={`flex items-center space-x-1 text-sm font-medium ${
        change >= 0 ? 'text-emerald-600' : 'text-red-600'
      }`}>
        {change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
        <span>{change >= 0 ? '+' : ''}{change}%</span>
      </div>
    </div>
    <div className="text-2xl font-bold text-neutral-900 mb-1">{value}</div>
    <div className="text-sm text-neutral-600">{title}</div>
  </div>
);

const MetricsOverview = () => {
  const { data, loading, error, refetch } = useAnalytics();

  // Default metrics for demonstration
  const defaultMetrics = [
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
      title: 'Total Reach',
      value: '89.2K',
      change: 15.3,
      icon: Eye,
      color: 'text-green-600'
    },
    {
      title: 'Comments',
      value: '2.3K',
      change: -5.1,
      icon: MessageCircle,
      color: 'text-purple-600'
    }
  ];

  if (loading) {
    return <LoadingState message="Loading metrics..." />;
  }

  if (error) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  // Use API data if available, otherwise fall back to default
  const metrics = data?.metrics || defaultMetrics;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </div>
  );
};

export default MetricsOverview;
