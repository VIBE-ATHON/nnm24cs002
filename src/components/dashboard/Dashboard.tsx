import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { AgeAdaptiveCard } from '../ui/age-adaptive-card';
import { AgeAdaptiveButton } from '../ui/age-adaptive-button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Calendar, 
  MessageCircle, 
  Users, 
  BookOpen, 
  Coins,
  TrendingUp,
  Star,
  Clock,
  MapPin,
  Zap
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { mockUsers, mockSwaps, mockSkills } from '../../utils/mockData';

interface DashboardProps {
  onPageChange: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onPageChange }) => {
  const { user } = useAuth();
  const { ageGroup } = useTheme();

  const getGreeting = () => {
    const hour = new Date().getHours();
    const timeGreeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    
    switch (ageGroup) {
      case 'teen':
        return `Hey ${user?.name}! 🌟`;
      case 'young-adult':
        return `${timeGreeting}, ${user?.name}`;
      case 'senior':
        return `${timeGreeting}, ${user?.name}!`;
      default:
        return `Hello, ${user?.name}`;
    }
  };

  const getQuickActions = () => {
    const actions = [
      { 
        id: 'discover', 
        label: 'Find Skills', 
        icon: Users, 
        color: 'bg-blue-500',
        description: 'Discover new skills to learn'
      },
      { 
        id: 'chat', 
        label: 'Messages', 
        icon: MessageCircle, 
        color: 'bg-green-500',
        description: 'Chat with skill partners'
      },
      { 
        id: 'schedule', 
        label: 'Schedule', 
        icon: Calendar, 
        color: 'bg-purple-500',
        description: 'Manage your sessions'
      },
      { 
        id: 'life-map', 
        label: 'Life Map', 
        icon: MapPin, 
        color: 'bg-orange-500',
        description: 'Explore global connections'
      }
    ];

    return actions;
  };

  const getStatsCards = () => {
    return [
      {
        title: 'Total Tokens',
        value: user?.tokens || 0,
        icon: Coins,
        color: 'text-yellow-600',
        change: '+12 this week'
      },
      {
        title: 'Skills Taught',
        value: 8,
        icon: Star,
        color: 'text-green-600',
        change: '+2 this month'
      },
      {
        title: 'Hours Learned',
        value: 24,
        icon: Clock,
        color: 'text-blue-600',
        change: '+6 this week'
      },
      {
        title: 'Connections',
        value: 15,
        icon: Users,
        color: 'text-purple-600',
        change: '+3 new'
      }
    ];
  };

  const upcomingSessions = [
    {
      id: '1',
      title: 'Guitar Lesson with Maria',
      time: 'Today, 3:00 PM',
      type: 'teaching',
      avatar: '👩‍💻',
      tokens: 25
    },
    {
      id: '2',
      title: 'Spanish Conversation',
      time: 'Tomorrow, 10:00 AM',
      type: 'learning',
      avatar: '🇪🇸',
      tokens: -30
    }
  ];

  const recentActivity = [
    {
      id: '1',
      action: 'Completed guitar lesson',
      user: 'Maria Rodriguez',
      time: '2 hours ago',
      tokens: '+25'
    },
    {
      id: '2',
      action: 'New message received',
      user: 'Robert Johnson',
      time: '4 hours ago',
      tokens: null
    },
    {
      id: '3',
      action: 'Skill swap scheduled',
      user: 'Sarah Chen',
      time: '1 day ago',
      tokens: null
    }
  ];

  return (
    <div className="space-y-6 p-6">
      {/* Welcome Section */}
      <div className={cn(
        'text-center space-y-2',
        ageGroup === 'senior' && 'space-y-4'
      )}>
        <h1 className={cn(
          'font-bold',
          ageGroup === 'teen' && 'text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent',
          ageGroup === 'young-adult' && 'text-2xl text-foreground',
          ageGroup === 'senior' && 'text-4xl text-foreground'
        )}>
          {getGreeting()}
        </h1>
        <p className={cn(
          'text-muted-foreground',
          ageGroup === 'teen' && 'text-base',
          ageGroup === 'young-adult' && 'text-sm',
          ageGroup === 'senior' && 'text-xl'
        )}>
          {ageGroup === 'teen' ? 'Ready to learn something awesome today? 🚀' :
           ageGroup === 'senior' ? 'What would you like to learn or teach today?' :
           'Ready to expand your skills today?'}
        </p>
      </div>

      {/* Quick Actions */}
      <AgeAdaptiveCard title="Quick Actions" className="mb-6">
        <div className={cn(
          'grid gap-4',
          ageGroup === 'teen' && 'grid-cols-2 md:grid-cols-4',
          ageGroup === 'young-adult' && 'grid-cols-2 md:grid-cols-4',
          ageGroup === 'senior' && 'grid-cols-1 md:grid-cols-2'
        )}>
          {getQuickActions().map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => onPageChange(action.id)}
                className={cn(
                  'relative overflow-hidden rounded-lg border border-border bg-card p-4 text-left transition-all duration-200',
                  'hover:bg-accent hover:text-accent-foreground hover:shadow-md',
                  'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                  'flex flex-col items-center justify-center gap-3',
                  ageGroup === 'teen' && 'rounded-2xl p-6 hover:scale-[1.02]',
                  ageGroup === 'senior' && 'p-6 min-h-[6rem] rounded-xl border-2'
                )}
              >
                <div className={cn(
                  'flex items-center justify-center rounded-full text-white shrink-0',
                  action.color,
                  ageGroup === 'senior' ? 'w-12 h-12' : 'w-8 h-8'
                )}>
                  <Icon 
                    className={cn(
                      'shrink-0',
                      ageGroup === 'senior' ? 'w-6 h-6' : 'w-4 h-4'
                    )}
                    style={{ 
                      transform: 'none',
                      transformOrigin: 'center',
                      rotate: '0deg'
                    }}
                  />
                </div>
                <div className="text-center space-y-1">
                  <div className={cn(
                    'font-semibold',
                    ageGroup === 'senior' && 'text-lg'
                  )}>
                    {action.label}
                  </div>
                  {ageGroup !== 'young-adult' && (
                    <div className={cn(
                      'text-xs text-muted-foreground',
                      ageGroup === 'senior' && 'text-sm'
                    )}>
                      {action.description}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </AgeAdaptiveCard>

      {/* Stats Overview */}
      <div className={cn(
        'grid gap-4',
        ageGroup === 'senior' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-2 md:grid-cols-4'
      )}>
        {getStatsCards().map((stat) => {
          const Icon = stat.icon;
          return (
            <AgeAdaptiveCard key={stat.title} className="text-center">
              <div className="space-y-2">
                <div className="flex items-center justify-center">
                  <Icon className={cn('w-8 h-8', stat.color, ageGroup === 'senior' && 'w-12 h-12')} />
                </div>
                <div className={cn(
                  'text-2xl font-bold',
                  ageGroup === 'senior' && 'text-4xl'
                )}>
                  {stat.value}
                </div>
                <div className={cn(
                  'text-sm font-medium text-muted-foreground',
                  ageGroup === 'senior' && 'text-lg'
                )}>
                  {stat.title}
                </div>
                <div className={cn(
                  'text-xs text-green-600',
                  ageGroup === 'senior' && 'text-sm'
                )}>
                  {stat.change}
                </div>
              </div>
            </AgeAdaptiveCard>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className={cn(
        'grid gap-6',
        ageGroup === 'senior' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
      )}>
        {/* Upcoming Sessions */}
        <AgeAdaptiveCard title="Upcoming Sessions" priority="high">
          <div className="space-y-4">
            {upcomingSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-lg',
                    ageGroup === 'senior' && 'w-12 h-12 text-xl'
                  )}>
                    {session.avatar}
                  </div>
                  <div>
                    <div className={cn(
                      'font-medium',
                      ageGroup === 'senior' && 'text-lg'
                    )}>
                      {session.title}
                    </div>
                    <div className={cn(
                      'text-sm text-muted-foreground',
                      ageGroup === 'senior' && 'text-base'
                    )}>
                      {session.time}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={session.type === 'teaching' ? 'default' : 'secondary'}>
                    {session.type === 'teaching' ? 'Teaching' : 'Learning'}
                  </Badge>
                  <div className={cn(
                    'flex items-center gap-1 text-sm font-medium',
                    session.tokens > 0 ? 'text-green-600' : 'text-red-600',
                    ageGroup === 'senior' && 'text-base'
                  )}>
                    <Coins className="w-4 h-4" />
                    {session.tokens > 0 ? '+' : ''}{session.tokens}
                  </div>
                </div>
              </div>
            ))}
            <AgeAdaptiveButton 
              variant="outline" 
              className="w-full"
              onClick={() => onPageChange('schedule')}
            >
              View All Sessions
            </AgeAdaptiveButton>
          </div>
        </AgeAdaptiveCard>

        {/* Recent Activity */}
        <AgeAdaptiveCard title="Recent Activity" priority="medium">
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-2">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className={cn(
                    'font-medium',
                    ageGroup === 'senior' && 'text-lg'
                  )}>
                    {activity.action}
                  </div>
                  <div className={cn(
                    'text-sm text-muted-foreground',
                    ageGroup === 'senior' && 'text-base'
                  )}>
                    with {activity.user}
                  </div>
                  <div className={cn(
                    'text-xs text-muted-foreground',
                    ageGroup === 'senior' && 'text-sm'
                  )}>
                    {activity.time}
                  </div>
                </div>
                {activity.tokens && (
                  <div className={cn(
                    'text-sm font-medium text-green-600',
                    ageGroup === 'senior' && 'text-base'
                  )}>
                    {activity.tokens}
                  </div>
                )}
              </div>
            ))}
            <AgeAdaptiveButton 
              variant="outline" 
              className="w-full"
              onClick={() => onPageChange('journal')}
            >
              View Activity Log
            </AgeAdaptiveButton>
          </div>
        </AgeAdaptiveCard>
      </div>

      {/* Skills Progress (Teen specific) */}
      {ageGroup === 'teen' && (
        <AgeAdaptiveCard title="Your Learning Journey 🎯" priority="high">
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">Guitar Playing</span>
                <span className="text-sm text-muted-foreground">75%</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">Web Development</span>
                <span className="text-sm text-muted-foreground">45%</span>
              </div>
              <Progress value={45} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">Spanish</span>
                <span className="text-sm text-muted-foreground">30%</span>
              </div>
              <Progress value={30} className="h-2" />
            </div>
          </div>
        </AgeAdaptiveCard>
      )}
    </div>
  );
};