import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { AgeAdaptiveCard } from '../ui/age-adaptive-card';
import { AgeAdaptiveButton } from '../ui/age-adaptive-button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff,
  UserPlus,
  LogIn
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { getAgeGroup } from '../../utils/mockData';

export const SignInForm: React.FC = () => {
  const { login, register } = useAuth();
  const { ageGroup, setAgeGroup } = useTheme();
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    age: 25
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isSignUp) {
        const userAgeGroup = getAgeGroup(formData.age);
        setAgeGroup(userAgeGroup);
        await register({
          ...formData,
          ageGroup: userAgeGroup
        });
      } else {
        await login(formData.email, formData.password);
      }
    } catch (error) {
      console.error('Authentication error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const demoUsers = [
    { email: 'alex@example.com', name: 'Alex Chen (Teen)', age: 16 },
    { email: 'maria@example.com', name: 'Maria Rodriguez (Young Adult)', age: 28 },
    { email: 'robert@example.com', name: 'Robert Johnson (Senior)', age: 65 }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            SkillSwap
          </h1>
          <p className="text-muted-foreground">
            Connect, Learn, and Share Skills Across Generations
          </p>
        </div>

        {/* Main Form */}
        <AgeAdaptiveCard className="p-6">
          <div className="space-y-6">
            <div className="text-center">
              <h2 className={cn(
                'font-semibold',
                ageGroup === 'senior' && 'text-2xl'
              )}>
                {isSignUp ? 'Create Account' : 'Welcome Back'}
              </h2>
              <p className={cn(
                'text-sm text-muted-foreground mt-1',
                ageGroup === 'senior' && 'text-base'
              )}>
                {isSignUp ? 'Join the learning community' : 'Sign in to your account'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div className="space-y-2">
                  <Label htmlFor="name" className={ageGroup === 'senior' ? 'text-lg' : undefined}>
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    required
                    className={cn(
                      ageGroup === 'teen' && 'rounded-full py-3',
                      ageGroup === 'senior' && 'py-4 text-lg rounded-xl'
                    )}
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className={ageGroup === 'senior' ? 'text-lg' : undefined}>
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className={cn(
                    'absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground',
                    ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'
                  )} />
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="Enter your email"
                    required
                    className={cn(
                      'pl-10',
                      ageGroup === 'teen' && 'rounded-full py-3',
                      ageGroup === 'senior' && 'py-4 text-lg rounded-xl pl-14'
                    )}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className={ageGroup === 'senior' ? 'text-lg' : undefined}>
                  Password
                </Label>
                <div className="relative">
                  <Lock className={cn(
                    'absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground',
                    ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'
                  )} />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="Enter your password"
                    required
                    className={cn(
                      'pl-10 pr-10',
                      ageGroup === 'teen' && 'rounded-full py-3',
                      ageGroup === 'senior' && 'py-4 text-lg rounded-xl pl-14 pr-14'
                    )}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              {isSignUp && (
                <div className="space-y-2">
                  <Label htmlFor="age" className={ageGroup === 'senior' ? 'text-lg' : undefined}>
                    Age
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    min="13"
                    max="120"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', parseInt(e.target.value) || 25)}
                    placeholder="Enter your age"
                    required
                    className={cn(
                      ageGroup === 'teen' && 'rounded-full py-3',
                      ageGroup === 'senior' && 'py-4 text-lg rounded-xl'
                    )}
                  />
                  <p className={cn(
                    'text-xs text-muted-foreground',
                    ageGroup === 'senior' && 'text-sm'
                  )}>
                    This helps us customize your experience
                  </p>
                </div>
              )}

              <AgeAdaptiveButton
                type="submit"
                disabled={isLoading}
                className="w-full"
                icon={isSignUp ? <UserPlus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
              >
                {isLoading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
              </AgeAdaptiveButton>
            </form>

            <div className="text-center">
              <Button
                variant="link"
                onClick={() => setIsSignUp(!isSignUp)}
                className={ageGroup === 'senior' ? 'text-lg' : undefined}
              >
                {isSignUp ? 'Already have an account? Sign in' : 'Need an account? Sign up'}
              </Button>
            </div>
          </div>
        </AgeAdaptiveCard>

        {/* Demo Users */}
        <AgeAdaptiveCard className="p-4">
          <div className="space-y-3">
            <h3 className={cn(
              'font-medium text-center',
              ageGroup === 'senior' && 'text-lg'
            )}>
              Try Demo Accounts
            </h3>
            <div className="space-y-2">
              {demoUsers.map((demoUser) => (
                <Button
                  key={demoUser.email}
                  variant="outline"
                  onClick={() => {
                    setFormData({
                      ...formData,
                      email: demoUser.email,
                      password: 'demo123'
                    });
                  }}
                  className={cn(
                    'w-full justify-start text-left',
                    ageGroup === 'senior' && 'py-3 text-base'
                  )}
                >
                  <div>
                    <div className="font-medium">{demoUser.name}</div>
                    <div className="text-xs text-muted-foreground">{demoUser.email}</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </AgeAdaptiveCard>
      </div>
    </div>
  );
};