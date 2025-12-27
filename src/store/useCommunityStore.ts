'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CommunityWork, Comment, UploadFormData } from '@/types/community';

interface CommunityStore {
  works: CommunityWork[];
  isLoading: boolean;
  isUploading: boolean;
  
  // 作品相关操作
  fetchWorks: () => Promise<void>;
  uploadWork: (formData: UploadFormData) => Promise<CommunityWork>;
  likeWork: (workId: string) => Promise<void>;
  unlikeWork: (workId: string) => Promise<void>;
  deleteWork: (workId: string) => Promise<void>;
  
  // 评论相关操作
  addComment: (workId: string, content: string) => Promise<Comment>;
  likeComment: (workId: string, commentId: string) => Promise<void>;
  unlikeComment: (workId: string, commentId: string) => Promise<void>;
  deleteComment: (workId: string, commentId: string) => Promise<void>;
  
  // 获取单个作品
  getWorkById: (id: string) => CommunityWork | undefined;
  getWorksBySkill: (skill: string) => CommunityWork[];
}

// 模拟数据
const mockWorks: CommunityWork[] = [
  {
    id: 'work_001',
    title: 'React 18 项目实战 - 电商平台',
    description: '使用React 18开发的现代化电商平台，包含商品展示、购物车、订单管理等功能',
    content: '这是一个完整的电商平台项目，使用了React 18的最新特性，包括Concurrent Features、Suspense等。项目采用TypeScript开发，具有良好的类型安全性...',
    images: ['/api/placeholder/800/600', '/api/placeholder/800/600', '/api/placeholder/800/600'],
    authorId: 'user_001',
    authorName: '张小明',
    authorAvatar: '/api/placeholder/100/100',
    skill: 'programming',
    tags: ['React', 'TypeScript', '电商平台'],
    likes: 128,
    comments: [],
    views: 1520,
    createdAt: new Date('2024-12-20'),
    updatedAt: new Date('2024-12-20'),
    isLiked: false,
  },
  {
    id: 'work_002',
    title: 'UI设计作品 - 移动APP界面',
    description: '为一款健身APP设计的用户界面，包含首页、训练页面、个人中心等核心界面',
    content: '这个设计项目专注于创建一个现代、简洁且用户友好的健身APP界面。设计过程中充分考虑了用户体验和视觉美感的平衡...',
    images: ['/api/placeholder/800/600', '/api/placeholder/800/600'],
    authorId: 'user_002',
    authorName: '李设计师',
    authorAvatar: '/api/placeholder/100/100',
    skill: 'design',
    tags: ['UI设计', '移动APP', '健身'],
    likes: 89,
    comments: [],
    views: 980,
    createdAt: new Date('2024-12-19'),
    updatedAt: new Date('2024-12-19'),
    isLiked: false,
  },
  {
    id: 'work_003',
    title: '吉他弹唱 - 流行歌曲改编',
    description: '将流行歌曲改编为吉他弹唱版本，加入个人风格和技巧展示',
    content: '这首歌曲的吉他改编融合了指弹和弹唱技巧，在保留原曲风格的基础上，加入了个人的一些即兴元素...',
    images: ['/api/placeholder/800/600'],
    authorId: 'user_003',
    authorName: '王音乐人',
    authorAvatar: '/api/placeholder/100/100',
    skill: 'music',
    tags: ['吉他', '弹唱', '流行音乐'],
    likes: 156,
    comments: [],
    views: 2340,
    createdAt: new Date('2024-12-18'),
    updatedAt: new Date('2024-12-18'),
    isLiked: false,
  },
];

export const useCommunityStore = create<CommunityStore>()(
  persist(
    (set, get) => ({
      works: mockWorks,
      isLoading: false,
      isUploading: false,

      fetchWorks: async () => {
        set({ isLoading: true });
        try {
          // 模拟API调用
          await new Promise(resolve => setTimeout(resolve, 1000));
          // 这里可以调用真实的API
          set({ works: mockWorks });
        } catch (error) {
          console.error('获取作品失败:', error);
        } finally {
          set({ isLoading: false });
        }
      },

      uploadWork: async (formData: UploadFormData) => {
        set({ isUploading: true });
        try {
          // 模拟图片上传
          const imageUrls = formData.images.map((_, index) => 
            `/api/placeholder/800/600?work=${Date.now()}_${index}`
          );

          const newWork: CommunityWork = {
            id: `work_${Date.now()}`,
            title: formData.title,
            description: formData.description,
            content: formData.content,
            images: imageUrls,
            authorId: 'current_user',
            authorName: '当前用户',
            authorAvatar: '/api/placeholder/100/100',
            skill: formData.skill as any,
            tags: formData.tags,
            likes: 0,
            comments: [],
            views: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
            isLiked: false,
          };

          set(state => ({
            works: [newWork, ...state.works]
          }));

          return newWork;
        } catch (error) {
          console.error('上传作品失败:', error);
          throw error;
        } finally {
          set({ isUploading: false });
        }
      },

      likeWork: async (workId: string) => {
        try {
          const { works } = get();
          const updatedWorks = works.map(work => {
            if (work.id === workId) {
              return {
                ...work,
                likes: work.isLiked ? work.likes - 1 : work.likes + 1,
                isLiked: !work.isLiked,
              };
            }
            return work;
          });

          set({ works: updatedWorks });
        } catch (error) {
          console.error('点赞失败:', error);
        }
      },

      unlikeWork: async (workId: string) => {
        await get().likeWork(workId); // 复用点赞逻辑
      },

      deleteWork: async (workId: string) => {
        try {
          const { works } = get();
          const updatedWorks = works.filter(work => work.id !== workId);
          set({ works: updatedWorks });
        } catch (error) {
          console.error('删除作品失败:', error);
        }
      },

      addComment: async (workId: string, content: string) => {
        try {
          const newComment: Comment = {
            id: `comment_${Date.now()}`,
            workId,
            authorId: 'current_user',
            authorName: '当前用户',
            authorAvatar: '/api/placeholder/100/100',
            content,
            likes: 0,
            replies: [],
            createdAt: new Date(),
            isLiked: false,
          };

          const { works } = get();
          const updatedWorks = works.map(work => {
            if (work.id === workId) {
              return {
                ...work,
                comments: [...work.comments, newComment],
              };
            }
            return work;
          });

          set({ works: updatedWorks });
          return newComment;
        } catch (error) {
          console.error('添加评论失败:', error);
          throw error;
        }
      },

      likeComment: async (workId: string, commentId: string) => {
        try {
          const { works } = get();
          const updatedWorks = works.map(work => {
            if (work.id === workId) {
              return {
                ...work,
                comments: work.comments.map(comment => {
                  if (comment.id === commentId) {
                    return {
                      ...comment,
                      likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
                      isLiked: !comment.isLiked,
                    };
                  }
                  return comment;
                }),
              };
            }
            return work;
          });

          set({ works: updatedWorks });
        } catch (error) {
          console.error('评论点赞失败:', error);
        }
      },

      unlikeComment: async (workId: string, commentId: string) => {
        await get().likeComment(workId, commentId); // 复用点赞逻辑
      },

      deleteComment: async (workId: string, commentId: string) => {
        try {
          const { works } = get();
          const updatedWorks = works.map(work => {
            if (work.id === workId) {
              return {
                ...work,
                comments: work.comments.filter(comment => comment.id !== commentId),
              };
            }
            return work;
          });

          set({ works: updatedWorks });
        } catch (error) {
          console.error('删除评论失败:', error);
        }
      },

      getWorkById: (id: string) => {
        const { works } = get();
        return works.find(work => work.id === id);
      },

      getWorksBySkill: (skill: string) => {
        const { works } = get();
        if (skill === 'all') return works;
        return works.filter(work => work.skill === skill);
      },
    }),
    {
      name: 'community-storage',
      partialize: (state) => ({ works: state.works }),
    }
  )
);