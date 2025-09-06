import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { AgeAdaptiveCard } from '../ui/age-adaptive-card';
import { AgeAdaptiveButton } from '../ui/age-adaptive-button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Calendar } from '../ui/calendar';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Users, 
  Coins,
  Plus,
  Video,
  MessageCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { mockSwaps, mockUsers } from '../../utils/mockData';

interface ScheduleProps {
  onPageChange: (page: string) => void;
}

export const Schedule: React.FC<ScheduleProps> = ({ onPageChange }) => {
  const { user } = useAuth();
  const { ageGroup } = useTheme();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('list');

  const upcomingSessions = [
    {
      id: '1',
      title: 'Guitar Lesson',
      participant: mockUsers[1],
      type: 'teaching',
      date: new Date(Date.now() + 86400000), // Tomorrow
      duration: 60,
      tokens: 25,
      location: 'Virtual',
      status: 'confirmed'
    },
    {
      id: '2',
      title: 'Spanish Conversation',
      participant: mockUsers[2],
      type: 'learning',
      date: new Date(Date.now() + 172800000), // 2 days
      duration: 45,
      tokens: -30,
      location: 'Coffee Shop',
      status: 'pending'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2 mb-8">
        <h1 className={cn(
          'font-bold',
          ageGroup === 'teen' && 'text-3xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent',
          ageGroup === 'young-adult' && 'text-2xl text-foreground',
          ageGroup === 'senior' && 'text-4xl text-foreground'
        )}>
          {ageGroup === 'teen' ? 'Your Learning Schedule! 📅' : 
           ageGroup === 'senior' ? 'Your Learning Schedule' :
           'Schedule & Sessions'}
        </h1>
      </div>

      {/* View Toggle and New Session Button */}
      <AgeAdaptiveCard className="mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-2 w-full sm:w-auto">
            <AgeAdaptiveButton
              variant={viewMode === 'list' ? 'default' : 'outline'}
              onClick={() => setViewMode('list')}
              className="flex-1 sm:flex-none"
            >
              List View
            </AgeAdaptiveButton>
            <AgeAdaptiveButton
              variant={viewMode === 'calendar' ? 'default' : 'outline'}
              onClick={() => setViewMode('calendar')}
              className="flex-1 sm:flex-none"
            >
              Calendar
            </AgeAdaptiveButton>
          </div>
          <AgeAdaptiveButton
            onClick={() => onPageChange('discover')}
            icon={<Plus className="w-4 h-4" />}
            className="w-full sm:w-auto"
          >
            {ageGroup === 'senior' ? 'Schedule New Session' : 'New Session'}
          </AgeAdaptiveButton>
        </div>
      </AgeAdaptiveCard>

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <AgeAdaptiveCard title="Calendar View" className="mb-6">
          <div className="flex justify-center p-4">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-md border shadow-sm"
            />
          </div>
        </AgeAdaptiveCard>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className={cn(
              'font-semibold',
              ageGroup === 'senior' && 'text-2xl'
            )}>
              Upcoming Sessions
            </h2>
            <Badge variant="secondary" className={ageGroup === 'senior' ? 'text-base px-3 py-1' : undefined}>
              {upcomingSessions.length} sessions
            </Badge>
          </div>
          
          <div className="grid gap-6">
            {upcomingSessions.map((session) => (
              <AgeAdaptiveCard key={session.id} interactive priority="high" className="overflow-hidden">
                <div className="space-y-6">
                  {/* Header Section */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Avatar className={ageGroup === 'senior' ? 'w-16 h-16' : 'w-12 h-12'}>
                        <AvatarImage src={session.participant.avatar} />
                        <AvatarFallback>{session.participant.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <h3 className={cn(
                          'font-semibold truncate',
                          ageGroup === 'senior' && 'text-xl'
                        )}>
                          {session.title}
                        </h3>
                        <p className={cn(
                          'text-sm text-muted-foreground',
                          ageGroup === 'senior' && 'text-base'
                        )}>
                          with {session.participant.name}
                        </p>
                        <Badge 
                          variant={session.type === 'teaching' ? 'default' : 'secondary'}
                          className="mt-2"
                        >
                          {session.type === 'teaching' ? 'Teaching' : 'Learning'}
                        </Badge>
                      </div>
                    </div>
                    <Badge className={cn('px-3 py-1 whitespace-nowrap', getStatusColor(session.status))}>
                      {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                    </Badge>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CalendarIcon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      <div>
                        <div className={cn(
                          'text-sm font-medium',
                          ageGroup === 'senior' && 'text-base'
                        )}>
                          {session.date.toLocaleDateString()}
                        </div>
                        <div className={cn(
                          'text-xs text-muted-foreground',
                          ageGroup === 'senior' && 'text-sm'
                        )}>
                          {session.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      <div>
                        <div className={cn(
                          'text-sm font-medium',
                          ageGroup === 'senior' && 'text-base'
                        )}>
                          {session.duration} minutes
                        </div>
                        <div className={cn(
                          'text-xs text-muted-foreground',
                          ageGroup === 'senior' && 'text-sm'
                        )}>
                          Duration
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      <div>
                        <div className={cn(
                          'text-sm font-medium',
                          ageGroup === 'senior' && 'text-base'
                        )}>
                          {session.location}
                        </div>
                        <div className={cn(
                          'text-xs text-muted-foreground',
                          ageGroup === 'senior' && 'text-sm'
                        )}>
                          Location
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Coins className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      <div>
                        <div className={cn(
                          'text-sm font-medium',
                          session.tokens > 0 ? 'text-green-600' : 'text-red-600',
                          ageGroup === 'senior' && 'text-base'
                        )}>
                          {session.tokens > 0 ? '+' : ''}{session.tokens}
                        </div>
                        <div className={cn(
                          'text-xs text-muted-foreground',
                          ageGroup === 'senior' && 'text-sm'
                        )}>
                          Tokens
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className={cn(
                    'flex gap-3 pt-2',
                    ageGroup === 'senior' ? 'flex-col' : 'flex-col sm:flex-row'
                  )}>
                    <AgeAdaptiveButton
                      variant="outline"
                      onClick={() => onPageChange('chat')}
                      icon={<MessageCircle className="w-4 h-4" />}
                      className="flex-1"
                    >
                      {ageGroup === 'senior' ? 'Send Message' : 'Message'}
                    </AgeAdaptiveButton>
                    <AgeAdaptiveButton
                      onClick={() => {}}
                      icon={<Video className="w-4 h-4" />}
                      className="flex-1"
                    >
                      {ageGroup === 'senior' ? 'Join Session' : 'Join'}
                    </AgeAdaptiveButton>
                  </div>
                </div>
              </AgeAdaptiveCard>
            ))}
          </div>

          {/* Empty State */}
          {upcomingSessions.length === 0 && (
            <AgeAdaptiveCard className="text-center py-12">
              <CalendarIcon className={cn(
                'w-16 h-16 mx-auto text-muted-foreground mb-4',
                ageGroup === 'senior' && 'w-20 h-20'
              )} />
              <h3 className={cn(
                'font-semibold mb-2',
                ageGroup === 'senior' && 'text-xl'
              )}>
                No upcoming sessions
              </h3>
              <p className={cn(
                'text-muted-foreground mb-4',
                ageGroup === 'senior' && 'text-lg'
              )}>
                {ageGroup === 'teen' ? 'Time to find some awesome skills to learn!' : 'Schedule your first skill swap session'}
              </p>
              <AgeAdaptiveButton onClick={() => onPageChange('discover')}>
                {ageGroup === 'teen' ? 'Find Skills! 🚀' : 'Browse Skills'}
              </AgeAdaptiveButton>
            </AgeAdaptiveCard>
          )}
        </div>
      )}
    </div>
  );
};