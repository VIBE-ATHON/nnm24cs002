import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { AgeAdaptiveCard } from '../ui/age-adaptive-card';
import { AgeAdaptiveButton } from '../ui/age-adaptive-button';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  MapPin, 
  Users, 
  Zap, 
  Globe, 
  Filter,
  Search,
  Star,
  Clock
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { mockLifeMapNodes, mockUsers } from '../../utils/mockData';

interface LifeMapProps {
  onPageChange: (page: string) => void;
}

export const LifeMap: React.FC<LifeMapProps> = ({ onPageChange }) => {
  const { user } = useAuth();
  const { ageGroup } = useTheme();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [animatedNodes, setAnimatedNodes] = useState<string[]>([]);

  useEffect(() => {
    // Simulate real-time updates with animations
    const interval = setInterval(() => {
      const randomNode = mockLifeMapNodes[Math.floor(Math.random() * mockLifeMapNodes.length)];
      setAnimatedNodes(prev => [...prev, randomNode.id]);
      setTimeout(() => {
        setAnimatedNodes(prev => prev.filter(id => id !== randomNode.id));
      }, 2000);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const filters = [
    { id: 'all', label: 'All Activity', icon: Globe },
    { id: 'teaching', label: 'Teaching', icon: Star },
    { id: 'learning', label: 'Learning', icon: Users },
    { id: 'completed', label: 'Completed', icon: Zap }
  ];

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'teaching':
        return 'bg-green-500';
      case 'learning':
        return 'bg-blue-500';
      case 'completed':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getLocationName = (lat: number, lng: number) => {
    // Mock location names based on coordinates
    if (lat > 40 && lng < -100) return 'San Francisco, CA';
    if (lat > 30 && lng < -90) return 'Austin, TX';
    if (lat > 45 && lng < -120) return 'Portland, OR';
    return 'Unknown Location';
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className={cn(
          'font-bold',
          ageGroup === 'teen' && 'text-3xl bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent',
          ageGroup === 'young-adult' && 'text-2xl text-foreground',
          ageGroup === 'senior' && 'text-4xl text-foreground'
        )}>
          {ageGroup === 'teen' ? 'Life Map - Your Learning Universe! 🌍' : 
           ageGroup === 'senior' ? 'Global Learning Community' :
           'Life Map - Global Skill Network'}
        </h1>
        <p className={cn(
          'text-muted-foreground',
          ageGroup === 'senior' && 'text-xl'
        )}>
          {ageGroup === 'teen' ? 'See where learning happens around the world in real-time!' :
           ageGroup === 'senior' ? 'Discover learning opportunities in your community and beyond' :
           'Visualize the global network of skill sharing and learning'}
        </p>
      </div>

      {/* Filters */}
      <AgeAdaptiveCard>
        <div className="space-y-4">
          <h3 className={cn(
            'font-semibold',
            ageGroup === 'senior' && 'text-xl'
          )}>
            Filter Activity
          </h3>
          <div className={cn(
            'flex gap-2 overflow-x-auto',
            ageGroup === 'senior' && 'flex-col gap-3'
          )}>
            {filters.map((filter) => {
              const Icon = filter.icon;
              return (
                <Button
                  key={filter.id}
                  variant={selectedFilter === filter.id ? 'default' : 'outline'}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={cn(
                    'whitespace-nowrap flex items-center gap-2',
                    ageGroup === 'teen' && 'rounded-full px-4 py-2',
                    ageGroup === 'senior' && 'px-6 py-3 text-base rounded-xl justify-start'
                  )}
                >
                  <Icon className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-4 h-4'} />
                  {filter.label}
                </Button>
              );
            })}
          </div>
        </div>
      </AgeAdaptiveCard>

      {/* Map Visualization */}
      <AgeAdaptiveCard title="Global Activity Map" priority="high">
        <div className="relative">
          {/* Mock World Map */}
          <div className={cn(
            'relative bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/20 dark:to-green-950/20 rounded-lg overflow-hidden',
            ageGroup === 'teen' && 'rounded-3xl min-h-[400px]',
            ageGroup === 'senior' && 'rounded-xl min-h-[500px]',
            'min-h-[350px]'
          )}>
            {/* Map Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg viewBox="0 0 400 200" className="w-full h-full">
                <path
                  d="M50,50 Q100,30 150,50 T250,50 Q300,70 350,50"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M30,100 Q80,80 130,100 T230,100 Q280,120 330,100"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M70,150 Q120,130 170,150 T270,150 Q320,170 370,150"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>

            {/* Activity Nodes */}
            {mockLifeMapNodes.map((node, index) => {
              const user = mockUsers.find(u => u.id === node.userId);
              const isAnimated = animatedNodes.includes(node.id);
              
              return (
                <div
                  key={node.id}
                  className={cn(
                    'absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group',
                    isAnimated && 'animate-pulse'
                  )}
                  style={{
                    left: `${20 + (index * 15) % 60}%`,
                    top: `${30 + (index * 20) % 40}%`
                  }}
                >
                  {/* Node */}
                  <div className={cn(
                    'w-4 h-4 rounded-full border-2 border-white shadow-lg transition-all duration-300 group-hover:scale-150',
                    getNodeColor(node.type),
                    ageGroup === 'senior' && 'w-6 h-6',
                    isAnimated && 'scale-125 ring-4 ring-primary/30'
                  )} />
                  
                  {/* Ripple Effect */}
                  {isAnimated && (
                    <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-75" />
                  )}
                  
                  {/* Tooltip */}
                  <div className={cn(
                    'absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-black/80 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10',
                    ageGroup === 'senior' && 'text-sm px-4 py-3'
                  )}>
                    <div className="font-semibold">{user?.name}</div>
                    <div className="text-xs opacity-75">
                      {node.type === 'teaching' ? 'Teaching' : 
                       node.type === 'learning' ? 'Learning' : 
                       'Completed'} {node.skill}
                    </div>
                    <div className="text-xs opacity-75">
                      {getLocationName(node.lat, node.lng)}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-black/90 rounded-lg p-3 space-y-2">
              <div className="text-xs font-semibold mb-2">Activity Types</div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span>Teaching</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span>Learning</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-purple-500" />
                <span>Completed</span>
              </div>
            </div>

            {/* Real-time Counter */}
            <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/90 rounded-lg p-3">
              <div className="text-center">
                <div className={cn(
                  'text-2xl font-bold text-primary',
                  ageGroup === 'senior' && 'text-3xl'
                )}>
                  {mockLifeMapNodes.length}
                </div>
                <div className={cn(
                  'text-xs text-muted-foreground',
                  ageGroup === 'senior' && 'text-sm'
                )}>
                  Active Sessions
                </div>
              </div>
            </div>
          </div>
        </div>
      </AgeAdaptiveCard>

      {/* Recent Activity List */}
      <AgeAdaptiveCard title="Recent Global Activity" priority="medium">
        <div className="space-y-4">
          {mockLifeMapNodes.slice(0, 5).map((node) => {
            const user = mockUsers.find(u => u.id === node.userId);
            return (
              <div key={node.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                <div className={cn(
                  'w-3 h-3 rounded-full flex-shrink-0',
                  getNodeColor(node.type),
                  ageGroup === 'senior' && 'w-4 h-4'
                )} />
                <div className="flex-1 min-w-0">
                  <div className={cn(
                    'font-medium',
                    ageGroup === 'senior' && 'text-lg'
                  )}>
                    {user?.name} is {node.type} {node.skill}
                  </div>
                  <div className={cn(
                    'text-sm text-muted-foreground',
                    ageGroup === 'senior' && 'text-base'
                  )}>
                    {getLocationName(node.lat, node.lng)}
                  </div>
                </div>
                <div className={cn(
                  'text-xs text-muted-foreground',
                  ageGroup === 'senior' && 'text-sm'
                )}>
                  <Clock className="w-4 h-4 inline mr-1" />
                  {Math.floor(Math.random() * 60)} min ago
                </div>
              </div>
            );
          })}
        </div>
      </AgeAdaptiveCard>

      {/* Your Contribution */}
      <AgeAdaptiveCard title="Your Impact" priority="high">
        <div className="text-center space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className={cn(
                'text-2xl font-bold text-green-600',
                ageGroup === 'senior' && 'text-4xl'
              )}>
                5
              </div>
              <div className={cn(
                'text-sm text-muted-foreground',
                ageGroup === 'senior' && 'text-base'
              )}>
                Skills Taught
              </div>
            </div>
            <div className="space-y-2">
              <div className={cn(
                'text-2xl font-bold text-blue-600',
                ageGroup === 'senior' && 'text-4xl'
              )}>
                3
              </div>
              <div className={cn(
                'text-sm text-muted-foreground',
                ageGroup === 'senior' && 'text-base'
              )}>
                Skills Learning
              </div>
            </div>
            <div className="space-y-2">
              <div className={cn(
                'text-2xl font-bold text-purple-600',
                ageGroup === 'senior' && 'text-4xl'
              )}>
                12
              </div>
              <div className={cn(
                'text-sm text-muted-foreground',
                ageGroup === 'senior' && 'text-base'
              )}>
                Connections
              </div>
            </div>
          </div>
          
          <AgeAdaptiveButton
            onClick={() => onPageChange('discover')}
            className="w-full"
          >
            {ageGroup === 'teen' ? 'Add Your Skills to the Map! 🌟' : 'Share Your Skills'}
          </AgeAdaptiveButton>
        </div>
      </AgeAdaptiveCard>
    </div>
  );
};