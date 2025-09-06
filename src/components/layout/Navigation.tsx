import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { AgeAdaptiveButton } from '../ui/age-adaptive-button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { 
  MessageCircle, 
  Calendar, 
  MapPin, 
  BookOpen, 
  Coins, 
  Settings, 
  Menu,
  Home,
  Users,
  Bell,
  Sun,
  Moon
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const { user, logout } = useAuth();
  const { ageGroup, isDark, toggleDarkMode } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'discover', label: 'Discover', icon: Users },
    { id: 'chat', label: 'Messages', icon: MessageCircle },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'life-map', label: 'Life Map', icon: MapPin },
    { id: 'journal', label: 'Journal', icon: BookOpen },
  ];

  const getNavItemStyles = (isActive: boolean) => {
    const baseStyles = 'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200';
    
    switch (ageGroup) {
      case 'teen':
        return cn(
          baseStyles,
          'rounded-2xl px-6 py-4',
          isActive 
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105' 
            : 'hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 dark:hover:from-purple-900/30 dark:hover:to-pink-900/30 hover:scale-102'
        );
      
      case 'young-adult':
        return cn(
          baseStyles,
          'rounded-md',
          isActive 
            ? 'bg-primary text-primary-foreground shadow-sm' 
            : 'hover:bg-accent hover:text-accent-foreground'
        );
      
      case 'senior':
        return cn(
          baseStyles,
          'rounded-xl px-6 py-5 text-lg font-medium border-2',
          isActive 
            ? 'bg-primary text-primary-foreground border-primary shadow-md' 
            : 'border-transparent hover:border-primary/30 hover:bg-accent'
        );
      
      default:
        return cn(baseStyles, isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-accent');
    }
  };

  const getIconSize = () => {
    switch (ageGroup) {
      case 'teen':
        return 'w-6 h-6';
      case 'young-adult':
        return 'w-5 h-5';
      case 'senior':
        return 'w-7 h-7';
      default:
        return 'w-5 h-5';
    }
  };

  const getTextSize = () => {
    switch (ageGroup) {
      case 'teen':
        return 'text-base font-semibold';
      case 'young-adult':
        return 'text-sm font-medium';
      case 'senior':
        return 'text-lg font-semibold';
      default:
        return 'text-sm font-medium';
    }
  };

  const NavContent = () => (
    <div className="flex flex-col h-full">
      {/* User Profile Section */}
      <div className={cn(
        'flex items-center gap-4 p-6 border-b border-border',
        ageGroup === 'senior' && 'p-8'
      )}>
        <Avatar className={ageGroup === 'senior' ? 'w-16 h-16' : 'w-12 h-12'}>
          <AvatarImage src={user?.avatar} />
          <AvatarFallback className="text-lg">
            {user?.name?.charAt(0) || '?'}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className={cn(
            'font-semibold truncate',
            ageGroup === 'senior' ? 'text-xl' : 'text-base'
          )}>
            {user?.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="secondary" className={ageGroup === 'senior' ? 'text-sm px-3 py-1' : 'text-xs'}>
              {user?.ageGroup === 'teen' ? '👶 Teen' : 
               user?.ageGroup === 'young-adult' ? '🧑 Young Adult' : 
               '👵 Senior'}
            </Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Coins className="w-4 h-4" />
              <span className={ageGroup === 'senior' ? 'text-base font-medium' : 'text-sm'}>
                {user?.tokens || 0}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => {
                onPageChange(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={getNavItemStyles(isActive)}
            >
              <Icon className={getIconSize()} />
              <span className={getTextSize()}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-border space-y-2">
        <Button
          variant="ghost"
          onClick={toggleDarkMode}
          className={cn(
            'w-full justify-start gap-3',
            ageGroup === 'senior' && 'h-12 text-lg px-6'
          )}
        >
          {isDark ? <Sun className={getIconSize()} /> : <Moon className={getIconSize()} />}
          <span className={getTextSize()}>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </Button>
        
        <Button
          variant="ghost"
          onClick={() => onPageChange('settings')}
          className={cn(
            'w-full justify-start gap-3',
            ageGroup === 'senior' && 'h-12 text-lg px-6'
          )}
        >
          <Settings className={getIconSize()} />
          <span className={getTextSize()}>Settings</span>
        </Button>
        
        <AgeAdaptiveButton
          variant="outline"
          onClick={logout}
          className="w-full"
        >
          Sign Out
        </AgeAdaptiveButton>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden lg:flex lg:w-80 lg:flex-col lg:fixed lg:inset-y-0 lg:z-50 lg:bg-card lg:border-r lg:border-border">
        <NavContent />
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between p-4 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback>{user?.name?.charAt(0) || '?'}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="font-semibold text-sm">{user?.name}</h2>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Coins className="w-3 h-3" />
                <span>{user?.tokens || 0}</span>
              </div>
            </div>
          </div>
          
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-80">
              <NavContent />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </>
  );
};