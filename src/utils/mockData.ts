import { User, Skill, Chat, Message, SkillSwap, Token, Notification, Event, JournalEntry, LifeMapNode, AgeGroup } from '../types';

// Helper function to determine age group
export const getAgeGroup = (age: number): AgeGroup => {
  if (age >= 13 && age <= 18) return 'teen';
  if (age >= 19 && age <= 35) return 'young-adult';
  return 'senior';
};

// Mock Skills Data
export const mockSkills: Skill[] = [
  {
    id: '1',
    name: 'Guitar Playing',
    category: 'Music',
    level: 'intermediate',
    description: 'Learn acoustic and electric guitar techniques',
    isTeaching: true,
    isLearning: false,
    tokensPerHour: 25
  },
  {
    id: '2',
    name: 'Web Development',
    category: 'Technology',
    level: 'advanced',
    description: 'HTML, CSS, JavaScript, React development',
    isTeaching: true,
    isLearning: false,
    tokensPerHour: 40
  },
  {
    id: '3',
    name: 'Spanish Language',
    category: 'Languages',
    level: 'expert',
    description: 'Native Spanish speaker offering conversation practice',
    isTeaching: true,
    isLearning: false,
    tokensPerHour: 30
  },
  {
    id: '4',
    name: 'Photography',
    category: 'Arts',
    level: 'intermediate',
    description: 'Portrait and landscape photography techniques',
    isTeaching: false,
    isLearning: true,
    tokensPerHour: 20
  },
  {
    id: '5',
    name: 'Cooking',
    category: 'Life Skills',
    level: 'beginner',
    description: 'Basic cooking techniques and recipes',
    isTeaching: false,
    isLearning: true,
    tokensPerHour: 15
  }
];

// Mock Users Data
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'alex@example.com',
    name: 'Alex Chen',
    age: 16,
    ageGroup: 'teen',
    avatar: '👨‍🎓',
    bio: 'High school student passionate about music and tech!',
    location: 'San Francisco, CA',
    tokens: 150,
    skills: [mockSkills[0], mockSkills[4]],
    createdAt: new Date('2024-01-15'),
    lastActive: new Date(),
    preferences: {
      theme: 'light',
      fontSize: 'medium',
      voiceEnabled: true,
      notificationsEnabled: true,
      accessibilityMode: false
    }
  },
  {
    id: '2',
    email: 'maria@example.com',
    name: 'Maria Rodriguez',
    age: 28,
    ageGroup: 'young-adult',
    avatar: '👩‍💻',
    bio: 'Software engineer and language enthusiast',
    location: 'Austin, TX',
    tokens: 320,
    skills: [mockSkills[1], mockSkills[2]],
    createdAt: new Date('2024-02-01'),
    lastActive: new Date(),
    preferences: {
      theme: 'dark',
      fontSize: 'medium',
      voiceEnabled: false,
      notificationsEnabled: true,
      accessibilityMode: false
    }
  },
  {
    id: '3',
    email: 'robert@example.com',
    name: 'Robert Johnson',
    age: 65,
    ageGroup: 'senior',
    avatar: '👨‍🏫',
    bio: 'Retired teacher, love sharing knowledge and learning new things',
    location: 'Portland, OR',
    tokens: 280,
    skills: [mockSkills[3], mockSkills[4]],
    createdAt: new Date('2024-01-20'),
    lastActive: new Date(),
    preferences: {
      theme: 'light',
      fontSize: 'large',
      voiceEnabled: true,
      notificationsEnabled: true,
      accessibilityMode: true
    }
  }
];

// Mock Messages Data
export const mockMessages: Message[] = [
  {
    id: '1',
    chatId: '1',
    senderId: '1',
    content: 'Hey! Ready for our guitar lesson tomorrow? 🎸',
    type: 'text',
    timestamp: new Date(Date.now() - 3600000),
    isRead: true,
    reactions: [{ emoji: '👍', userId: '2' }]
  },
  {
    id: '2',
    chatId: '1',
    senderId: '2',
    content: 'Absolutely! Should I bring my acoustic or electric guitar?',
    type: 'text',
    timestamp: new Date(Date.now() - 3000000),
    isRead: true
  },
  {
    id: '3',
    chatId: '1',
    senderId: '1',
    content: 'Let\'s start with acoustic - it\'s easier for beginners!',
    type: 'text',
    timestamp: new Date(Date.now() - 1800000),
    isRead: false
  }
];

// Mock Chats Data
export const mockChats: Chat[] = [
  {
    id: '1',
    participants: ['1', '2'],
    messages: mockMessages,
    lastMessage: mockMessages[2],
    isActive: true,
    createdAt: new Date('2024-03-01'),
    swapId: '1'
  }
];

// Mock Skill Swaps Data
export const mockSwaps: SkillSwap[] = [
  {
    id: '1',
    teacherId: '1',
    learnerId: '2',
    skill: mockSkills[0],
    status: 'accepted',
    scheduledAt: new Date(Date.now() + 86400000), // tomorrow
    duration: 60,
    tokensAmount: 25,
    location: 'Virtual',
    notes: 'First guitar lesson - basics',
    createdAt: new Date('2024-03-01')
  }
];

// Mock Tokens Data
export const mockTokens: Token[] = [
  {
    id: '1',
    userId: '1',
    amount: 25,
    type: 'earned',
    description: 'Taught guitar lesson to Maria',
    swapId: '1',
    timestamp: new Date(Date.now() - 86400000)
  },
  {
    id: '2',
    userId: '2',
    amount: -25,
    type: 'spent',
    description: 'Guitar lesson with Alex',
    swapId: '1',
    timestamp: new Date(Date.now() - 86400000)
  }
];

// Mock Notifications Data
export const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '1',
    title: 'New Message',
    message: 'Maria sent you a message about tomorrow\'s lesson',
    type: 'chat',
    isRead: false,
    actionUrl: '/chat/1',
    createdAt: new Date(Date.now() - 1800000)
  },
  {
    id: '2',
    userId: '2',
    title: 'Lesson Reminder',
    message: 'Your guitar lesson with Alex is tomorrow at 3 PM',
    type: 'reminder',
    isRead: false,
    createdAt: new Date(Date.now() - 3600000)
  }
];

// Mock Life Map Nodes
export const mockLifeMapNodes: LifeMapNode[] = [
  {
    id: '1',
    userId: '1',
    lat: 37.7749,
    lng: -122.4194,
    skill: 'Guitar Playing',
    type: 'teaching',
    timestamp: new Date()
  },
  {
    id: '2',
    userId: '2',
    lat: 30.2672,
    lng: -97.7431,
    skill: 'Web Development',
    type: 'teaching',
    timestamp: new Date()
  },
  {
    id: '3',
    userId: '3',
    lat: 45.5152,
    lng: -122.6784,
    skill: 'Photography',
    type: 'learning',
    timestamp: new Date()
  }
];

// Mock Events Data
export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Web Development Workshop',
    description: 'Learn React basics in this hands-on workshop',
    organizerId: '2',
    participants: ['1', '3'],
    scheduledAt: new Date(Date.now() + 172800000), // 2 days from now
    duration: 120,
    location: 'Virtual',
    isVirtual: true,
    skills: ['Web Development', 'JavaScript'],
    maxParticipants: 10
  }
];

// Mock Journal Entries
export const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    userId: '2',
    swapId: '1',
    title: 'First Guitar Lesson',
    content: 'Had an amazing first guitar lesson with Alex! Learned basic chords and finger positioning. Looking forward to the next session.',
    skills: ['Guitar Playing'],
    rating: 5,
    createdAt: new Date(Date.now() - 86400000)
  }
];

// Current user (for demo purposes)
export const currentUser = mockUsers[0];