
import React from 'react';
import { Calendar, Lightbulb, Target, TrendingUp, Clock, Users } from 'lucide-react';
import QuickActions from '../components/dashboard/QuickActions';
import RecentActivity from '../components/dashboard/RecentActivity';
import ContentPillars from '../components/dashboard/ContentPillars';
import UpcomingDeadlines from '../components/dashboard/UpcomingDeadlines';
import DashboardMetrics from '../components/dashboard/DashboardMetrics';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import { useDashboardMetrics, useRecentActivity } from '../hooks/useApi';

const Dashboard = () => {
  const { data: metricsData, loading: metricsLoading, error: metricsError, refetch: refetchMetrics } = useDashboardMetrics();
  const { data: activityData, loading: activityLoading, error: activityError, refetch: refetchActivity } = useRecentActivity();

  // Show loading state if critical data is loading
  if (metricsLoading) {
    return <LoadingState message="Loading dashboard..." fullScreen />;
  }

  // Show error state if critical data failed to load
  if (metricsError) {
    return <ErrorState error={metricsError} onRetry={refetchMetrics} fullScreen />;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Dashboard</h1>
        <p className="text-neutral-600">Welcome back! Here's what's happening with your social media.</p>
      </div>

      {/* Metrics Overview */}
      <DashboardMetrics />

      {/* Quick Actions */}
      <div className="mb-8">
        <QuickActions />
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Recent Activity with Error Handling */}
          {activityError ? (
            <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
              <ErrorState error={activityError} onRetry={refetchActivity} />
            </div>
          ) : (
            <RecentActivity data={activityData} loading={activityLoading} />
          )}
          
          {/* Content Pillars */}
          <ContentPillars />
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          <UpcomingDeadlines />
          
          {/* Performance Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
            <h2 className="text-lg font-semibold text-neutral-900 mb-4">This Week's Performance</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-neutral-600">Posts Published</span>
                <span className="font-semibold text-neutral-900">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-600">Engagement Rate</span>
                <span className="font-semibold text-emerald-600">+15.3%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-600">New Followers</span>
                <span className="font-semibold text-warm-blue">+1,247</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-600">Content Score</span>
                <span className="font-semibold text-sage">94/100</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-gradient-to-br from-sage/10 to-warm-blue/10 rounded-2xl p-6 border border-neutral-100">
            <h3 className="font-semibold text-neutral-900 mb-4">Content Pipeline</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-900">8</div>
                <div className="text-sm text-neutral-600">Drafts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-900">24</div>
                <div className="text-sm text-neutral-600">Scheduled</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-900">3</div>
                <div className="text-sm text-neutral-600">In Review</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-900">156</div>
                <div className="text-sm text-neutral-600">Published</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
