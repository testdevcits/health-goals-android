export interface Group {
  id: string;
  name: string;
  description: string;
  members: number;
  rank?: string;
  emoji: string;
  avatars: Array<string | { initial: string }>;
  private: boolean;
  joined?: boolean;
  imageUrl?: null | string;
}

export interface FeedPostActivity {
  type: 'steps' | 'workout' | 'distance' | 'calories' | string;
  value: number;
  unit: string;
}

export interface FeedPostMedia {
  type: 'image' | string;
  url: string;
}

export interface FeedPost {
  id: string;
  userId?: string;
  authorName?: string;
  authorProfileImageUrl?: string;
  name: string;
  initials: string;
  groupId?: string;
  group: string;
  time: string;
  createdAt?: string;
  message: string;
  emoji: string;
  visibility?: 'group' | 'public' | string;
  activity?: FeedPostActivity | null;
  media?: FeedPostMedia[];
  color: string;
  kudos: number;
  comments: number;
}
