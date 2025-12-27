export interface CommunityWork {
  id: string;
  title: string;
  description: string;
  content: string;
  images: string[];
  authorId: string;
  authorName: string;
  authorAvatar: string;
  skill: 'programming' | 'design' | 'music' | 'language' | 'business' | 'cooking';
  tags: string[];
  likes: number;
  comments: Comment[];
  views: number;
  createdAt: Date;
  updatedAt: Date;
  isLiked: boolean;
}

export interface Comment {
  id: string;
  workId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  likes: number;
  replies: Comment[];
  createdAt: Date;
  isLiked: boolean;
}

export interface UploadFormData {
  title: string;
  description: string;
  content: string;
  skill: string;
  tags: string[];
  images: File[];
}