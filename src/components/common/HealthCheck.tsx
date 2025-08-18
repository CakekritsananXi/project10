import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle, Loader } from 'lucide-react';

// Assuming API_BASE_URL is defined elsewhere, e.g., in an environment file or config
const API_BASE_URL = 'http://localhost:3001'; // Placeholder, replace with actual base URL

const HealthCheck: React.FC = () => {
  const [status, setStatus] = useState<'checking' | 'healthy' | 'error'>('checking');
  const [lastCheck, setLastCheck] = useState<Date>(new Date());

  useEffect(() => {
    let mounted = true;

    const checkHealth = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/dashboard/metrics`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(5000) // 5 second timeout
        });

        if (mounted) {
          if (response.ok) {
            setStatus('healthy');
          } else {
            setStatus('error');
          }
          setLastCheck(new Date());
        }
      } catch (error) {
        if (mounted) {
          setStatus('error');
          setLastCheck(new Date());
          console.error('Health check failed:', error);
        }
      }
    };

    // Initial check
    checkHealth();

    // Check every 30 seconds
    const interval = setInterval(checkHealth, 30000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  if (status === 'healthy') return null;

  return (
    <div className={`fixed top-4 right-4 z-50 p-3 rounded-lg shadow-lg ${
      status === 'checking' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
    }`}>
      <div className="flex items-center space-x-2">
        {status === 'checking' ? (
          <Loader className="w-4 h-4 animate-spin" />
        ) : (
          <AlertCircle className="w-4 h-4" />
        )}
        <span className="text-sm font-medium">
          {status === 'checking' ? 'Connecting to backend...' : `Backend Error: ${error}`}
        </span>
      </div>
    </div>
  );
};

export default HealthCheck;