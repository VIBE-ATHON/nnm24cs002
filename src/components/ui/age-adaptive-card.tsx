import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card';
import { useTheme } from '../../contexts/ThemeContext';
import { cn } from '../../lib/utils';

interface AgeAdaptiveCardProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  interactive?: boolean;
  priority?: 'low' | 'medium' | 'high';
}

export const AgeAdaptiveCard: React.FC<AgeAdaptiveCardProps> = ({
  title,
  description,
  children,
  footer,
  className,
  interactive = false,
  priority = 'medium'
}) => {
  const { ageGroup } = useTheme();

  const getAgeSpecificStyles = () => {
    const baseStyles = 'transition-all duration-300';
    
    switch (ageGroup) {
      case 'teen':
        return cn(
          baseStyles,
          'rounded-3xl border-0 shadow-lg bg-gradient-to-br',
          priority === 'high' && 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20',
          priority === 'medium' && 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20',
          priority === 'low' && 'from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20',
          interactive && 'hover:shadow-xl hover:scale-[1.02] cursor-pointer',
          'backdrop-blur-sm',
          className
        );
      
      case 'young-adult':
        return cn(
          baseStyles,
          'rounded-lg border border-border/50 shadow-sm',
          'bg-card/80 backdrop-blur-sm',
          interactive && 'hover:shadow-md hover:border-border cursor-pointer',
          className
        );
      
      case 'senior':
        return cn(
          baseStyles,
          'rounded-xl border-2 border-border shadow-md',
          'bg-card',
          'p-2',
          interactive && 'hover:shadow-lg hover:border-primary/50 cursor-pointer',
          className
        );
      
      default:
        return cn(baseStyles, className);
    }
  };

  const getTitleStyles = () => {
    switch (ageGroup) {
      case 'teen':
        return 'text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent';
      case 'young-adult':
        return 'text-lg font-semibold text-foreground';
      case 'senior':
        return 'text-2xl font-bold text-foreground';
      default:
        return 'text-lg font-semibold';
    }
  };

  const getDescriptionStyles = () => {
    switch (ageGroup) {
      case 'teen':
        return 'text-sm text-muted-foreground';
      case 'young-adult':
        return 'text-sm text-muted-foreground';
      case 'senior':
        return 'text-lg text-muted-foreground leading-relaxed';
      default:
        return 'text-sm text-muted-foreground';
    }
  };

  const getContentPadding = () => {
    switch (ageGroup) {
      case 'teen':
        return 'p-6';
      case 'young-adult':
        return 'p-4';
      case 'senior':
        return 'p-6';
      default:
        return 'p-4';
    }
  };

  return (
    <Card className={getAgeSpecificStyles()}>
      {(title || description) && (
        <CardHeader className={ageGroup === 'senior' ? 'pb-4' : undefined}>
          {title && (
            <CardTitle className={getTitleStyles()}>
              {title}
            </CardTitle>
          )}
          {description && (
            <CardDescription className={getDescriptionStyles()}>
              {description}
            </CardDescription>
          )}
        </CardHeader>
      )}
      
      <CardContent className={cn(getContentPadding(), !title && !description && 'pt-6')}>
        {children}
      </CardContent>
      
      {footer && (
        <CardFooter className={ageGroup === 'senior' ? 'pt-4' : undefined}>
          {footer}
        </CardFooter>
      )}
    </Card>
  );
};