import React from 'react';
import { Button, ButtonProps } from './button';
import { useTheme } from '../../contexts/ThemeContext';
import { cn } from '../../lib/utils';

interface AgeAdaptiveButtonProps extends ButtonProps {
  ageVariant?: 'teen' | 'young-adult' | 'senior';
  icon?: React.ReactNode;
  showIcon?: boolean;
}

export const AgeAdaptiveButton: React.FC<AgeAdaptiveButtonProps> = ({
  children,
  className,
  ageVariant,
  icon,
  showIcon = true,
  ...props
}) => {
  const { ageGroup } = useTheme();
  const currentAgeGroup = ageVariant || ageGroup;

  const getAgeSpecificStyles = () => {
    switch (currentAgeGroup) {
      case 'teen':
        return cn(
          'rounded-2xl px-6 py-3 text-base font-semibold',
          'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
          'transform transition-all duration-300 hover:scale-105 hover:shadow-lg',
          'active:scale-95',
          className
        );
      
      case 'young-adult':
        return cn(
          'rounded-md px-4 py-2 text-sm font-medium',
          'transition-colors duration-200',
          'focus:ring-2 focus:ring-offset-2',
          className
        );
      
      case 'senior':
        return cn(
          'rounded-lg px-8 py-4 text-lg font-semibold',
          'min-h-[3rem] min-w-[8rem]',
          'border-2 border-solid',
          'transition-all duration-300',
          'focus:ring-4 focus:ring-offset-4',
          className
        );
      
      default:
        return className;
    }
  };

  const getIconSize = () => {
    switch (currentAgeGroup) {
      case 'teen':
        return 'w-5 h-5';
      case 'young-adult':
        return 'w-4 h-4';
      case 'senior':
        return 'w-6 h-6';
      default:
        return 'w-4 h-4';
    }
  };

  return (
    <Button
      className={getAgeSpecificStyles()}
      {...props}
    >
      <div className="flex items-center justify-center gap-2">
        {icon && showIcon && (
          <span className={getIconSize()}>{icon}</span>
        )}
        <span>{children}</span>
      </div>
    </Button>
  );
};