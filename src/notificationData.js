import AnuragPathak from './assets/Photos/Anurag_Pathak.jpg';

export const initialNotifications = [
  {
    id: 1,
    user: 'Sarthak Gholap',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOsNw5694zaiRU2LOmWGjaONHdk0OSX6JqUQ&s',
    message: 'Hii, I am sarthak gholap!',
    timestamp: '2 mins ago',
    isRead: false,
    type: 'comment',
    date: 'today'
  },
  {
    id: 2,
    user: 'Anurag Pathak',
    avatar: AnuragPathak,
    message: 'Suraj Datir is coming to meet you!',
    timestamp: '27 mins ago',
    isRead: false,
    type: 'comment',
    date: 'today'
  },
  {
    id: 3,
    user: 'Steve Jobs',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGIuaH9X322KLftwigUz-r-lQ4CP62Yltlaw&s',
    message: 'I have an offer for Anurag pathak',
    timestamp: '4hrs ago',
    isRead: true,
    type: 'like',
    date: 'today'
  },
  {
    id: 4,
    user: 'stephen hawking',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSdS9Fm7nDQm0oIwXSVzcLHqeGMtdgIG1aJw&s',
    message: 'I am paticipating in todays marathon, are you too?',
    timestamp: '8hrs ago',
    isRead: true,
    type: 'like',
    date: 'today'
  },
  {
    id: 5,
    user: 'Shah Rukh Khan',
    avatar: 'https://media1.tenor.com/m/jG_DrbYdoQkAAAAd/hakla-shah-rukh-khan.gif',
    message: 'Heyooo, remove my hakla gif from your profile!!',
    timestamp: '1 day ago',
    isRead: true,
    type: 'comment',
    date: 'yesterday'
  },
  {
    id: 6,
    user: 'Ranu Mandal',
    avatar: 'https://preview.redd.it/e9bwutvym3z31.jpg?width=640&crop=smart&auto=webp&s=d1f6fad2e48ce4098ee60396fb9a06b4c16289cc',
    message: 'started following you',
    timestamp: '2 days ago',
    isRead: true,
    type: 'follow',
    date: 'yesterday'
  }
];

// Utility functions for data manipulation
export const formatDate = (date) => {
  return date.charAt(0).toUpperCase() + date.slice(1);
};

export const groupNotificationsByDate = (notifications) => {
  return notifications.reduce((groups, notification) => {
    const date = notification.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(notification);
    return groups;
  }, {});
};

export const getUnreadCount = (notifications) => {
  return notifications.filter(n => !n.isRead).length;
};