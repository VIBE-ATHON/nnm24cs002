// Core Types for Skill Swap App

export type AgeGroup = 'teen' | 'young-adult' | 'senior';

export interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  ageGroup: AgeGroup;
  avatar?: string;
  bio?: string;
  location?: string;
  tokens: number;
  skills: Skill[];
  createdAt: Date;
  lastActive: Date;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  fontSize: 'small' | 'medium' | 'large';
  voiceEnabled: boolean;
  notificationsEnabled: boolean;
  accessibilityMode: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  description: string;
  isTeaching: boolean;
  isLearning: boolean;
  tokensPerHour: number;
}

export interface Chat {
  id: string;
  participants: string[];
  messages: Message[];
  lastMessage?: Message;
  isActive: boolean;
  createdAt: Date;
  swapId?: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  content: string;
  type: 'text' | 'image' | 'file' | 'voice';
  timestamp: Date;
  isRead: boolean;
  reactions?: Reaction[];
}

export interface Reaction {
  emoji: string;
  userId: string;
}

export interface SkillSwap {
  id: string;
  teacherId: string;
  learnerId: string;
  skill: Skill;
  status: 'pending' | 'accepted' | 'in-progress' | 'completed' | 'cancelled';
  scheduledAt?: Date;
  duration: number; // in minutes
  tokensAmount: number;
  location?: string;
  notes?: string;
  createdAt: Date;
}

export interface Token {
  id: string;
  userId: string;
  amount: number;
  type: 'earned' | 'spent' | 'bonus';
  description: string;
  swapId?: string;
  timestamp: Date;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'chat' | 'swap' | 'system' | 'reminder';
  isRead: boolean;
  actionUrl?: string;
  createdAt: Date;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  organizerId: string;
  participants: string[];
  scheduledAt: Date;
  duration: number;
  location?: string;
  isVirtual: boolean;
  skills: string[];
  maxParticipants?: number;
}

export interface JournalEntry {
  id: string;
  userId: string;
  swapId: string;
  title: string;
  content: string;
  skills: string[];
  rating: number;
  photos?: string[];
  createdAt: Date;
}

export interface LifeMapNode {
  id: string;
  userId: string;
  lat: number;
  lng: number;
  skill: string;
  type: 'teaching' | 'learning' | 'completed';
  timestamp: Date;
}

// Theme Configuration
export interface ThemeConfig {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
  };
  typography: {
    fontSize: {
      xs: string;
      sm: string;
      base: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
    };
    fontWeight: {
      normal: string;
      medium: string;
      semibold: string;
      bold: string;
    };
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  borderRadius: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}