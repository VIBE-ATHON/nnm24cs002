import { AgeGroup } from '../types';

export interface AgeTheme {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
  };
  typography: {
    fontFamily: string;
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
    lineHeight: {
      tight: string;
      normal: string;
      relaxed: string;
    };
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
  };
  borderRadius: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  animations: {
    duration: {
      fast: string;
      normal: string;
      slow: string;
    };
    easing: {
      ease: string;
      easeIn: string;
      easeOut: string;
      easeInOut: string;
    };
  };
}

export const getAgeTheme = (ageGroup: AgeGroup, isDark: boolean = false): AgeTheme => {
  const baseTheme: AgeTheme = {
    colors: {
      primary: '',
      secondary: '',
      accent: '',
      background: '',
      surface: '',
      text: '',
      textSecondary: '',
      border: '',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444'
    },
    typography: {
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem'
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700'
      },
      lineHeight: {
        tight: '1.25',
        normal: '1.5',
        relaxed: '1.75'
      }
    },
    spacing: {
      xs: '0.5rem',
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem',
      xl: '3rem',
      '2xl': '4rem'
    },
    borderRadius: {
      none: '0',
      sm: '0.25rem',
      md: '0.5rem',
      lg: '1rem',
      xl: '1.5rem',
      full: '9999px'
    },
    shadows: {
      sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
      xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
    },
    animations: {
      duration: {
        fast: '150ms',
        normal: '300ms',
        slow: '500ms'
      },
      easing: {
        ease: 'ease',
        easeIn: 'ease-in',
        easeOut: 'ease-out',
        easeInOut: 'ease-in-out'
      }
    }
  };

  switch (ageGroup) {
    case 'teen':
      return {
        ...baseTheme,
        colors: {
          ...baseTheme.colors,
          primary: isDark ? '#8B5CF6' : '#7C3AED',
          secondary: isDark ? '#EC4899' : '#DB2777',
          accent: isDark ? '#06B6D4' : '#0891B2',
          background: isDark ? '#0F0F23' : '#FAFBFF',
          surface: isDark ? '#1E1B4B' : '#FFFFFF',
          text: isDark ? '#F1F5F9' : '#1E1B4B',
          textSecondary: isDark ? '#94A3B8' : '#64748B',
          border: isDark ? '#374151' : '#E2E8F0'
        },
        borderRadius: {
          none: '0',
          sm: '0.75rem',
          md: '1rem',
          lg: '1.5rem',
          xl: '2rem',
          full: '9999px'
        },
        shadows: {
          sm: '0 2px 4px 0 rgb(139 92 246 / 0.1)',
          md: '0 8px 16px -4px rgb(139 92 246 / 0.2)',
          lg: '0 16px 32px -8px rgb(139 92 246 / 0.3)',
          xl: '0 24px 48px -12px rgb(139 92 246 / 0.4)'
        },
        animations: {
          duration: {
            fast: '200ms',
            normal: '400ms',
            slow: '600ms'
          },
          easing: {
            ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
            easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
            easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
            easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)'
          }
        }
      };

    case 'young-adult':
      return {
        ...baseTheme,
        colors: {
          ...baseTheme.colors,
          primary: isDark ? '#3B82F6' : '#2563EB',
          secondary: isDark ? '#6B7280' : '#4B5563',
          accent: isDark ? '#10B981' : '#059669',
          background: isDark ? '#0F172A' : '#FFFFFF',
          surface: isDark ? '#1E293B' : '#F8FAFC',
          text: isDark ? '#F8FAFC' : '#0F172A',
          textSecondary: isDark ? '#94A3B8' : '#64748B',
          border: isDark ? '#334155' : '#E2E8F0'
        },
        borderRadius: {
          none: '0',
          sm: '0.25rem',
          md: '0.375rem',
          lg: '0.5rem',
          xl: '0.75rem',
          full: '9999px'
        },
        shadows: {
          sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
          md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
          xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
        },
        animations: {
          duration: {
            fast: '150ms',
            normal: '250ms',
            slow: '350ms'
          },
          easing: {
            ease: 'ease',
            easeIn: 'ease-in',
            easeOut: 'ease-out',
            easeInOut: 'ease-in-out'
          }
        }
      };

    case 'senior':
      return {
        ...baseTheme,
        colors: {
          ...baseTheme.colors,
          primary: isDark ? '#059669' : '#047857',
          secondary: isDark ? '#7C2D12' : '#92400E',
          accent: isDark ? '#DC2626' : '#B91C1C',
          background: isDark ? '#1F2937' : '#FFFFFF',
          surface: isDark ? '#374151' : '#F9FAFB',
          text: isDark ? '#F9FAFB' : '#1F2937',
          textSecondary: isDark ? '#D1D5DB' : '#4B5563',
          border: isDark ? '#4B5563' : '#D1D5DB'
        },
        typography: {
          fontFamily: 'Georgia, serif',
          fontSize: {
            xs: '1rem',
            sm: '1.125rem',
            base: '1.25rem',
            lg: '1.5rem',
            xl: '1.75rem',
            '2xl': '2rem',
            '3xl': '2.5rem'
          },
          fontWeight: {
            normal: '400',
            medium: '500',
            semibold: '600',
            bold: '700'
          },
          lineHeight: {
            tight: '1.4',
            normal: '1.6',
            relaxed: '1.8'
          }
        },
        spacing: {
          xs: '0.75rem',
          sm: '1.25rem',
          md: '2rem',
          lg: '2.5rem',
          xl: '3.5rem',
          '2xl': '4.5rem'
        },
        borderRadius: {
          none: '0',
          sm: '0.5rem',
          md: '0.75rem',
          lg: '1rem',
          xl: '1.25rem',
          full: '9999px'
        },
        shadows: {
          sm: '0 2px 4px 0 rgb(0 0 0 / 0.1)',
          md: '0 6px 12px -2px rgb(0 0 0 / 0.15)',
          lg: '0 12px 24px -4px rgb(0 0 0 / 0.2)',
          xl: '0 24px 48px -8px rgb(0 0 0 / 0.25)'
        },
        animations: {
          duration: {
            fast: '300ms',
            normal: '500ms',
            slow: '800ms'
          },
          easing: {
            ease: 'ease',
            easeIn: 'ease-in',
            easeOut: 'ease-out',
            easeInOut: 'ease-in-out'
          }
        }
      };

    default:
      return baseTheme;
  }
};

export const applyThemeToDOM = (theme: AgeTheme) => {
  const root = document.documentElement;
  
  // Apply colors
  Object.entries(theme.colors).forEach(([key, value]) => {
    root.style.setProperty(`--color-${key}`, value);
  });
  
  // Apply typography
  Object.entries(theme.typography.fontSize).forEach(([key, value]) => {
    root.style.setProperty(`--font-size-${key}`, value);
  });
  
  Object.entries(theme.typography.fontWeight).forEach(([key, value]) => {
    root.style.setProperty(`--font-weight-${key}`, value);
  });
  
  Object.entries(theme.typography.lineHeight).forEach(([key, value]) => {
    root.style.setProperty(`--line-height-${key}`, value);
  });
  
  // Apply spacing
  Object.entries(theme.spacing).forEach(([key, value]) => {
    root.style.setProperty(`--spacing-${key}`, value);
  });
  
  // Apply border radius
  Object.entries(theme.borderRadius).forEach(([key, value]) => {
    root.style.setProperty(`--border-radius-${key}`, value);
  });
  
  // Apply shadows
  Object.entries(theme.shadows).forEach(([key, value]) => {
    root.style.setProperty(`--shadow-${key}`, value);
  });
  
  // Apply animations
  Object.entries(theme.animations.duration).forEach(([key, value]) => {
    root.style.setProperty(`--duration-${key}`, value);
  });
  
  Object.entries(theme.animations.easing).forEach(([key, value]) => {
    root.style.setProperty(`--easing-${key}`, value);
  });
  
  // Apply font family
  root.style.setProperty('--font-family', theme.typography.fontFamily);
};