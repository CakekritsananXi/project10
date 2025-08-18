
import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import LoadingState from './components/common/LoadingState';
import ErrorState from './components/common/ErrorState';
import HealthCheck from './components/common/HealthCheck';

// Lazy load pages for better performance
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Strategy = React.lazy(() => import('./pages/Strategy'));
const Ideation = React.lazy(() => import('./pages/Ideation'));
const Calendar = React.lazy(() => import('./pages/Calendar'));
const Analytics = React.lazy(() => import('./pages/Analytics'));
const Collaboration = React.lazy(() => import('./pages/Collaboration'));
const Library = React.lazy(() => import('./pages/Library'));
const Automation = React.lazy(() => import('./pages/Automation'));

// Error Boundary Component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorState
          error={this.state.error?.message || 'Something went wrong'}
          onRetry={() => this.setState({ hasError: false, error: undefined })}
          fullScreen
        />
      );
    }

    return this.props.children;
  }
}

// App Layout Component
const AppLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-neutral-50">
      <Navigation />

      <main className="flex-1 ml-64">
        <Suspense fallback={<LoadingState message="Loading page..." fullScreen />}>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/strategy" element={<Strategy />} />
              <Route path="/ideation" element={<Ideation />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/collaboration" element={<Collaboration />} />
              <Route path="/library" element={<Library />} />
              <Route path="/automation" element={<Automation />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </ErrorBoundary>
        </Suspense>
      </main>
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <HealthCheck />
        <AppLayout />
      </Router>
    </ErrorBoundary>
  );
}

export default App;
