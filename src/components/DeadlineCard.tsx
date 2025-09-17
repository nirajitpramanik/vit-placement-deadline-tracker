import { ProcessedDeadline } from '@/lib/deadline-service';
import { Clock, AlertCircle, Calendar, CheckCircle } from 'lucide-react';

interface DeadlineCardProps {
  deadline: ProcessedDeadline;
  showTimeRemaining?: boolean;
}

export function DeadlineCard({ deadline, showTimeRemaining = true }: DeadlineCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getUrgencyColor = () => {
    if (deadline.isPast) return 'text-gray-500';
    
    const now = new Date();
    const timeDiff = deadline.deadline.getTime() - now.getTime();
    const hoursRemaining = timeDiff / (1000 * 60 * 60);
    
    if (hoursRemaining <= 24) return 'text-red-500';
    if (hoursRemaining <= 72) return 'text-orange-500';
    return 'text-green-500';
  };

  const getStatusIcon = () => {
    if (deadline.isPast) {
      return <CheckCircle className="w-5 h-5 text-gray-400" />;
    }
    
    if (deadline.unsure) {
      return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
    
    return <Clock className={`w-5 h-5 ${getUrgencyColor()}`} />;
  };

  return (
    <div className={`card animate-fade-in ${deadline.isPast ? 'opacity-75' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          {getStatusIcon()}
          <h3 className="text-lg font-semibold text-gray-800 leading-tight">
            {deadline.company}
          </h3>
        </div>
        {deadline.unsure && (
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
            Unsure
          </span>
        )}
      </div>
      
      <div className="space-y-2">
        {deadline.unsure ? (
          <div className="flex items-center gap-2 text-gray-600">
            <AlertCircle className="w-4 h-4 text-yellow-500" />
            <span className="text-sm">Deadline to be confirmed</span>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{formatDate(deadline.deadline)}</span>
            </div>
            
            {showTimeRemaining && deadline.timeRemaining && !deadline.isPast && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className={`text-sm font-medium ${getUrgencyColor()}`}>
                  {deadline.timeRemaining} remaining
                </span>
              </div>
            )}
            
            {deadline.isPast && (
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">
                  Deadline passed
                </span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}