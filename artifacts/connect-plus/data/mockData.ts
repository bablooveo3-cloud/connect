export type Tribe =
  | "Bear" | "Clean-Cut" | "Daddy" | "Discreet" | "Geek" | "Jock"
  | "Leather" | "Otter" | "Poz" | "Rugged" | "Twink" | "Versatile";

export type BodyType = "Slim" | "Average" | "Athletic" | "Muscular" | "Large" | "Stocky";
export type Position = "Top" | "Bottom" | "Versatile" | "Side" | "Oral Only" | "No Answer";
export type Ethnicity =
  | "Asian" | "Black" | "Latino" | "Middle Eastern" | "Mixed"
  | "Native American" | "South Asian" | "White" | "Other";
export type RelationshipStatus = "Single" | "Dating" | "Open Relationship" | "Partnered" | "Married" | "Complicated";
export type HivStatus = "Negative" | "Negative, On PrEP" | "Positive" | "Positive, Undetectable" | "Prefer not to say";

export interface MockUser {
  id: string;
  name: string;
  age: number;
  photoKey: string;
  photos: string[];
  gender: string;
  pronouns: string;
  bio: string;
  interests: string[];
  goals: string[];
  distance: number;
  isOnline: boolean;
  isVerified: boolean;
  lastActive: string;
  height?: string;
  weight?: string;
  bodyType?: BodyType;
  ethnicity?: Ethnicity;
  position?: Position;
  hivStatus?: HivStatus;
  relationship?: RelationshipStatus;
  tribes?: Tribe[];
  profileViews?: number;
  isFavorited?: boolean;
  isBoosted?: boolean;
}

export interface MockMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  type?: "text" | "photo" | "tap";
  reactions?: string[];
}

export interface MockConversation {
  id: string;
  user: MockUser;
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
  messages: MockMessage[];
  isFavorited?: boolean;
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
    photos: ["placeholder_1", "placeholder_2", "placeholder_3"],
    gender: "Non-binary",
    pronouns: "they/them",
    bio: "Coffee shop philosopher. Dog parent. Making art whenever I can.",
    interests: ["Photography", "Hiking", "Coffee", "Dogs", "Art"],
    goals: ["Dating", "Friendship"],
    distance: 0.8,
    isOnline: true,
    isVerified: true,
    lastActive: "now",
    height: "5'9\"",
    weight: "155 lbs",
    bodyType: "Slim",
    ethnicity: "Mixed",
    position: "Versatile",
    hivStatus: "Negative, On PrEP",
    relationship: "Single",
    tribes: ["Geek", "Clean-Cut"],
    profileViews: 342,
    isBoosted: false,
  },
  {
    id: "2",
    name: "Sam",
    age: 28,
    photoKey: "placeholder_2",
    photos: ["placeholder_2", "placeholder_1"],
    gender: "Trans Woman",
    pronouns: "she/her",
    bio: "Software engineer by day, DJ by night. NYC transplant finding my footing.",
    interests: ["Music", "Tech", "Dancing", "Travel", "Gaming"],
    goals: ["Dating", "Chat"],
    distance: 1.2,
    isOnline: true,
    isVerified: true,
    lastActive: "now",
    height: "5'7\"",
    bodyType: "Athletic",
    ethnicity: "Asian",
    position: "Bottom",
    hivStatus: "Negative, On PrEP",
    relationship: "Single",
    tribes: ["Clean-Cut", "Geek"],
    profileViews: 518,
  },
  {
    id: "3",
    name: "River",
    age: 22,
    photoKey: "placeholder_3",
    photos: ["placeholder_3", "placeholder_2", "placeholder_1"],
    gender: "Genderfluid",
    pronouns: "any",
    bio: "Visual artist and activist. I believe in radical kindness.",
    interests: ["Art", "Activism", "Cinema", "Fashion", "Music"],
    goals: ["Friendship", "Networking"],
    distance: 2.1,
    isOnline: false,
    isVerified: false,
    lastActive: "30m ago",
    height: "5'6\"",
    bodyType: "Slim",
    ethnicity: "Latino",
    position: "No Answer",
    hivStatus: "Prefer not to say",
    relationship: "Single",
    tribes: ["Twink"],
    profileViews: 189,
  },
  {
    id: "4",
    name: "Casey",
    age: 31,
    photoKey: "placeholder_1",
    photos: ["placeholder_1", "placeholder_3"],
    gender: "Gay Man",
    pronouns: "he/him",
    bio: "Chef and food blogger. Brunch is a religion and I'm the high priest.",
    interests: ["Food", "Cooking", "Travel", "Wine", "Fitness"],
    goals: ["Dating", "Casual"],
    distance: 3.5,
    isOnline: true,
    isVerified: true,
    lastActive: "now",
    height: "6'1\"",
    weight: "185 lbs",
    bodyType: "Athletic",
    ethnicity: "White",
    position: "Top",
    hivStatus: "Negative",
    relationship: "Single",
    tribes: ["Jock", "Daddy"],
    profileViews: 721,
    isBoosted: true,
  },
  {
    id: "5",
    name: "Morgan",
    age: 26,
    photoKey: "placeholder_2",
    photos: ["placeholder_2", "placeholder_1", "placeholder_3"],
    gender: "Bisexual",
    pronouns: "she/they",
    bio: "Writer, reader, overthinker. Probably listening to Mitski right now.",
    interests: ["Books", "Music", "Writing", "Movies", "Coffee"],
    goals: ["Dating", "Friendship"],
    distance: 4.0,
    isOnline: false,
    isVerified: true,
    lastActive: "1h ago",
    height: "5'5\"",
    bodyType: "Average",
    ethnicity: "Black",
    position: "Versatile",
    hivStatus: "Negative, On PrEP",
    relationship: "Open Relationship",
    tribes: ["Clean-Cut"],
    profileViews: 256,
  },
  {
    id: "6",
    name: "Quinn",
    age: 29,
    photoKey: "placeholder_3",
    photos: ["placeholder_3"],
    gender: "Queer",
    pronouns: "he/him",
    bio: "Yoga instructor and meditation teacher. Here for genuine connections.",
    interests: ["Yoga", "Meditation", "Nature", "Travel", "Wellness"],
    goals: ["Friendship", "Dating"],
    distance: 5.3,
    isOnline: true,
    isVerified: false,
    lastActive: "now",
    height: "5'11\"",
    bodyType: "Athletic",
    ethnicity: "South Asian",
    position: "Bottom",
    hivStatus: "Negative",
    relationship: "Single",
    tribes: ["Otter", "Clean-Cut"],
    profileViews: 412,
  },
  {
    id: "7",
    name: "Avery",
    age: 25,
    photoKey: "placeholder_1",
    photos: ["placeholder_1", "placeholder_2"],
    gender: "Lesbian",
    pronouns: "she/her",
    bio: "Veterinarian student. Animal lover. Weekend hiker.",
    interests: ["Animals", "Hiking", "Science", "Gaming", "Cooking"],
    goals: ["Dating"],
    distance: 6.8,
    isOnline: false,
    isVerified: true,
    lastActive: "2h ago",
    height: "5'4\"",
    bodyType: "Average",
    ethnicity: "Mixed",
    position: "No Answer",
    hivStatus: "Negative",
    relationship: "Single",
    tribes: ["Jock"],
    profileViews: 134,
  },
  {
    id: "8",
    name: "Blake",
    age: 33,
    photoKey: "placeholder_2",
    photos: ["placeholder_2", "placeholder_3", "placeholder_1"],
    gender: "Trans Man",
    pronouns: "he/him",
    bio: "Architect. Minimalist. Obsessed with good design and better coffee.",
    interests: ["Design", "Architecture", "Photography", "Coffee", "Cycling"],
    goals: ["Dating", "Networking"],
    distance: 8.2,
    isOnline: true,
    isVerified: true,
    lastActive: "now",
    height: "5'10\"",
    weight: "170 lbs",
    bodyType: "Muscular",
    ethnicity: "White",
    position: "Top",
    hivStatus: "Positive, Undetectable",
    relationship: "Dating",
    tribes: ["Bear", "Rugged"],
    profileViews: 893,
  },
  {
    id: "9",
    name: "Alex",
    age: 27,
    photoKey: "placeholder_3",
    photos: ["placeholder_3", "placeholder_1"],
    gender: "Gay Man",
    pronouns: "he/him",
    bio: "Nurse by day, karaoke enthusiast by night. Love road trips and good tacos.",
    interests: ["Health", "Music", "Travel", "Food", "Dancing"],
    goals: ["Dating", "Casual", "Chat"],
    distance: 0.5,
    isOnline: true,
    isVerified: true,
    lastActive: "now",
    height: "5'8\"",
    bodyType: "Athletic",
    ethnicity: "Latino",
    position: "Versatile",
    hivStatus: "Negative, On PrEP",
    relationship: "Single",
    tribes: ["Clean-Cut", "Jock"],
    profileViews: 601,
    isBoosted: false,
  },
  {
    id: "10",
    name: "Drew",
    age: 35,
    photoKey: "placeholder_1",
    photos: ["placeholder_1", "placeholder_2"],
    gender: "Gay Man",
    pronouns: "he/him",
    bio: "Architect dad energy without the kids. Big on brunch, bigger on cocktails.",
    interests: ["Design", "Food", "Wine", "Movies", "Cycling"],
    goals: ["Dating"],
    distance: 1.9,
    isOnline: false,
    isVerified: true,
    lastActive: "45m ago",
    height: "6'0\"",
    weight: "190 lbs",
    bodyType: "Stocky",
    ethnicity: "White",
    position: "Top",
    hivStatus: "Negative",
    relationship: "Single",
    tribes: ["Bear", "Daddy"],
    profileViews: 445,
  },
  {
    id: "11",
    name: "Jamie",
    age: 23,
    photoKey: "placeholder_2",
    photos: ["placeholder_2"],
    gender: "Non-binary",
    pronouns: "they/them",
    bio: "Barista & musician. I write songs about feelings I don't know how to say.",
    interests: ["Music", "Coffee", "Art", "Poetry", "Gaming"],
    goals: ["Friendship", "Dating"],
    distance: 3.1,
    isOnline: true,
    isVerified: false,
    lastActive: "now",
    height: "5'7\"",
    bodyType: "Slim",
    ethnicity: "Asian",
    position: "No Answer",
    hivStatus: "Prefer not to say",
    relationship: "Complicated",
    tribes: ["Twink", "Geek"],
    profileViews: 88,
  },
  {
    id: "12",
    name: "Reese",
    age: 30,
    photoKey: "placeholder_3",
    photos: ["placeholder_3", "placeholder_1", "placeholder_2"],
    gender: "Gay Man",
    pronouns: "he/him",
    bio: "Personal trainer. Into fitness, hiking, and anyone who can keep up.",
    interests: ["Fitness", "Hiking", "Nutrition", "Travel", "Outdoor"],
    goals: ["Dating", "Casual"],
    distance: 7.4,
    isOnline: true,
    isVerified: true,
    lastActive: "now",
    height: "6'2\"",
    weight: "200 lbs",
    bodyType: "Muscular",
    ethnicity: "Black",
    position: "Top",
    hivStatus: "Negative, On PrEP",
    relationship: "Single",
    tribes: ["Jock", "Rugged"],
    profileViews: 1024,
    isBoosted: false,
  },
];

export const MOCK_WHO_VIEWED: MockUser[] = [MOCK_USERS[3], MOCK_USERS[7], MOCK_USERS[1], MOCK_USERS[5]];

export const MOCK_CONVERSATIONS: MockConversation[] = [
  {
    id: "conv-1",
    user: MOCK_USERS[0],
    lastMessage: "Would love to go on a photo walk sometime!",
    lastMessageTime: "2m ago",
    unread: 2,
    isFavorited: true,
    messages: [
      { id: "m1", senderId: "1", content: "Hey! I noticed you like photography too", timestamp: "5m ago", isRead: true, type: "text" },
      { id: "m2", senderId: "1", content: "Would love to go on a photo walk sometime!", timestamp: "2m ago", isRead: false, type: "text" },
    ],
  },
  {
    id: "conv-2",
    user: MOCK_USERS[1],
    lastMessage: "That sounds so fun, I'm in!",
    lastMessageTime: "1h ago",
    unread: 0,
    isFavorited: false,
    messages: [
      { id: "m3", senderId: "me", content: "Do you want to grab coffee this weekend?", timestamp: "2h ago", isRead: true, type: "text" },
      { id: "m4", senderId: "2", content: "That sounds so fun, I'm in!", timestamp: "1h ago", isRead: true, type: "text", reactions: ["â¤ï¸"] },
    ],
  },
  {
    id: "conv-3",
    user: MOCK_USERS[3],
    lastMessage: "I just made the most incredible pasta",
    lastMessageTime: "3h ago",
    unread: 1,
    isFavorited: true,
    messages: [
      { id: "m5", senderId: "4", content: "I just made the most incredible pasta", timestamp: "3h ago", isRead: false, type: "text" },
    ],
  },
  {
    id: "conv-4",
    user: MOCK_USERS[4],
    lastMessage: "What are you reading lately?",
    lastMessageTime: "Yesterday",
    unread: 0,
    isFavorited: false,
    messages: [
      { id: "m6", senderId: "me", content: "You recommended that book last week and I finished it!", timestamp: "Yesterday", isRead: true, type: "text" },
      { id: "m7", senderId: "5", content: "What are you reading lately?", timestamp: "Yesterday", isRead: true, type: "text" },
    ],
  },
  {
    id: "conv-5",
    user: MOCK_USERS[8],
    lastMessage: "ðŸ‘‹ Tapped you",
    lastMessageTime: "10m ago",
    unread: 1,
    isFavorited: false,
    messages: [
      { id: "m8", senderId: "9", content: "ðŸ‘‹ Tapped you", timestamp: "10m ago", isRead: false, type: "tap" },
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
      "Just finished my latest piece â€” a tribute to found families. Sometimes the family you choose is the one that saves you.",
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
