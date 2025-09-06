import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { AgeAdaptiveCard } from '../ui/age-adaptive-card';
import { AgeAdaptiveButton } from '../ui/age-adaptive-button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  Save, 
  X, 
  Star,
  Plus,
  Minus,
  Camera,
  Smile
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

interface JournalEntryFormProps {
  entry?: JournalEntry;
  onSave: (entry: JournalEntry) => void;
  onCancel: () => void;
}

export const JournalEntryForm: React.FC<JournalEntryFormProps> = ({
  entry,
  onSave,
  onCancel
}) => {
  const { user } = useAuth();
  const { ageGroup } = useTheme();
  const [formData, setFormData] = useState<Partial<JournalEntry>>({
    title: entry?.title || '',
    content: entry?.content || '',
    skills: entry?.skills || [],
    rating: entry?.rating || 5,
    type: entry?.type || 'learning',
    partnerName: entry?.partnerName || '',
    photos: entry?.photos || []
  });
  const [newSkill, setNewSkill] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    setIsSubmitting(true);
    
    const journalEntry: JournalEntry = {
      id: entry?.id || `entry_${Date.now()}`,
      title: formData.title!,
      content: formData.content!,
      skills: formData.skills!,
      rating: formData.rating!,
      date: entry?.date || new Date(),
      type: formData.type!,
      partnerName: formData.partnerName,
      photos: formData.photos
    };

    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate save delay
    onSave(journalEntry);
    setIsSubmitting(false);
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills?.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...(prev.skills || []), newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills?.filter(skill => skill !== skillToRemove) || []
    }));
  };

  const getRatingStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <button
        key={i}
        type="button"
        onClick={() => setFormData(prev => ({ ...prev, rating: i + 1 }))}
        className={cn(
          'transition-colors',
          i < (formData.rating || 0) ? 'text-yellow-400' : 'text-gray-300'
        )}
      >
        <Star
          className={cn(
            'w-6 h-6 fill-current',
            ageGroup === 'senior' && 'w-8 h-8'
          )}
        />
      </button>
    ));
  };

  const addEmoji = (emoji: string) => {
    setFormData(prev => ({
      ...prev,
      content: (prev.content || '') + emoji
    }));
  };

  const commonEmojis = ['😊', '🎉', '💪', '🎯', '🚀', '⭐', '👍', '🔥'];

  return (
    <AgeAdaptiveCard className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className={cn(
            'font-bold',
            ageGroup === 'teen' && 'text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent',
            ageGroup === 'young-adult' && 'text-xl text-foreground',
            ageGroup === 'senior' && 'text-3xl text-foreground'
          )}>
            {entry ? 'Edit Entry' : 
             ageGroup === 'teen' ? 'New Adventure Entry! ✨' : 
             'New Journal Entry'}
          </h2>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onCancel}
            className={ageGroup === 'senior' ? 'w-12 h-12' : undefined}
          >
            <X className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-4 h-4'} />
          </Button>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title" className={ageGroup === 'senior' ? 'text-lg' : undefined}>
            {ageGroup === 'teen' ? 'What\'s your adventure title? 🎯' : 'Entry Title'}
          </Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder={ageGroup === 'teen' ? 'My awesome learning adventure...' : 'Enter a title for your entry...'}
            required
            className={cn(
              ageGroup === 'teen' && 'rounded-full py-3 text-base',
              ageGroup === 'senior' && 'py-4 text-lg rounded-xl'
            )}
          />
        </div>

        {/* Type Selection */}
        <div className="space-y-2">
          <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>
            Session Type
          </Label>
          <div className="flex gap-3">
            <Button
              type="button"
              variant={formData.type === 'learning' ? 'default' : 'outline'}
              onClick={() => setFormData(prev => ({ ...prev, type: 'learning' }))}
              className={cn(
                'flex-1',
                ageGroup === 'teen' && 'rounded-full py-3',
                ageGroup === 'senior' && 'py-4 text-lg'
              )}
            >
              Learning Session
            </Button>
            <Button
              type="button"
              variant={formData.type === 'teaching' ? 'default' : 'outline'}
              onClick={() => setFormData(prev => ({ ...prev, type: 'teaching' }))}
              className={cn(
                'flex-1',
                ageGroup === 'teen' && 'rounded-full py-3',
                ageGroup === 'senior' && 'py-4 text-lg'
              )}
            >
              Teaching Session
            </Button>
          </div>
        </div>

        {/* Partner Name */}
        <div className="space-y-2">
          <Label htmlFor="partner" className={ageGroup === 'senior' ? 'text-lg' : undefined}>
            Partner Name (Optional)
          </Label>
          <Input
            id="partner"
            value={formData.partnerName}
            onChange={(e) => setFormData(prev => ({ ...prev, partnerName: e.target.value }))}
            placeholder="Who did you learn with or teach?"
            className={cn(
              ageGroup === 'teen' && 'rounded-full py-3',
              ageGroup === 'senior' && 'py-4 text-lg rounded-xl'
            )}
          />
        </div>

        {/* Content */}
        <div className="space-y-2">
          <Label htmlFor="content" className={ageGroup === 'senior' ? 'text-lg' : undefined}>
            {ageGroup === 'teen' ? 'Tell us about your adventure! 📝' : 'Your Experience'}
          </Label>
          
          {/* Emoji Bar for Teens */}
          {ageGroup === 'teen' && (
            <div className="flex gap-2 mb-2">
              {commonEmojis.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => addEmoji(emoji)}
                  className="text-xl hover:bg-accent rounded-lg p-2 transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
          
          <Textarea
            id="content"
            value={formData.content}
            onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
            placeholder={
              ageGroup === 'teen' ? 
              'Share all the cool things you learned or taught! What was fun? What was challenging? How did it go? 🚀' :
              ageGroup === 'senior' ?
              'Describe your learning experience in detail. What did you learn? How did it go? What would you do differently?' :
              'Describe your skill swap experience...'
            }
            required
            className={cn(
              'min-h-[150px] resize-y',
              ageGroup === 'teen' && 'rounded-2xl text-base min-h-[200px]',
              ageGroup === 'senior' && 'text-lg rounded-xl min-h-[180px]'
            )}
          />
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>
            Skills Involved
          </Label>
          <div className="flex gap-2">
            <Input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a skill..."
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              className={cn(
                'flex-1',
                ageGroup === 'teen' && 'rounded-full',
                ageGroup === 'senior' && 'py-3 text-lg rounded-xl'
              )}
            />
            <Button
              type="button"
              onClick={addSkill}
              size={ageGroup === 'senior' ? 'lg' : 'default'}
              className={ageGroup === 'teen' ? 'rounded-full' : undefined}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          
          {formData.skills && formData.skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {formData.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className={cn(
                    'flex items-center gap-1',
                    ageGroup === 'senior' && 'text-base px-3 py-1'
                  )}
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Rating */}
        <div className="space-y-2">
          <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>
            {ageGroup === 'teen' ? 'How awesome was it? ⭐' : 'Rate Your Experience'}
          </Label>
          <div className="flex items-center gap-1">
            {getRatingStars()}
            <span className={cn(
              'ml-2 text-sm text-muted-foreground',
              ageGroup === 'senior' && 'text-base'
            )}>
              {formData.rating}/5 stars
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className={cn(
          'flex gap-3 pt-4',
          ageGroup === 'senior' && 'flex-col gap-4'
        )}>
          <AgeAdaptiveButton
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1"
          >
            Cancel
          </AgeAdaptiveButton>
          <AgeAdaptiveButton
            type="submit"
            disabled={isSubmitting || !formData.title || !formData.content}
            icon={<Save className="w-4 h-4" />}
            className="flex-1"
          >
            {isSubmitting ? 'Saving...' : 
             entry ? 'Update Entry' : 
             ageGroup === 'teen' ? 'Save My Adventure! 🎉' : 'Save Entry'}
          </AgeAdaptiveButton>
        </div>
      </form>
    </AgeAdaptiveCard>
  );
};