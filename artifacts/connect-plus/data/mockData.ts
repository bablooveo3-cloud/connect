export interface MockUser {
  id: string;
  name: string;
  age: number;
  photoKey: string;
  gender: string;
  pronouns: string;
  bio: string;
  interests: string[];
  goals: string[];
  distance: number;
  isOnline: boolean;
  isVerified: boolean;
  lastActive: string;
}

export interface MockMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface MockConversation {
  id: string;
  user: MockUser;
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
  messages: MockMessage[];
}

export interface MockPost {
  id: string;
  user: MockUser;
  content: string;
  photoKey?: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  timestamp: string;
}

export const MOCK_USERS: MockUser[] = [
  {
    id: "1",
    name: "Jordan",
    age: 24,
    photoKey: "placeholder_1",
    gender: "Non-binary",
    pronouns: "they/them",
    bio: "Coffee shop philosopher. Dog parent. Making art whenever I can.",
    interests: ["Photography", "Hiking", "Coffee", "Dogs", "Art"],
    goals: ["Dating", "Friendship"],
    distance: 0.8,
    isOnline: true,
    isVerified: true,
    lastActive: "now",
  },
  {
    id: "2",
    name: "Sam",
    age: 28,
    photoKey: "placeholder_2",
    gender: "Trans Woman",
    pronouns: "she/her",
    bio: "Software engineer by day, DJ by night. NYC transplant finding my footing.",
    interests: ["Music", "Tech", "Dancing", "Travel", "Gaming"],
    goals: ["Dating", "Chat"],
    distance: 1.2,
    isOnline: true,
    isVerified: true,
    lastActive: "now",
  },
  {
    id: "3",
    name: "River",
    age: 22,
    photoKey: "placeholder_3",
    gender: "Genderfluid",
    pronouns: "any",
    bio: "Visual artist and activist. I believe in radical kindness.",
    interests: ["Art", "Activism", "Cinema", "Fashion", "Music"],
    goals: ["Friendship", "Networking"],
    distance: 2.1,
    isOnline: false,
    isVerified: false,
    lastActive: "30m ago",
  },
  {
    id: "4",
    name: "Casey",
    age: 31,
    photoKey: "placeholder_1",
    gender: "Gay Man",
    pronouns: "he/him",
    bio: "Chef and food blogger. Brunch is a religion and I'm the high priest.",
    interests: ["Food", "Cooking", "Travel", "Wine", "Fitness"],
    goals: ["Dating", "Casual"],
    distance: 3.5,
    isOnline: true,
    isVerified: true,
    lastActive: "now",
  },
  {
    id: "5",
    name: "Morgan",
    age: 26,
    photoKey: "placeholder_2",
    gender: "Bisexual",
    pronouns: "she/they",
    bio: "Writer, reader, overthinker. Probably listening to Mitski right now.",
    interests: ["Books", "Music", "Writing", "Movies", "Coffee"],
    goals: ["Dating", "Friendship"],
    distance: 4.0,
    isOnline: false,
    isVerified: true,
    lastActive: "1h ago",
  },
  {
    id: "6",
    name: "Quinn",
    age: 29,
    photoKey: "placeholder_3",
    gender: "Queer",
    pronouns: "he/him",
    bio: "Yoga instructor and meditation teacher. Here for genuine connections.",
    interests: ["Yoga", "Meditation", "Nature", "Travel", "Wellness"],
    goals: ["Friendship", "Dating"],
    distance: 5.3,
    isOnline: true,
    isVerified: false,
    lastActive: "now",
  },
  {
    id: "7",
    name: "Avery",
    age: 25,
    photoKey: "placeholder_1",
    gender: "Lesbian",
    pronouns: "she/her",
    bio: "Veterinarian student. Animal lover. Weekend hiker.",
    interests: ["Animals", "Hiking", "Science", "Gaming", "Cooking"],
    goals: ["Dating"],
    distance: 6.8,
    isOnline: false,
    isVerified: true,
    lastActive: "2h ago",
  },
  {
    id: "8",
    name: "Blake",
    age: 33,
    photoKey: "placeholder_2",
    gender: "Trans Man",
    pronouns: "he/him",
    bio: "Architect. Minimalist. Obsessed with good design and better coffee.",
    interests: ["Design", "Architecture", "Photography", "Coffee", "Cycling"],
    goals: ["Dating", "Networking"],
    distance: 8.2,
    isOnline: true,
    isVerified: true,
    lastActive: "now",
  },
];

export const MOCK_CONVERSATIONS: MockConversation[] = [
  {
    id: "conv-1",
    user: MOCK_USERS[0],
    lastMessage: "Would love to go on a photo walk sometime!",
    lastMessageTime: "2m ago",
    unread: 2,
    messages: [
      { id: "m1", senderId: "1", content: "Hey! I noticed you like photography too", timestamp: "5m ago", isRead: true },
      { id: "m2", senderId: "1", content: "Would love to go on a photo walk sometime!", timestamp: "2m ago", isRead: false },
    ],
  },
  {
    id: "conv-2",
    user: MOCK_USERS[1],
    lastMessage: "That sounds so fun, I'm in!",
    lastMessageTime: "1h ago",
    unread: 0,
    messages: [
      { id: "m3", senderId: "me", content: "Do you want to grab coffee this weekend?", timestamp: "2h ago", isRead: true },
      { id: "m4", senderId: "2", content: "That sounds so fun, I'm in!", timestamp: "1h ago", isRead: true },
    ],
  },
  {
    id: "conv-3",
    user: MOCK_USERS[3],
    lastMessage: "I just made the most incredible pasta",
    lastMessageTime: "3h ago",
    unread: 1,
    messages: [
      { id: "m5", senderId: "4", content: "I just made the most incredible pasta", timestamp: "3h ago", isRead: false },
    ],
  },
  {
    id: "conv-4",
    user: MOCK_USERS[4],
    lastMessage: "What are you reading lately?",
    lastMessageTime: "Yesterday",
    unread: 0,
    messages: [
      { id: "m6", senderId: "me", content: "You recommended that book last week and I finished it!", timestamp: "Yesterday", isRead: true },
      { id: "m7", senderId: "5", content: "What are you reading lately?", timestamp: "Yesterday", isRead: true },
    ],
  },
];

export const MOCK_POSTS: MockPost[] = [
  {
    id: "p1",
    user: MOCK_USERS[1],
    content:
      "Pride month is every month when you live authentically. Sending love to everyone still finding their way. You belong here, exactly as you are.",
    likes: 142,
    comments: 23,
    isLiked: true,
    timestamp: "2h ago",
  },
  {
    id: "p2",
    user: MOCK_USERS[2],
    content:
      "Just finished my latest piece — a tribute to found families. Sometimes the family you choose is the one that saves you.",
    photoKey: "placeholder_3",
    likes: 89,
    comments: 14,
    isLiked: false,
    timestamp: "4h ago",
  },
  {
    id: "p3",
    user: MOCK_USERS[0],
    content: "Golden hour in the city hits different when you're finally comfortable in your own skin.",
    photoKey: "placeholder_1",
    likes: 201,
    comments: 37,
    isLiked: false,
    timestamp: "6h ago",
  },
  {
    id: "p4",
    user: MOCK_USERS[4],
    content:
      "Reminder: you don't have to have your identity figured out completely. It's okay to explore, change your mind, and grow. Identity is a journey, not a destination.",
    likes: 318,
    comments: 52,
    isLiked: true,
    timestamp: "8h ago",
  },
  {
    id: "p5",
    user: MOCK_USERS[5],
    content:
      "Morning practice. There's something about the quiet of early sunrise that reminds me why I started this journey. Grateful for this community.",
    photoKey: "placeholder_2",
    likes: 76,
    comments: 9,
    isLiked: false,
    timestamp: "12h ago",
  },
];

const PHOTOS: Record<string, ReturnType<typeof require>> = {
  placeholder_1: require("../assets/images/placeholder_profile_1.png"),
  placeholder_2: require("../assets/images/placeholder_profile_2.png"),
  placeholder_3: require("../assets/images/placeholder_profile_3.png"),
};

export function getPhotoSource(key: string) {
  return PHOTOS[key] ?? PHOTOS["placeholder_1"];
}
