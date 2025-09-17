interface TabsProps {
  activeTab: 'upcoming' | 'past';
  onTabChange: (tab: 'upcoming' | 'past') => void;
  upcomingCount: number;
  pastCount: number;
}

export function Tabs({ activeTab, onTabChange, upcomingCount, pastCount }: TabsProps) {
  return (
    <div className="flex bg-white rounded-lg p-1 shadow-sm border border-gray-200 mb-6">
      <button
        onClick={() => onTabChange('upcoming')}
        className={`tab-button flex-1 ${
          activeTab === 'upcoming' ? 'tab-active' : 'tab-inactive'
        }`}
      >
        Upcoming Deadlines
        {upcomingCount > 0 && (
          <span className="ml-2 px-2 py-1 bg-red-500 text-white text-xs rounded-full">
            {upcomingCount}
          </span>
        )}
      </button>
      
      <button
        onClick={() => onTabChange('past')}
        className={`tab-button flex-1 ${
          activeTab === 'past' ? 'tab-active' : 'tab-inactive'
        }`}
      >
        Past Deadlines
        {pastCount > 0 && (
          <span className="ml-2 px-2 py-1 bg-gray-500 text-white text-xs rounded-full">
            {pastCount}
          </span>
        )}
      </button>
    </div>
  );
}