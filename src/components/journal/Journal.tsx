import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { AgeAdaptiveCard } from '../ui/age-adaptive-card';
import { AgeAdaptiveButton } from '../ui/age-adaptive-button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { JournalEntryForm } from './JournalEntryForm';
import { 
  BookOpen, 
  Star, 
  Calendar, 
  Search,
  Plus,
  Filter,
  Download,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface JournalEntry {
  id: string;
  title: string;
  content: string;
  skills: string[];
  rating: number;
  date: Date;
  partnerId?: string;
  partnerName?: string;
  type: 'learning' | 'teaching';
  photos?: string[];
}

interface StoredJournalEntry {
  id: string;
  title: string;
  content: string;
  skills: string[];
  rating: number;
  date: string;
  partnerId?: string;
  partnerName?: string;
  type: 'learning' | 'teaching';
  photos?: string[];
}

interface JournalProps {
  onPageChange: (page: string) => void;
}

export const Journal: React.FC<JournalProps> = ({ onPageChange }) => {
  const { user } = useAuth();
  const { ageGroup } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | undefined>();
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  // Load entries from localStorage on component mount
  useEffect(() => {
    const savedEntries = localStorage.getItem(`journal_entries_${user?.id}`);
    if (savedEntries) {
      const parsedEntries = JSON.parse(savedEntries).map((entry: StoredJournalEntry) => ({
        ...entry,
        date: new Date(entry.date)
      }));
      setEntries(parsedEntries);
    } else {
      // Initialize with sample entries if none exist
      const sampleEntries: JournalEntry[] = [
        {
          id: 'sample_1',
          title: 'First Guitar Lesson Success!',
          content: 'Had an amazing first guitar lesson with Maria today. Learned basic chords (G, C, D) and proper finger positioning. My fingers are a bit sore but I\'m excited to practice more!',
          skills: ['Guitar Playing'],
          rating: 5,
          date: new Date(Date.now() - 86400000),
          partnerName: 'Maria Rodriguez',
          type: 'learning',
          photos: []
        },
        {
          id: 'sample_2',
          title: 'Teaching Web Development Basics',
          content: 'Taught Robert the fundamentals of HTML and CSS today. He\'s a quick learner and asked great questions about responsive design. We built his first webpage together!',
          skills: ['Web Development'],
          rating: 4,
          date: new Date(Date.now() - 172800000),
          partnerName: 'Robert Johnson',
          type: 'teaching',
          photos: []
        }
      ];
      setEntries(sampleEntries);
    }
  }, [user?.id]);

  // Save entries to localStorage whenever entries change
  useEffect(() => {
    if (entries.length > 0) {
      localStorage.setItem(`journal_entries_${user?.id}`, JSON.stringify(entries));
    }
  }, [entries, user?.id]);

  const handleSaveEntry = (entry: JournalEntry) => {
    if (editingEntry) {
      // Update existing entry
      setEntries(prev => prev.map(e => e.id === entry.id ? entry : e));
    } else {
      // Add new entry
      setEntries(prev => [entry, ...prev]);
    }
    setShowForm(false);
    setEditingEntry(undefined);
  };

  const handleEditEntry = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  const handleDeleteEntry = (entryId: string) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      setEntries(prev => prev.filter(e => e.id !== entryId));
    }
  };

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = selectedFilter === 'all' || 
                         selectedFilter === entry.type ||
                         (selectedFilter === 'recent' && 
                          new Date().getTime() - entry.date.getTime() < 7 * 24 * 60 * 60 * 1000);
    
    return matchesSearch && matchesFilter;
  });

  const filters = [
    { id: 'all', label: 'All Entries' },
    { id: 'learning', label: 'Learning' },
    { id: 'teaching', label: 'Teaching' },
    { id: 'recent', label: 'Recent' }
  ];

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={cn(
          'w-4 h-4',
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300',
          ageGroup === 'senior' && 'w-5 h-5'
        )}
      />
    ));
  };

  const getStats = () => {
    const totalEntries = entries.length;
    const avgRating = entries.length > 0 ? 
      entries.reduce((sum, entry) => sum + entry.rating, 0) / entries.length : 0;
    const uniqueSkills = new Set(entries.flatMap(entry => entry.skills)).size;
    
    return { totalEntries, avgRating, uniqueSkills };
  };

  const stats = getStats();

  if (showForm) {
    return (
      <div className="p-6">
        <JournalEntryForm
          entry={editingEntry}
          onSave={handleSaveEntry}
          onCancel={() => {
            setShowForm(false);
            setEditingEntry(undefined);
          }}
        />
      </div>
    );
  }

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
          {ageGroup === 'teen' ? 'Your Learning Journey! 📖' : 
           ageGroup === 'senior' ? 'Learning Journal' :
           'Skill Swap Journal'}
        </h1>
        <p className={cn(
          'text-muted-foreground',
          ageGroup === 'senior' && 'text-xl'
        )}>
          {ageGroup === 'teen' ? 'Track your awesome learning adventures!' :
           ageGroup === 'senior' ? 'Keep track of your learning experiences' :
           'Document your learning journey and progress'}
        </p>
      </div>

      {/* Search and Filters */}
      <AgeAdaptiveCard>
        <div className="space-y-4">
          <div className="relative">
            <Search className={cn(
              'absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground',
              ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'
            )} />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ageGroup === 'teen' ? "Search your adventures... 🔍" : "Search journal entries..."}
              className={cn(
                'pl-10',
                ageGroup === 'teen' && 'rounded-full py-3 text-base',
                ageGroup === 'senior' && 'py-4 text-lg rounded-xl'
              )}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className={cn(
              'flex gap-2 overflow-x-auto',
              ageGroup === 'senior' && 'gap-3'
            )}>
              {filters.map((filter) => (
                <AgeAdaptiveButton
                  key={filter.id}
                  variant={selectedFilter === filter.id ? 'default' : 'outline'}
                  onClick={() => setSelectedFilter(filter.id)}
                  className="whitespace-nowrap"
                >
                  {filter.label}
                </AgeAdaptiveButton>
              ))}
            </div>
            
            <AgeAdaptiveButton
              onClick={() => setShowForm(true)}
              icon={<Plus className="w-4 h-4" />}
            >
              {ageGroup === 'senior' ? 'Add New Entry' : 'New Entry'}
            </AgeAdaptiveButton>
          </div>
        </div>
      </AgeAdaptiveCard>

      {/* Stats Overview */}
      <div className={cn(
        'grid gap-4',
        ageGroup === 'senior' ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-3'
      )}>
        <AgeAdaptiveCard className="text-center">
          <div className="space-y-2">
            <div className={cn(
              'text-2xl font-bold text-blue-600',
              ageGroup === 'senior' && 'text-4xl'
            )}>
              {stats.totalEntries}
            </div>
            <div className={cn(
              'text-sm text-muted-foreground',
              ageGroup === 'senior' && 'text-lg'
            )}>
              Total Entries
            </div>
          </div>
        </AgeAdaptiveCard>
        
        <AgeAdaptiveCard className="text-center">
          <div className="space-y-2">
            <div className={cn(
              'text-2xl font-bold text-green-600',
              ageGroup === 'senior' && 'text-4xl'
            )}>
              {stats.avgRating.toFixed(1)}
            </div>
            <div className={cn(
              'text-sm text-muted-foreground',
              ageGroup === 'senior' && 'text-lg'
            )}>
              Avg Rating
            </div>
          </div>
        </AgeAdaptiveCard>
        
        <AgeAdaptiveCard className="text-center">
          <div className="space-y-2">
            <div className={cn(
              'text-2xl font-bold text-purple-600',
              ageGroup === 'senior' && 'text-4xl'
            )}>
              {stats.uniqueSkills}
            </div>
            <div className={cn(
              'text-sm text-muted-foreground',
              ageGroup === 'senior' && 'text-lg'
            )}>
              Skills Learned
            </div>
          </div>
        </AgeAdaptiveCard>
      </div>

      {/* Journal Entries */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className={cn(
            'font-semibold',
            ageGroup === 'senior' && 'text-2xl'
          )}>
            {filteredEntries.length > 0 ? 'Your Entries' : 'No Entries Found'}
          </h2>
          {filteredEntries.length > 0 && (
            <Badge variant="secondary" className={ageGroup === 'senior' ? 'text-base px-3 py-1' : undefined}>
              {filteredEntries.length} entries
            </Badge>
          )}
        </div>

        {filteredEntries.length > 0 ? (
          <div className="space-y-4">
            {filteredEntries.map((entry) => (
              <AgeAdaptiveCard key={entry.id} interactive priority="medium">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className={cn(
                        'font-semibold',
                        ageGroup === 'senior' && 'text-xl'
                      )}>
                        {entry.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={entry.type === 'teaching' ? 'default' : 'secondary'}>
                          {entry.type === 'teaching' ? 'Teaching' : 'Learning'}
                        </Badge>
                        {entry.partnerName && (
                          <span className={cn(
                            'text-sm text-muted-foreground',
                            ageGroup === 'senior' && 'text-base'
                          )}>
                            with {entry.partnerName}
                          </span>
                        )}
                        <span className={cn(
                          'text-xs text-muted-foreground',
                          ageGroup === 'senior' && 'text-sm'
                        )}>
                          {entry.date.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {getRatingStars(entry.rating)}
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditEntry(entry)}
                          className="h-8 w-8"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteEntry(entry.id)}
                          className="h-8 w-8 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <p className={cn(
                    'text-sm text-muted-foreground leading-relaxed',
                    ageGroup === 'senior' && 'text-base leading-loose'
                  )}>
                    {entry.content.length > 200 ? 
                     `${entry.content.substring(0, 200)}...` : 
                     entry.content}
                  </p>

                  {/* Skills */}
                  {entry.skills.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {entry.skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </AgeAdaptiveCard>
            ))}
          </div>
        ) : (
          /* Empty State */
          <AgeAdaptiveCard priority="high" className="text-center py-12">
            <div className="space-y-4">
              <BookOpen className={cn(
                'w-16 h-16 mx-auto text-muted-foreground',
                ageGroup === 'senior' && 'w-20 h-20'
              )} />
              <div>
                <h3 className={cn(
                  'font-semibold mb-2',
                  ageGroup === 'senior' && 'text-xl'
                )}>
                  {entries.length === 0 ? 
                   (ageGroup === 'teen' ? 'Ready to document your first adventure?' : 'Start Your Learning Journal') :
                   'No entries match your search'}
                </h3>
                <p className={cn(
                  'text-sm text-muted-foreground mb-4',
                  ageGroup === 'senior' && 'text-base'
                )}>
                  {entries.length === 0 ?
                   (ageGroup === 'teen' ? 'Share what you learned and how it went!' :
                    ageGroup === 'senior' ? 'Keep track of your progress and experiences' :
                    'Document your skill swaps and track your learning progress') :
                   'Try adjusting your search or filter criteria'}
                </p>
                <AgeAdaptiveButton
                  onClick={() => setShowForm(true)}
                  icon={<Plus className="w-4 h-4" />}
                >
                  {ageGroup === 'teen' ? 'Start My First Adventure! 🚀' : 'Write Your First Entry'}
                </AgeAdaptiveButton>
              </div>
            </div>
          </AgeAdaptiveCard>
        )}
      </div>
    </div>
  );
};