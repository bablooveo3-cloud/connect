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
      { id: "m4", senderId: "2", content: "That sounds so fun, I'm in!", timestamp: "1h ago", isRead: true, type: "text", reactions: ["❤️"] },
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
    lastMessage: "👋 Tapped you",
    lastMessageTime: "10m ago",
    unread: 1,
    isFavorited: false,
    messages: [
      { id: "m8", senderId: "9", content: "👋 Tapped you", timestamp: "10m ago", isRead: false, type: "tap" },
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

export type CityRegion = "Americas" | "Europe" | "Asia" | "Oceania" | "Africa" | "Middle East";

export interface ExploreCity {
  id: string;
  name: string;
  country: string;
  flag: string;
  region: CityRegion;
  activeUsers: number;
  onlineNow: number;
  isHot?: boolean;
  accentColor: string;
}

export const EXPLORE_CITIES: ExploreCity[] = [
  { id: "nyc",       name: "New York",      country: "United States", flag: "🇺🇸", region: "Americas",     activeUsers: 4821, onlineNow: 312, isHot: true,  accentColor: "#E8454A" },
  { id: "la",        name: "Los Angeles",   country: "United States", flag: "🇺🇸", region: "Americas",     activeUsers: 3205, onlineNow: 218, isHot: true,  accentColor: "#F59E0B" },
  { id: "london",    name: "London",        country: "United Kingdom",flag: "🇬🇧", region: "Europe",       activeUsers: 5103, onlineNow: 401, isHot: true,  accentColor: "#3B82F6" },
  { id: "paris",     name: "Paris",         country: "France",        flag: "🇫🇷", region: "Europe",       activeUsers: 2874, onlineNow: 189, isHot: false, accentColor: "#8B5CF6" },
  { id: "berlin",    name: "Berlin",        country: "Germany",       flag: "🇩🇪", region: "Europe",       activeUsers: 2102, onlineNow: 167, isHot: true,  accentColor: "#6B7280" },
  { id: "amsterdam", name: "Amsterdam",     country: "Netherlands",   flag: "🇳🇱", region: "Europe",       activeUsers: 1456, onlineNow: 98,  isHot: false, accentColor: "#EF4444" },
  { id: "barcelona", name: "Barcelona",     country: "Spain",         flag: "🇪🇸", region: "Europe",       activeUsers: 1893, onlineNow: 142, isHot: false, accentColor: "#F59E0B" },
  { id: "tokyo",     name: "Tokyo",         country: "Japan",         flag: "🇯🇵", region: "Asia",         activeUsers: 6214, onlineNow: 534, isHot: true,  accentColor: "#EC4899" },
  { id: "bangkok",   name: "Bangkok",       country: "Thailand",      flag: "🇹🇭", region: "Asia",         activeUsers: 2341, onlineNow: 201, isHot: false, accentColor: "#10B981" },
  { id: "seoul",     name: "Seoul",         country: "South Korea",   flag: "🇰🇷", region: "Asia",         activeUsers: 3089, onlineNow: 256, isHot: true,  accentColor: "#6366F1" },
  { id: "sydney",    name: "Sydney",        country: "Australia",     flag: "🇦🇺", region: "Oceania",      activeUsers: 2198, onlineNow: 143, isHot: false, accentColor: "#0EA5E9" },
  { id: "toronto",   name: "Toronto",       country: "Canada",        flag: "🇨🇦", region: "Americas",     activeUsers: 2567, onlineNow: 187, isHot: false, accentColor: "#EF4444" },
  { id: "saopaulo",  name: "São Paulo",     country: "Brazil",        flag: "🇧🇷", region: "Americas",     activeUsers: 3412, onlineNow: 278, isHot: true,  accentColor: "#10B981" },
  { id: "mexico",    name: "Mexico City",   country: "Mexico",        flag: "🇲🇽", region: "Americas",     activeUsers: 2901, onlineNow: 214, isHot: false, accentColor: "#F59E0B" },
  { id: "dubai",     name: "Dubai",         country: "UAE",           flag: "🇦🇪", region: "Middle East",  activeUsers: 1678, onlineNow: 112, isHot: false, accentColor: "#D97706" },
  { id: "capetown",  name: "Cape Town",     country: "South Africa",  flag: "🇿🇦", region: "Africa",       activeUsers: 987,  onlineNow: 64,  isHot: false, accentColor: "#059669" },
];

export const CITY_USERS: Record<string, MockUser[]> = {
  nyc: [
    { id: "c1", name: "Ethan", age: 27, photoKey: "placeholder_1", photos: ["placeholder_1", "placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Brooklyn-based designer. Museum obsessive.", interests: ["Art", "Design", "Coffee"], goals: ["Dating"], distance: 0.4, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Athletic", ethnicity: "White", position: "Top", hivStatus: "Negative", tribes: ["Clean-Cut", "Jock"], profileViews: 601 },
    { id: "c2", name: "Marco", age: 32, photoKey: "placeholder_2", photos: ["placeholder_2", "placeholder_3"], gender: "Gay Man", pronouns: "he/him", bio: "Finance by day, salsa dancing by night. Manhattan native.", interests: ["Dancing", "Finance", "Travel"], goals: ["Casual", "Dating"], distance: 1.1, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Muscular", ethnicity: "Latino", position: "Versatile", hivStatus: "Negative, On PrEP", tribes: ["Daddy"], profileViews: 890 },
    { id: "c3", name: "Priya", age: 25, photoKey: "placeholder_3", photos: ["placeholder_3"], gender: "Queer", pronouns: "she/they", bio: "NYU film student. Bookworm. Brunch enthusiast.", interests: ["Film", "Books", "Food"], goals: ["Friendship", "Dating"], distance: 2.2, isOnline: false, isVerified: true, lastActive: "45m ago", bodyType: "Average", ethnicity: "South Asian", position: "No Answer", hivStatus: "Prefer not to say", tribes: ["Geek"], profileViews: 234 },
    { id: "c4", name: "Leon", age: 29, photoKey: "placeholder_1", photos: ["placeholder_1"], gender: "Gay Man", pronouns: "he/him", bio: "Harlem photographer. Lover of good light and good people.", interests: ["Photography", "Music", "Art"], goals: ["Dating"], distance: 3.0, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Slim", ethnicity: "Black", position: "Bottom", hivStatus: "Negative, On PrEP", tribes: ["Twink", "Clean-Cut"], profileViews: 445, isBoosted: true },
  ],
  london: [
    { id: "c5", name: "Oliver", age: 30, photoKey: "placeholder_2", photos: ["placeholder_2", "placeholder_1"], gender: "Gay Man", pronouns: "he/him", bio: "Pub quiz champion. Arsenal supporter. Londoner born and bred.", interests: ["Football", "Pubs", "History"], goals: ["Dating", "Friendship"], distance: 0.6, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Average", ethnicity: "White", position: "Versatile", hivStatus: "Negative", tribes: ["Bear", "Rugged"], profileViews: 712 },
    { id: "c6", name: "Kai", age: 23, photoKey: "placeholder_3", photos: ["placeholder_3", "placeholder_2"], gender: "Non-binary", pronouns: "they/them", bio: "East London artist. Ceramics and club nights.", interests: ["Art", "Ceramics", "Music", "Nightlife"], goals: ["Friendship", "Casual"], distance: 1.8, isOnline: false, isVerified: false, lastActive: "2h ago", bodyType: "Slim", ethnicity: "Mixed", position: "No Answer", hivStatus: "Negative", tribes: ["Geek", "Otter"], profileViews: 198 },
    { id: "c7", name: "Aiden", age: 35, photoKey: "placeholder_1", photos: ["placeholder_1", "placeholder_3"], gender: "Gay Man", pronouns: "he/him", bio: "City lawyer. Weekends on my boat. Dog dad.", interests: ["Law", "Sailing", "Dogs", "Wine"], goals: ["Dating"], distance: 2.5, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Athletic", ethnicity: "White", position: "Top", hivStatus: "Negative", tribes: ["Daddy", "Clean-Cut"], profileViews: 1023, isBoosted: true },
    { id: "c8", name: "Tariq", age: 28, photoKey: "placeholder_2", photos: ["placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Chef at a Soho restaurant. Food is love.", interests: ["Cooking", "Travel", "Fitness"], goals: ["Dating", "Chat"], distance: 3.3, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Muscular", ethnicity: "Middle Eastern", position: "Versatile", hivStatus: "Negative, On PrEP", tribes: ["Jock"], profileViews: 567 },
  ],
  tokyo: [
    { id: "c9",  name: "Hiro",  age: 26, photoKey: "placeholder_1", photos: ["placeholder_1", "placeholder_2", "placeholder_3"], gender: "Gay Man", pronouns: "he/him", bio: "Software engineer. Manga collector. Shinjuku local.", interests: ["Tech", "Anime", "Gaming", "Ramen"], goals: ["Friendship", "Dating"], distance: 0.3, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Slim", ethnicity: "Asian", position: "Bottom", hivStatus: "Negative", tribes: ["Geek", "Twink"], profileViews: 834 },
    { id: "c10", name: "Yuki",  age: 24, photoKey: "placeholder_3", photos: ["placeholder_3", "placeholder_1"], gender: "Non-binary", pronouns: "they/them", bio: "Harajuku fashion designer. Creative soul.", interests: ["Fashion", "Art", "Music", "Cats"], goals: ["Friendship", "Networking"], distance: 1.0, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Slim", ethnicity: "Asian", position: "No Answer", hivStatus: "Prefer not to say", tribes: ["Twink", "Clean-Cut"], profileViews: 412 },
    { id: "c11", name: "Daichi", age: 31, photoKey: "placeholder_2", photos: ["placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Personal trainer. Roppongi scene regular.", interests: ["Fitness", "Nightlife", "Travel"], goals: ["Casual", "Dating"], distance: 2.1, isOnline: false, isVerified: true, lastActive: "1h ago", bodyType: "Muscular", ethnicity: "Asian", position: "Top", hivStatus: "Negative, On PrEP", tribes: ["Jock", "Bear"], profileViews: 1204, isBoosted: true },
    { id: "c12", name: "Ken",   age: 22, photoKey: "placeholder_1", photos: ["placeholder_1"], gender: "Gay Man", pronouns: "he/him", bio: "Barista and aspiring barista champion. Shibuya boy.", interests: ["Coffee", "Photography", "Skateboarding"], goals: ["Friendship", "Dating"], distance: 2.8, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Slim", ethnicity: "Asian", position: "Versatile", hivStatus: "Negative", tribes: ["Twink", "Geek"], profileViews: 289 },
  ],
  berlin: [
    { id: "c13", name: "Lars",  age: 28, photoKey: "placeholder_3", photos: ["placeholder_3", "placeholder_1"], gender: "Gay Man", pronouns: "he/him", bio: "Berghain regular. Techno head. Minimalist.", interests: ["Music", "Clubs", "Art", "Cycling"], goals: ["Casual", "Friendship"], distance: 0.5, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Slim", ethnicity: "White", position: "Versatile", hivStatus: "Negative, On PrEP", tribes: ["Leather", "Rugged"], profileViews: 678 },
    { id: "c14", name: "Felix", age: 33, photoKey: "placeholder_2", photos: ["placeholder_2", "placeholder_3"], gender: "Gay Man", pronouns: "he/him", bio: "Startup founder. Prenzlauer Berg cafe hopper.", interests: ["Tech", "Coffee", "Travel", "Design"], goals: ["Networking", "Dating"], distance: 1.7, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Athletic", ethnicity: "White", position: "Top", hivStatus: "Negative", tribes: ["Clean-Cut", "Daddy"], profileViews: 891 },
    { id: "c15", name: "Paulo", age: 27, photoKey: "placeholder_1", photos: ["placeholder_1"], gender: "Gay Man", pronouns: "he/him", bio: "Brazilian in Berlin. Samba teacher. Kreuzberg boy.", interests: ["Dancing", "Music", "Travel", "Food"], goals: ["Friendship", "Dating"], distance: 2.3, isOnline: false, isVerified: false, lastActive: "3h ago", bodyType: "Muscular", ethnicity: "Latino", position: "Bottom", hivStatus: "Negative, On PrEP", tribes: ["Bear", "Otter"], profileViews: 445 },
  ],
  paris: [
    { id: "c16", name: "Hugo",    age: 29, photoKey: "placeholder_2", photos: ["placeholder_2", "placeholder_1"], gender: "Gay Man", pronouns: "he/him", bio: "Pastry chef. Le Marais local. Obsessed with good coffee.", interests: ["Food", "Art", "Fashion", "Coffee"], goals: ["Dating", "Friendship"], distance: 0.7, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Slim", ethnicity: "White", position: "Versatile", hivStatus: "Negative", tribes: ["Clean-Cut", "Twink"], profileViews: 534 },
    { id: "c17", name: "Antoine", age: 34, photoKey: "placeholder_3", photos: ["placeholder_3"], gender: "Gay Man", pronouns: "he/him", bio: "Art director. Ciné obsessive. Lives for gallery openings.", interests: ["Art", "Cinema", "Wine", "Design"], goals: ["Dating"], distance: 1.5, isOnline: false, isVerified: true, lastActive: "30m ago", bodyType: "Athletic", ethnicity: "White", position: "Top", hivStatus: "Negative", tribes: ["Daddy", "Clean-Cut"], profileViews: 762 },
  ],
  barcelona: [
    { id: "c18", name: "Carlos", age: 26, photoKey: "placeholder_1", photos: ["placeholder_1", "placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Beach volleyball player. Eixample local. Sangria sommelier.", interests: ["Sports", "Beach", "Food", "Nightlife"], goals: ["Casual", "Dating"], distance: 0.4, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Athletic", ethnicity: "Latino", position: "Top", hivStatus: "Negative, On PrEP", tribes: ["Jock", "Clean-Cut"], profileViews: 921 },
    { id: "c19", name: "Javi",   age: 31, photoKey: "placeholder_2", photos: ["placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Architect. Gaudí fan. Weekend hiker in the hills.", interests: ["Architecture", "Hiking", "Design", "Travel"], goals: ["Dating", "Networking"], distance: 2.0, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Average", ethnicity: "White", position: "Versatile", hivStatus: "Negative", tribes: ["Bear", "Rugged"], profileViews: 387 },
  ],
  saopaulo: [
    { id: "c20", name: "Gustavo", age: 25, photoKey: "placeholder_3", photos: ["placeholder_3", "placeholder_1"], gender: "Gay Man", pronouns: "he/him", bio: "DJ. Vila Madalena scene. Axé and house music forever.", interests: ["Music", "Nightlife", "Dancing", "Art"], goals: ["Friendship", "Casual"], distance: 0.9, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Athletic", ethnicity: "Latino", position: "Versatile", hivStatus: "Negative, On PrEP", tribes: ["Clean-Cut", "Jock"], profileViews: 713 },
    { id: "c21", name: "Rafael",  age: 30, photoKey: "placeholder_1", photos: ["placeholder_1"], gender: "Gay Man", pronouns: "he/him", bio: "Model. Photographer. São Paulo pride organizer.", interests: ["Fashion", "Photography", "Activism", "Travel"], goals: ["Networking", "Friendship", "Dating"], distance: 1.6, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Muscular", ethnicity: "Latino", position: "Top", hivStatus: "Negative", tribes: ["Twink", "Daddy"], profileViews: 1847, isBoosted: true },
  ],
  seoul: [
    { id: "c22", name: "Jimin",   age: 24, photoKey: "placeholder_2", photos: ["placeholder_2", "placeholder_3"], gender: "Gay Man", pronouns: "he/him", bio: "K-pop choreographer. Itaewon regular. Night owl.", interests: ["Dance", "Music", "Fashion", "Gaming"], goals: ["Friendship", "Dating"], distance: 0.5, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Slim", ethnicity: "Asian", position: "Bottom", hivStatus: "Negative", tribes: ["Twink", "Clean-Cut"], profileViews: 1102 },
    { id: "c23", name: "Soo-han", age: 29, photoKey: "placeholder_3", photos: ["placeholder_3"], gender: "Gay Man", pronouns: "he/him", bio: "UX designer. Coffee lab enthusiast. Hannam-dong local.", interests: ["Design", "Coffee", "Tech", "Cycling"], goals: ["Networking", "Dating"], distance: 1.4, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Average", ethnicity: "Asian", position: "Versatile", hivStatus: "Negative", tribes: ["Geek", "Clean-Cut"], profileViews: 567 },
  ],
  sydney: [
    { id: "c24", name: "Liam",   age: 27, photoKey: "placeholder_1", photos: ["placeholder_1", "placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Surfer. Barista. Oxford Street regular. Good vibes only.", interests: ["Surfing", "Coffee", "Nightlife", "Travel"], goals: ["Casual", "Friendship"], distance: 0.7, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Athletic", ethnicity: "White", position: "Top", hivStatus: "Negative, On PrEP", tribes: ["Jock", "Rugged"], profileViews: 634 },
    { id: "c25", name: "Hamish", age: 32, photoKey: "placeholder_2", photos: ["placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Marine biologist. Whale watcher. Nature lover.", interests: ["Nature", "Science", "Diving", "Hiking"], goals: ["Dating", "Friendship"], distance: 2.1, isOnline: false, isVerified: true, lastActive: "4h ago", bodyType: "Average", ethnicity: "White", position: "Versatile", hivStatus: "Negative", tribes: ["Bear", "Otter"], profileViews: 289 },
  ],
  toronto: [
    { id: "c26", name: "Tyler",  age: 26, photoKey: "placeholder_3", photos: ["placeholder_3", "placeholder_1"], gender: "Gay Man", pronouns: "he/him", bio: "Church St local. Hockey fan. Poutine enthusiast.", interests: ["Hockey", "Food", "Nightlife", "Music"], goals: ["Dating", "Casual"], distance: 0.6, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Athletic", ethnicity: "White", position: "Versatile", hivStatus: "Negative, On PrEP", tribes: ["Jock", "Bear"], profileViews: 478 },
    { id: "c27", name: "Devraj", age: 30, photoKey: "placeholder_1", photos: ["placeholder_1"], gender: "Queer", pronouns: "he/they", bio: "Lawyer. Desi queer activist. Bollywood night host.", interests: ["Law", "Activism", "Dancing", "Food"], goals: ["Networking", "Dating"], distance: 1.9, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Average", ethnicity: "South Asian", position: "Bottom", hivStatus: "Negative", tribes: ["Geek", "Clean-Cut"], profileViews: 623 },
  ],
  la: [
    { id: "c28", name: "Chase",  age: 24, photoKey: "placeholder_2", photos: ["placeholder_2", "placeholder_3"], gender: "Gay Man", pronouns: "he/him", bio: "Actor slash barista. West Hollywood sunshine.", interests: ["Acting", "Film", "Fitness", "Beach"], goals: ["Dating", "Networking"], distance: 0.8, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Athletic", ethnicity: "White", position: "Top", hivStatus: "Negative, On PrEP", tribes: ["Jock", "Twink"], profileViews: 1243 },
    { id: "c29", name: "Diego",  age: 28, photoKey: "placeholder_1", photos: ["placeholder_1", "placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Stylist. Silver Lake vinyl collector. Taco truck devotee.", interests: ["Fashion", "Music", "Food", "Art"], goals: ["Friendship", "Dating"], distance: 1.4, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Slim", ethnicity: "Latino", position: "Versatile", hivStatus: "Negative", tribes: ["Twink", "Otter"], profileViews: 789, isBoosted: true },
  ],
  amsterdam: [
    { id: "c30", name: "Bram",  age: 31, photoKey: "placeholder_3", photos: ["placeholder_3", "placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Cyclist. Jordaan local. Windmill enthusiast.", interests: ["Cycling", "Travel", "Art", "Beer"], goals: ["Dating", "Friendship"], distance: 0.5, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Average", ethnicity: "White", position: "Versatile", hivStatus: "Negative", tribes: ["Bear", "Rugged"], profileViews: 345 },
  ],
  bangkok: [
    { id: "c31", name: "Nat",    age: 25, photoKey: "placeholder_1", photos: ["placeholder_1", "placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Silom local. Street food photographer. Happy soul.", interests: ["Photography", "Food", "Travel", "Yoga"], goals: ["Friendship", "Dating"], distance: 0.7, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Slim", ethnicity: "Asian", position: "Bottom", hivStatus: "Negative, On PrEP", tribes: ["Twink", "Clean-Cut"], profileViews: 512 },
  ],
  dubai: [
    { id: "c32", name: "Faris",  age: 33, photoKey: "placeholder_2", photos: ["placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Finance. Private. DM for details.", interests: ["Travel", "Fitness", "Luxury"], goals: ["Discreet", "Dating"], distance: 0.9, isOnline: true, isVerified: false, lastActive: "now", bodyType: "Muscular", ethnicity: "Middle Eastern", position: "No Answer", hivStatus: "Prefer not to say", tribes: ["Daddy"], profileViews: 234 },
  ],
  mexico: [
    { id: "c33", name: "Santiago", age: 27, photoKey: "placeholder_3", photos: ["placeholder_3", "placeholder_1"], gender: "Gay Man", pronouns: "he/him", bio: "Arquitecto. Zona Rosa local. Mezcal advocate.", interests: ["Architecture", "Art", "Food", "Travel"], goals: ["Friendship", "Dating"], distance: 1.1, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Average", ethnicity: "Latino", position: "Versatile", hivStatus: "Negative", tribes: ["Clean-Cut", "Bear"], profileViews: 678 },
  ],
  capetown: [
    { id: "c34", name: "Sipho",  age: 29, photoKey: "placeholder_1", photos: ["placeholder_1", "placeholder_2"], gender: "Gay Man", pronouns: "he/him", bio: "Sea Point runner. Design lecturer. Cape Town born.", interests: ["Running", "Design", "Photography", "Hiking"], goals: ["Friendship", "Dating"], distance: 0.8, isOnline: true, isVerified: true, lastActive: "now", bodyType: "Athletic", ethnicity: "Black", position: "Versatile", hivStatus: "Negative, On PrEP", tribes: ["Jock", "Rugged"], profileViews: 412 },
  ],
};
