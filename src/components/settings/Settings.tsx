import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { AgeAdaptiveCard } from '../ui/age-adaptive-card';
import { AgeAdaptiveButton } from '../ui/age-adaptive-button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Accessibility, 
  Globe, 
  Key,
  Trash2,
  Save,
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Smartphone,
  Mail,
  MessageSquare
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface SettingsProps {
  onPageChange: (page: string) => void;
}

export const Settings: React.FC<SettingsProps> = ({ onPageChange }) => {
  const { user, updateUser, logout } = useAuth();
  const { ageGroup, isDark, toggleDarkMode } = useTheme();
  const [activeSection, setActiveSection] = useState('profile');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    location: user?.location || '',
    // Notification settings
    emailNotifications: true,
    pushNotifications: true,
    chatNotifications: true,
    sessionReminders: true,
    // Privacy settings
    profileVisible: true,
    showLocation: true,
    allowMessages: true,
    // Accessibility settings
    largeText: user?.ageGroup === 'senior',
    highContrast: false,
    voiceEnabled: user?.preferences?.voiceEnabled || false,
    // Other settings
    language: 'English'
  });

  const settingSections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'accessibility', label: 'Accessibility', icon: Accessibility },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'account', label: 'Account', icon: Key }
  ];

  const handleSave = () => {
    updateUser({
      name: formData.name,
      bio: formData.bio,
      location: formData.location,
      preferences: {
        ...user?.preferences,
        voiceEnabled: formData.voiceEnabled,
        fontSize: formData.largeText ? 'large' : 'medium',
        accessibilityMode: formData.highContrast
      }
    });
  };

  const handleDeleteAccount = () => {
    if (showDeleteConfirm) {
      logout();
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 5000);
    }
  };

  const renderProfileSection = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar className={ageGroup === 'senior' ? 'w-20 h-20' : 'w-16 h-16'}>
          <AvatarImage src={user?.avatar} />
          <AvatarFallback className="text-xl">{user?.name?.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className={cn('font-semibold', ageGroup === 'senior' && 'text-xl')}>
            {user?.name}
          </h3>
          <Badge variant="secondary">
            {user?.ageGroup === 'teen' ? '👶 Teen' : 
             user?.ageGroup === 'young-adult' ? '🧑 Young Adult' : 
             '👵 Senior'}
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Full Name</Label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={cn(
              ageGroup === 'teen' && 'rounded-full',
              ageGroup === 'senior' && 'py-3 text-lg rounded-xl'
            )}
          />
        </div>

        <div className="space-y-2">
          <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Bio</Label>
          <Textarea
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            placeholder="Tell others about yourself and your skills..."
            className={cn(
              'min-h-[100px]',
              ageGroup === 'teen' && 'rounded-2xl',
              ageGroup === 'senior' && 'text-lg rounded-xl min-h-[120px]'
            )}
          />
        </div>

        <div className="space-y-2">
          <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Location</Label>
          <Input
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="City, State/Country"
            className={cn(
              ageGroup === 'teen' && 'rounded-full',
              ageGroup === 'senior' && 'py-3 text-lg rounded-xl'
            )}
          />
        </div>
      </div>
    </div>
  );

  const renderNotificationsSection = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mail className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Email Notifications</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                Receive updates via email
              </p>
            </div>
          </div>
          <Switch
            checked={formData.emailNotifications}
            onCheckedChange={(checked) => setFormData({ ...formData, emailNotifications: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Smartphone className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Push Notifications</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                Get notified on your device
              </p>
            </div>
          </div>
          <Switch
            checked={formData.pushNotifications}
            onCheckedChange={(checked) => setFormData({ ...formData, pushNotifications: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MessageSquare className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Chat Notifications</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                New message alerts
              </p>
            </div>
          </div>
          <Switch
            checked={formData.chatNotifications}
            onCheckedChange={(checked) => setFormData({ ...formData, chatNotifications: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Session Reminders</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                Upcoming session alerts
              </p>
            </div>
          </div>
          <Switch
            checked={formData.sessionReminders}
            onCheckedChange={(checked) => setFormData({ ...formData, sessionReminders: checked })}
          />
        </div>
      </div>
    </div>
  );

  const renderPrivacySection = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Eye className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Profile Visibility</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                Allow others to find your profile
              </p>
            </div>
          </div>
          <Switch
            checked={formData.profileVisible}
            onCheckedChange={(checked) => setFormData({ ...formData, profileVisible: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Show Location</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                Display your city on profile
              </p>
            </div>
          </div>
          <Switch
            checked={formData.showLocation}
            onCheckedChange={(checked) => setFormData({ ...formData, showLocation: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MessageSquare className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Allow Messages</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                Let others send you messages
              </p>
            </div>
          </div>
          <Switch
            checked={formData.allowMessages}
            onCheckedChange={(checked) => setFormData({ ...formData, allowMessages: checked })}
          />
        </div>
      </div>
    </div>
  );

  const renderAppearanceSection = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isDark ? <Moon className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} /> : <Sun className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />}
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Dark Mode</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                Switch between light and dark themes
              </p>
            </div>
          </div>
          <Switch
            checked={isDark}
            onCheckedChange={toggleDarkMode}
          />
        </div>

        <div className="space-y-3">
          <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Age Group Theme</Label>
          <div className="grid grid-cols-1 gap-3">
            <div className={cn(
              'p-4 border rounded-lg',
              user?.ageGroup === 'teen' && 'border-purple-500 bg-purple-50 dark:bg-purple-950/20'
            )}>
              <div className="flex items-center gap-3">
                <div className="text-2xl">👶</div>
                <div>
                  <div className="font-medium">Teen Theme</div>
                  <div className="text-sm text-muted-foreground">Vibrant colors and playful design</div>
                </div>
              </div>
            </div>
            <div className={cn(
              'p-4 border rounded-lg',
              user?.ageGroup === 'young-adult' && 'border-blue-500 bg-blue-50 dark:bg-blue-950/20'
            )}>
              <div className="flex items-center gap-3">
                <div className="text-2xl">🧑</div>
                <div>
                  <div className="font-medium">Young Adult Theme</div>
                  <div className="text-sm text-muted-foreground">Clean and professional interface</div>
                </div>
              </div>
            </div>
            <div className={cn(
              'p-4 border rounded-lg',
              user?.ageGroup === 'senior' && 'border-green-500 bg-green-50 dark:bg-green-950/20'
            )}>
              <div className="flex items-center gap-3">
                <div className="text-2xl">👵</div>
                <div>
                  <div className="font-medium">Senior Theme</div>
                  <div className="text-sm text-muted-foreground">Large text and simplified navigation</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAccessibilitySection = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Accessibility className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Large Text</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                Increase text size for better readability
              </p>
            </div>
          </div>
          <Switch
            checked={formData.largeText}
            onCheckedChange={(checked) => setFormData({ ...formData, largeText: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Eye className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>High Contrast</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                Enhance contrast for better visibility
              </p>
            </div>
          </div>
          <Switch
            checked={formData.highContrast}
            onCheckedChange={(checked) => setFormData({ ...formData, highContrast: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {formData.voiceEnabled ? <Volume2 className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} /> : <VolumeX className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />}
            <div>
              <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Voice Features</Label>
              <p className={cn('text-sm text-muted-foreground', ageGroup === 'senior' && 'text-base')}>
                Enable text-to-speech and voice commands
              </p>
            </div>
          </div>
          <Switch
            checked={formData.voiceEnabled}
            onCheckedChange={(checked) => setFormData({ ...formData, voiceEnabled: checked })}
          />
        </div>
      </div>
    </div>
  );

  const renderLanguageSection = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Language</Label>
          <select
            value={formData.language}
            onChange={(e) => setFormData({ ...formData, language: e.target.value })}
            className={cn(
              'w-full p-3 border border-border rounded-lg bg-background',
              ageGroup === 'teen' && 'rounded-full',
              ageGroup === 'senior' && 'py-4 text-lg rounded-xl'
            )}
          >
            <option value="English">English</option>
            <option value="Spanish">Español</option>
            <option value="French">Français</option>
            <option value="German">Deutsch</option>
            <option value="Chinese">中文</option>
            <option value="Japanese">日本語</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderAccountSection = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label className={ageGroup === 'senior' ? 'text-lg' : undefined}>Change Password</Label>
          <div className="space-y-3">
            <Input
              type="password"
              placeholder="Current password"
              className={cn(
                ageGroup === 'teen' && 'rounded-full',
                ageGroup === 'senior' && 'py-3 text-lg rounded-xl'
              )}
            />
            <Input
              type="password"
              placeholder="New password"
              className={cn(
                ageGroup === 'teen' && 'rounded-full',
                ageGroup === 'senior' && 'py-3 text-lg rounded-xl'
              )}
            />
            <Input
              type="password"
              placeholder="Confirm new password"
              className={cn(
                ageGroup === 'teen' && 'rounded-full',
                ageGroup === 'senior' && 'py-3 text-lg rounded-xl'
              )}
            />
            <AgeAdaptiveButton variant="outline" className="w-full">
              Update Password
            </AgeAdaptiveButton>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <div>
            <Label className={cn('text-red-600', ageGroup === 'senior' ? 'text-lg' : undefined)}>
              Danger Zone
            </Label>
            <p className={cn('text-sm text-muted-foreground mt-1', ageGroup === 'senior' && 'text-base')}>
              These actions cannot be undone
            </p>
          </div>
          
          <AgeAdaptiveButton
            variant="destructive"
            onClick={handleDeleteAccount}
            icon={<Trash2 className="w-4 h-4" />}
            className="w-full"
          >
            {showDeleteConfirm ? 'Click Again to Confirm Delete' : 'Delete Account'}
          </AgeAdaptiveButton>
          
          {showDeleteConfirm && (
            <p className={cn('text-sm text-red-600 text-center', ageGroup === 'senior' && 'text-base')}>
              This will permanently delete your account and all data
            </p>
          )}
        </div>
      </div>
    </div>
  );

  const renderCurrentSection = () => {
    switch (activeSection) {
      case 'profile':
        return renderProfileSection();
      case 'notifications':
        return renderNotificationsSection();
      case 'privacy':
        return renderPrivacySection();
      case 'appearance':
        return renderAppearanceSection();
      case 'accessibility':
        return renderAccessibilitySection();
      case 'language':
        return renderLanguageSection();
      case 'account':
        return renderAccountSection();
      default:
        return renderProfileSection();
    }
  };

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2 mb-8">
        <h1 className={cn(
          'font-bold',
          ageGroup === 'teen' && 'text-3xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent',
          ageGroup === 'young-adult' && 'text-2xl text-foreground',
          ageGroup === 'senior' && 'text-4xl text-foreground'
        )}>
          {ageGroup === 'teen' ? 'Settings & Preferences ⚙️' : 
           ageGroup === 'senior' ? 'Settings' :
           'Account Settings'}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <AgeAdaptiveCard className="p-4">
            <nav className="space-y-2">
              {settingSections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors',
                      ageGroup === 'teen' && 'rounded-2xl px-4 py-3',
                      ageGroup === 'senior' && 'px-4 py-4 text-lg',
                      activeSection === section.id
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent hover:text-accent-foreground'
                    )}
                  >
                    <Icon className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
                    <span>{section.label}</span>
                  </button>
                );
              })}
            </nav>
          </AgeAdaptiveCard>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <AgeAdaptiveCard className="p-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className={cn(
                  'font-semibold',
                  ageGroup === 'senior' && 'text-2xl'
                )}>
                  {settingSections.find(s => s.id === activeSection)?.label}
                </h2>
                {activeSection !== 'account' && (
                  <AgeAdaptiveButton
                    onClick={handleSave}
                    icon={<Save className="w-4 h-4" />}
                  >
                    Save Changes
                  </AgeAdaptiveButton>
                )}
              </div>
              
              <Separator />
              
              {renderCurrentSection()}
            </div>
          </AgeAdaptiveCard>
        </div>
      </div>
    </div>
  );
};