import React, { createContext, useContext, useState, useEffect } from 'react';
import { AgeGroup, ThemeConfig } from '../types';
import { useAuth } from './AuthContext';

interface ThemeContextType {
  ageGroup: AgeGroup;
  themeConfig: ThemeConfig;
  setAgeGroup: (ageGroup: AgeGroup) => void;
  isDark: boolean;
  toggleDarkMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Age-specific theme configurations
const getThemeConfig = (ageGroup: AgeGroup, isDark: boolean): ThemeConfig => {
  const baseConfig = {
    colors: {
      primary: '',
      secondary: '',
      accent: '',
      background: '',
      surface: '',
      text: '',
      textSecondary: ''
    },
    typography: {
      fontSize: {
        xs: '',
        sm: '',
        base: '',
        lg: '',
        xl: '',
        '2xl': '',
        '3xl': ''
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700'
      }
    },
    spacing: {
      xs: '0.5rem',
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem',
      xl: '3rem'
    },
    borderRadius: {
      sm: '0.25rem',
      md: '0.5rem',
      lg: '1rem',
      xl: '1.5rem'
    }
  };

  switch (ageGroup) {
    case 'teen':
      return {
        ...baseConfig,
        colors: {
          primary: isDark ? '#8B5CF6' : '#7C3AED',
          secondary: isDark ? '#EC4899' : '#DB2777',
          accent: isDark ? '#10B981' : '#059669',
          background: isDark ? '#0F172A' : '#F8FAFC',
          surface: isDark ? '#1E293B' : '#FFFFFF',
          text: isDark ? '#F1F5F9' : '#0F172A',
          textSecondary: isDark ? '#94A3B8' : '#64748B'
        },
        typography: {
          fontSize: {
            xs: '0.75rem',
            sm: '0.875rem',
            base: '1rem',
            lg: '1.125rem',
            xl: '1.25rem',
            '2xl': '1.5rem',
            '3xl': '1.875rem'
          },
          fontWeight: baseConfig.typography.fontWeight
        },
        borderRadius: {
          sm: '0.5rem',
          md: '1rem',
          lg: '1.5rem',
          xl: '2rem'
        }
      };

    case 'young-adult':
      return {
        ...baseConfig,
        colors: {
          primary: isDark ? '#3B82F6' : '#2563EB',
          secondary: isDark ? '#6B7280' : '#4B5563',
          accent: isDark ? '#10B981' : '#059669',
          background: isDark ? '#111827' : '#FFFFFF',
          surface: isDark ? '#1F2937' : '#F9FAFB',
          text: isDark ? '#F9FAFB' : '#111827',
          textSecondary: isDark ? '#9CA3AF' : '#6B7280'
        },
        typography: {
          fontSize: {
            xs: '0.75rem',
            sm: '0.875rem',
            base: '1rem',
            lg: '1.125rem',
            xl: '1.25rem',
            '2xl': '1.5rem',
            '3xl': '1.875rem'
          },
          fontWeight: baseConfig.typography.fontWeight
        },
        borderRadius: {
          sm: '0.25rem',
          md: '0.375rem',
          lg: '0.5rem',
          xl: '0.75rem'
        }
      };

    case 'senior':
      return {
        ...baseConfig,
        colors: {
          primary: isDark ? '#059669' : '#047857',
          secondary: isDark ? '#7C2D12' : '#92400E',
          accent: isDark ? '#DC2626' : '#B91C1C',
          background: isDark ? '#1F2937' : '#FFFFFF',
          surface: isDark ? '#374151' : '#F3F4F6',
          text: isDark ? '#F9FAFB' : '#1F2937',
          textSecondary: isDark ? '#D1D5DB' : '#4B5563'
        },
        typography: {
          fontSize: {
            xs: '1rem',
            sm: '1.125rem',
            base: '1.25rem',
            lg: '1.5rem',
            xl: '1.75rem',
            '2xl': '2rem',
            '3xl': '2.5rem'
          },
          fontWeight: baseConfig.typography.fontWeight
        },
        spacing: {
          xs: '0.75rem',
          sm: '1.25rem',
          md: '2rem',
          lg: '2.5rem',
          xl: '3.5rem'
        },
        borderRadius: {
          sm: '0.5rem',
          md: '0.75rem',
          lg: '1rem',
          xl: '1.25rem'
        }
      };

    default:
      return baseConfig;
  }
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('young-adult');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (user) {
      setAgeGroup(user.ageGroup);
      setIsDark(user.preferences.theme === 'dark');
    }
  }, [user]);

  useEffect(() => {
    // Apply CSS custom properties for the current theme
    const themeConfig = getThemeConfig(ageGroup, isDark);
    const root = document.documentElement;
    
    Object.entries(themeConfig.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
    Object.entries(themeConfig.typography.fontSize).forEach(([key, value]) => {
      root.style.setProperty(`--font-size-${key}`, value);
    });
    
    Object.entries(themeConfig.spacing).forEach(([key, value]) => {
      root.style.setProperty(`--spacing-${key}`, value);
    });
    
    Object.entries(themeConfig.borderRadius).forEach(([key, value]) => {
      root.style.setProperty(`--border-radius-${key}`, value);
    });

    // Update body class for age group
    document.body.className = `age-${ageGroup} ${isDark ? 'dark' : 'light'}`;
  }, [ageGroup, isDark]);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  const themeConfig = getThemeConfig(ageGroup, isDark);

  const value = {
    ageGroup,
    themeConfig,
    setAgeGroup,
    isDark,
    toggleDarkMode
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};