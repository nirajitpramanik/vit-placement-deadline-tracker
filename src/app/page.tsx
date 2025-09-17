'use client';

import { useState, useEffect } from 'react';
import { deadlineService, ProcessedDeadline } from '@/lib/deadline-service';
import { DeadlineCard } from '@/components/DeadlineCard';
import { Tabs } from '@/components/Tabs';
import { LoadingSpinner, EmptyState } from '@/components/LoadingSpinner';
import { RefreshCw, Calendar } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [upcomingDeadlines, setUpcomingDeadlines] = useState<ProcessedDeadline[]>([]);
  const [pastDeadlines, setPastDeadlines] = useState<ProcessedDeadline[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    // Initial data fetch
    fetchData();

    // Listen for data updates from the service
    const handleDeadlinesUpdate = (event: CustomEvent) => {
      const { upcoming, past } = event.detail;
      setUpcomingDeadlines(upcoming);
      setPastDeadlines(past);
      setLastUpdated(new Date());
      setIsLoading(false);
    };

    window.addEventListener('deadlinesUpdated', handleDeadlinesUpdate as EventListener);

    // Cleanup
    return () => {
      window.removeEventListener('deadlinesUpdated', handleDeadlinesUpdate as EventListener);
    };
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const rawData = await deadlineService.fetchDeadlines();
      const processed = deadlineService.processDeadlines(rawData);
      setUpcomingDeadlines(processed.upcoming);
      setPastDeadlines(processed.past);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to fetch data:', error);
      // Try to get cached data
      const cached = deadlineService.getProcessedData();
      setUpcomingDeadlines(cached.upcoming);
      setPastDeadlines(cached.past);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchData();
  };

  const formatLastUpdated = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(date);
  };

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-primary-600 rounded-full">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800">
              VIT Placement Deadline Tracker 2026
            </h1>
          </div>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-lg shadow-sm">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            {lastUpdated && (
              <>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Last updated: {formatLastUpdated(lastUpdated)}
              </>
            )}
          </div>
          
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Tabs */}
        <Tabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          upcomingCount={upcomingDeadlines.length}
          pastCount={pastDeadlines.length}
        />

        {/* Content */}
        <div className="animate-fade-in">
          {isLoading ? (
            <LoadingSpinner message="Fetching latest deadlines..." />
          ) : (
            <>
              {activeTab === 'upcoming' && (
                <div className="space-y-4">
                  {upcomingDeadlines.length > 0 ? (
                    upcomingDeadlines.map((deadline, index) => (
                      <div key={`${deadline.company}-${index}`} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                        <DeadlineCard deadline={deadline} />
                      </div>
                    ))
                  ) : (
                    <EmptyState message="No upcoming deadlines found. Great job staying on top of things!" />
                  )}
                </div>
              )}

              {activeTab === 'past' && (
                <div className="space-y-4">
                  {pastDeadlines.length > 0 ? (
                    pastDeadlines.map((deadline, index) => (
                      <div key={`${deadline.company}-${index}`} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                        <DeadlineCard deadline={deadline} showTimeRemaining={false} />
                      </div>
                    ))
                  ) : (
                    <EmptyState message="No past deadlines to show." />
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 py-8 text-gray-500 text-sm">
          <p>Updates automatically every 10 minutes</p>
          <p className="mt-1">Made with ❤️ by <a href='https://nirajitpramanik.github.io/' target='_blank'>Nirajit Pramanik</a></p>
        </footer>
      </div>
    </main>
  );
}