import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { AgeAdaptiveCard } from '../ui/age-adaptive-card';
import { AgeAdaptiveButton } from '../ui/age-adaptive-button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Clock, 
  Coins,
  Heart,
  MessageCircle,
  Calendar
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { mockUsers, mockSkills } from '../../utils/mockData';
import { Skill, User } from '../../types';

interface SkillDiscoveryProps {
  onPageChange: (page: string) => void;
}

export const SkillDiscovery: React.FC<SkillDiscoveryProps> = ({ onPageChange }) => {
  const { user } = useAuth();
  const { ageGroup } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'skills' | 'people'>('skills');

  const categories = [
    { id: 'all', label: 'All Skills', emoji: '🌟' },
    { id: 'Technology', label: 'Technology', emoji: '💻' },
    { id: 'Music', label: 'Music', emoji: '🎵' },
    { id: 'Languages', label: 'Languages', emoji: '🗣️' },
    { id: 'Arts', label: 'Arts', emoji: '🎨' },
    { id: 'Life Skills', label: 'Life Skills', emoji: '🏠' },
    { id: 'Sports', label: 'Sports', emoji: '⚽' }
  ];

  const skillMatches = [
    {
      id: '1',
      skill: mockSkills[0], // Guitar
      teacher: mockUsers[1], // Maria
      rating: 4.8,
      reviews: 24,
      distance: '2.3 miles',
      nextAvailable: 'Today 3:00 PM',
      tokensPerHour: 25,
      matchScore: 95
    },
    {
      id: '2',
      skill: mockSkills[1], // Web Development
      teacher: mockUsers[2], // Robert
      rating: 4.9,
      reviews: 18,
      distance: '1.8 miles',
      nextAvailable: 'Tomorrow 10:00 AM',
      tokensPerHour: 40,
      matchScore: 88
    },
    {
      id: '3',
      skill: mockSkills[2], // Spanish
      teacher: mockUsers[0], // Alex
      rating: 4.7,
      reviews: 31,
      distance: '3.1 miles',
      nextAvailable: 'This weekend',
      tokensPerHour: 30,
      matchScore: 92
    }
  ];

  const getSearchPlaceholder = () => {
    switch (ageGroup) {
      case 'teen':
        return "What do you want to learn? 🔍";
      case 'senior':
        return "Search for skills or teachers...";
      default:
        return "Search skills, people, or topics...";
    }
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    return 'text-orange-600 bg-orange-100';
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className={cn(
          'font-bold',
          ageGroup === 'teen' && 'text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent',
          ageGroup === 'young-adult' && 'text-2xl text-foreground',
          ageGroup === 'senior' && 'text-4xl text-foreground'
        )}>
          {ageGroup === 'teen' ? 'Discover Amazing Skills! ✨' : 
           ageGroup === 'senior' ? 'Find Skills to Learn' :
           'Skill Discovery'}
        </h1>
        <p className={cn(
          'text-muted-foreground',
          ageGroup === 'senior' && 'text-xl'
        )}>
          {ageGroup === 'teen' ? 'Connect with awesome teachers and learn something new!' :
           ageGroup === 'senior' ? 'Connect with experienced teachers in your area' :
           'Find the perfect skill match for your learning journey'}
        </p>
      </div>

      {/* Search and Filters */}
      <AgeAdaptiveCard>
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className={cn(
              'absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground',
              ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'
            )} />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={getSearchPlaceholder()}
              className={cn(
                'pl-10',
                ageGroup === 'teen' && 'rounded-full py-3 text-base',
                ageGroup === 'senior' && 'py-4 text-lg rounded-xl'
              )}
            />
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center justify-center gap-2">
            <AgeAdaptiveButton
              variant={viewMode === 'skills' ? 'default' : 'outline'}
              onClick={() => setViewMode('skills')}
              className="flex-1"
            >
              Skills
            </AgeAdaptiveButton>
            <AgeAdaptiveButton
              variant={viewMode === 'people' ? 'default' : 'outline'}
              onClick={() => setViewMode('people')}
              className="flex-1"
            >
              People
            </AgeAdaptiveButton>
          </div>

          {/* Categories */}
          <div className={cn(
            'flex gap-2 overflow-x-auto pb-2',
            ageGroup === 'senior' && 'gap-3'
          )}>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'whitespace-nowrap',
                  ageGroup === 'teen' && 'rounded-full px-4 py-2',
                  ageGroup === 'senior' && 'px-6 py-3 text-base rounded-xl'
                )}
              >
                <span className="mr-2">{category.emoji}</span>
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </AgeAdaptiveCard>

      {/* Skill Matches */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className={cn(
            'font-semibold',
            ageGroup === 'teen' && 'text-xl',
            ageGroup === 'senior' && 'text-2xl'
          )}>
            {ageGroup === 'teen' ? 'Perfect Matches for You! 🎯' : 'Recommended Matches'}
          </h2>
          <Badge variant="secondary" className={ageGroup === 'senior' ? 'text-base px-3 py-1' : undefined}>
            {skillMatches.length} matches
          </Badge>
        </div>

        <div className={cn(
          'grid gap-4',
          ageGroup === 'senior' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        )}>
          {skillMatches.map((match) => (
            <AgeAdaptiveCard
              key={match.id}
              interactive
              priority={match.matchScore >= 90 ? 'high' : 'medium'}
              className="hover:shadow-lg transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Match Score Badge */}
                <div className="flex items-center justify-between">
                  <Badge className={cn(
                    'px-2 py-1 text-xs font-semibold rounded-full',
                    getMatchScoreColor(match.matchScore),
                    ageGroup === 'senior' && 'text-sm px-3 py-1'
                  )}>
                    {match.matchScore}% match
                  </Badge>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-red-500">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>

                {/* Teacher Info */}
                <div className="flex items-center gap-3">
                  <Avatar className={ageGroup === 'senior' ? 'w-16 h-16' : 'w-12 h-12'}>
                    <AvatarImage src={match.teacher.avatar} />
                    <AvatarFallback>{match.teacher.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className={cn(
                      'font-semibold truncate',
                      ageGroup === 'senior' && 'text-xl'
                    )}>
                      {match.teacher.name}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className={ageGroup === 'senior' ? 'text-base' : undefined}>
                        {match.rating} ({match.reviews} reviews)
                      </span>
                    </div>
                    <Badge variant="outline" className="mt-1">
                      {match.teacher.ageGroup === 'teen' ? '👶 Teen' : 
                       match.teacher.ageGroup === 'young-adult' ? '🧑 Young Adult' : 
                       '👵 Senior'}
                    </Badge>
                  </div>
                </div>

                {/* Skill Info */}
                <div className="space-y-2">
                  <h4 className={cn(
                    'font-medium text-primary',
                    ageGroup === 'senior' && 'text-lg'
                  )}>
                    {match.skill.name}
                  </h4>
                  <p className={cn(
                    'text-sm text-muted-foreground line-clamp-2',
                    ageGroup === 'senior' && 'text-base leading-relaxed'
                  )}>
                    {match.skill.description}
                  </p>
                </div>

                {/* Details */}
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className={ageGroup === 'senior' ? 'text-base' : undefined}>
                      {match.distance} away
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span className={ageGroup === 'senior' ? 'text-base' : undefined}>
                      Next: {match.nextAvailable}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Coins className="w-4 h-4" />
                    <span className={cn(
                      'font-medium text-foreground',
                      ageGroup === 'senior' && 'text-base'
                    )}>
                      {match.tokensPerHour} tokens/hour
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className={cn(
                  'flex gap-2',
                  ageGroup === 'senior' && 'flex-col gap-3'
                )}>
                  <AgeAdaptiveButton
                    onClick={() => onPageChange('chat')}
                    icon={<MessageCircle className="w-4 h-4" />}
                    className="flex-1"
                  >
                    {ageGroup === 'senior' ? 'Send Message' : 'Message'}
                  </AgeAdaptiveButton>
                  <AgeAdaptiveButton
                    variant="outline"
                    onClick={() => onPageChange('schedule')}
                    icon={<Calendar className="w-4 h-4" />}
                    className="flex-1"
                  >
                    {ageGroup === 'senior' ? 'Schedule Session' : 'Schedule'}
                  </AgeAdaptiveButton>
                </div>
              </div>
            </AgeAdaptiveCard>
          ))}
        </div>
      </div>

      {/* Load More */}
      <div className="text-center">
        <AgeAdaptiveButton variant="outline" className="min-w-[200px]">
          {ageGroup === 'teen' ? 'Show Me More! 🚀' : 'Load More Results'}
        </AgeAdaptiveButton>
      </div>
    </div>
  );
};