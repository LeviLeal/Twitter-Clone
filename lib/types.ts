export interface UserType {
  id: string;
  name: string;
  username: string;
  email: string;
  image: string | null;
  createdAt: Date | string;
  _count?: {
    followers?: number;
    following?: number;
    tweets?: number;
  };
}

export interface TweetType {
  id: string;
  body: string;
  createdAt: string;
  userId: string;
  parentId: string | null;
  user: {
    id: string;
    name: string;
    username: string;
    image: string | null;
  };
  _count: {
    likes: number;
    replies: number;
  };
  isLikedByMe: boolean;
  viewsCount?: string;
  retweetsCount?: number;
}

export interface TrendingTopic {
  category: string;
  topic: string;
  postsCount: string;
  tag?: string;
}
