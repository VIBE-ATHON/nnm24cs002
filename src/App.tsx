import React, { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Navigation } from './components/layout/Navigation';
import { Dashboard } from './components/dashboard/Dashboard';
import { SkillDiscovery } from './components/skills/SkillDiscovery';
import { ChatInterface } from './components/chat/ChatInterface';
import { LifeMap } from './components/lifemap/LifeMap';
import { Schedule } from './components/schedule/Schedule';
import { Journal } from './components/journal/Journal';
import { Settings } from './components/settings/Settings';
import { SignInForm } from './components/auth/SignInForm';
import { useAuth } from './contexts/AuthContext';
import { useTheme } from './contexts/ThemeContext';
import { cn } from './lib/utils';

const queryClient = new QueryClient();

const AppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const { ageGroup } = useTheme();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <SignInForm />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onPageChange={setCurrentPage} />;
      case 'discover':
        return <SkillDiscovery onPageChange={setCurrentPage} />;
      case 'chat':
        return <ChatInterface />;
      case 'life-map':
        return <LifeMap onPageChange={setCurrentPage} />;
      case 'schedule':
        return <Schedule onPageChange={setCurrentPage} />;
      case 'journal':
        return <Journal onPageChange={setCurrentPage} />;
      case 'settings':
        return <Settings onPageChange={setCurrentPage} />;
      default:
        return <Dashboard onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className={cn(
      'min-h-screen bg-background',
      `age-${ageGroup}`,
      'transition-all duration-300'
    )}>
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <main className={cn(
        'lg:pl-80',
        'min-h-screen'
      )}>
        <div className="lg:hidden">
          {/* Mobile header spacer */}
          <div className="h-16" />
        </div>
        {renderCurrentPage()}
      </main>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <ThemeProvider>
          <Toaster />
          <AppContent />
        </ThemeProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;