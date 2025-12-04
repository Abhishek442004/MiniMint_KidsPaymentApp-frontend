// Utility helper functions

// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

// Format date/time
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};

export const formatTime = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

// Get relative time (e.g., "2 mins ago")
export const getRelativeTime = (date) => {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now - past) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} mins ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  return formatDate(date);
};

// Calculate percentage
export const calculatePercentage = (current, target) => {
  if (target === 0) return 0;
  return Math.min(Math.round((current / target) * 100), 100);
};

// Validate email
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number
export const isValidPhone = (phone) => {
  const phoneRegex = /^\+?[\d\s-()]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

// Generate random ID
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Truncate text
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

// Get emoji for category
export const getCategoryEmoji = (category) => {
  const emojiMap = {
    food: '🍔',
    games: '🎮',
    books: '📚',
    toys: '🧸',
    clothes: '👕',
    sports: '⚽',
    music: '🎵',
    movies: '🎬',
    school: '🏫',
    savings: '💰',
    chores: '🧹',
    reward: '🎁',
    default: '💳',
  };
  return emojiMap[category?.toLowerCase()] || emojiMap.default;
};

// Color classes for different categories
export const getCategoryColor = (category) => {
  const colorMap = {
    food: 'from-orange-400 to-red-500',
    games: 'from-purple-400 to-pink-500',
    books: 'from-blue-400 to-indigo-500',
    toys: 'from-pink-400 to-rose-500',
    clothes: 'from-cyan-400 to-blue-500',
    sports: 'from-green-400 to-emerald-500',
    music: 'from-violet-400 to-purple-500',
    movies: 'from-red-400 to-pink-500',
    school: 'from-yellow-400 to-orange-500',
    savings: 'from-emerald-400 to-green-500',
    chores: 'from-blue-400 to-cyan-500',
    reward: 'from-yellow-400 to-amber-500',
    default: 'from-gray-400 to-gray-500',
  };
  return colorMap[category?.toLowerCase()] || colorMap.default;
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Local storage helpers
export const storage = {
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },
  
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  },
  
  clear: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  },
};