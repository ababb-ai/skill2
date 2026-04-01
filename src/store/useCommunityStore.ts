'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CommunityWork, Comment, UploadFormData } from '@/types/community';
import { request } from '@/lib/request';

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

export const useCommunityStore = create<CommunityStore>()(
  persist(
    (set, get) => ({
      works: [],
      isLoading: false,
      isUploading: false,

      fetchWorks: async () => {
        set({ isLoading: true });
        try {
          const res: any = await request('/communityworks/list/page?current=1&size=100');
          const records = res.records || [];
          
          if (records.length === 0) {
            // 使用模拟数据
            set({ works: getMockWorks() });
          } else {
            const mappedWorks: CommunityWork[] = records.map((item: any) => ({
              id: item.id,
              title: item.title || '',
              description: item.content?.substring(0, 100) || '',
              content: item.content || '',
              images: [],
              authorId: item.authorid || 'unknown',
              authorName: '社区用户',
              authorAvatar: '/api/placeholder/100/100',
              skill: item.skill || 'programming',
              tags: typeof item.tags === 'string' ? JSON.parse(item.tags) : (item.tags || []),
              likes: item.likescount || 0,
              comments: [],
              views: item.viewscount || 0,
              createdAt: new Date(item.createdat || Date.now()),
              updatedAt: new Date(item.createdat || Date.now()),
              isLiked: false,
            }));
            
            set({ works: mappedWorks });
          }
        } catch (error) {
          console.error('获取作品失败，使用模拟数据:', error);
          // API 失败时使用模拟数据
          set({ works: getMockWorks() });
        } finally {
          set({ isLoading: false });
        }
      },

      uploadWork: async (formData: UploadFormData) => {
        set({ isUploading: true });
        try {
          const payload = {
            title: formData.title,
            content: formData.content,
            skill: formData.skill,
            tags: JSON.stringify(formData.tags),
            authorid: 'current_user',
          };
          
          const id = await request('/communityworks/add', {
            method: 'POST',
            body: JSON.stringify(payload)
          });

          // 重新获取列表以更新状态
          await get().fetchWorks();
          
          // 返回新插入的数据的简化版
          const newWork = get().works.find(w => w.id === id) || get().works[0];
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
          // 这里应该调用 /api/worklikes/add，暂时先用前端更新模拟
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
        await get().likeWork(workId);
      },

      deleteWork: async (workId: string) => {
        try {
          await request('/communityworks/delete', {
            method: 'POST',
            body: JSON.stringify({ id: workId })
          });
          
          const { works } = get();
          const updatedWorks = works.filter(work => work.id !== workId);
          set({ works: updatedWorks });
        } catch (error) {
          console.error('删除作品失败:', error);
        }
      },

      addComment: async (workId: string, content: string) => {
        // 调用后端评论接口（如果有）
        try {
          const payload = {
            workid: workId,
            content: content,
            authorid: 'current_user'
          };
          // 假设后端有 comments 控制器，先模拟前端状态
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
        await get().likeComment(workId, commentId);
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
      skipHydration: true,
    }
  )
);

// 模拟作品数据
const getMockWorks = (): CommunityWork[] => [
  {
    id: 'mock_1',
    title: '从零开始的 React 进阶之路',
    description: '分享我学习 React 三年来的心得体会，从基础概念到高级技巧，包含大量实战案例和最佳实践。',
    content: '详细内容...',
    images: ['https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop'],
    authorId: 'user_1',
    authorName: '前端小达人',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    skill: 'programming',
    tags: ['React', '前端', '教程'],
    likes: 286,
    comments: [
      {
        id: 'c1',
        workId: 'mock_1',
        authorId: 'u2',
        authorName: '学习者A',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A',
        content: '写得太好了，受益匪浅！',
        likes: 12,
        replies: [],
        createdAt: new Date('2026-03-15'),
        isLiked: false,
      },
    ],
    views: 3421,
    createdAt: new Date('2026-03-20'),
    updatedAt: new Date('2026-03-20'),
    isLiked: false,
  },
  {
    id: 'mock_2',
    title: '极简主义UI设计作品集',
    description: '整理了近期完成的 UI 设计项目，涵盖移动端、Web 端和后台管理系统，追求简洁与实用的平衡。',
    content: '详细内容...',
    images: ['https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop'],
    authorId: 'user_2',
    authorName: '设计狮阿明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
    skill: 'design',
    tags: ['UI设计', '作品集', '极简主义'],
    likes: 342,
    comments: [],
    views: 2156,
    createdAt: new Date('2026-03-18'),
    updatedAt: new Date('2026-03-18'),
    isLiked: false,
  },
  {
    id: 'mock_3',
    title: '30天吉他速成指南',
    description: '为零基础学员打造的吉他入门课程，包含基础和弦、指法练习和简单曲目演奏。',
    content: '详细内容...',
    images: ['https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&h=600&fit=crop'],
    authorId: 'user_3',
    authorName: '音乐制作人',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo',
    skill: 'music',
    tags: ['吉他', '音乐', '入门教程'],
    likes: 567,
    comments: [],
    views: 4532,
    createdAt: new Date('2026-03-22'),
    updatedAt: new Date('2026-03-22'),
    isLiked: false,
  },
  {
    id: 'mock_4',
    title: 'Python数据分析实战项目',
    description: '使用 Python 进行数据分析的完整项目流程，包含数据清洗、可视化和机器学习模型构建。',
    content: '详细内容...',
    images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'],
    authorId: 'user_4',
    authorName: '数据科学家小王',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Data',
    skill: 'programming',
    tags: ['Python', '数据分析', '机器学习'],
    likes: 723,
    comments: [],
    views: 5678,
    createdAt: new Date('2026-03-25'),
    updatedAt: new Date('2026-03-25'),
    isLiked: false,
  },
  {
    id: 'mock_5',
    title: '商业摄影构图技巧全解析',
    description: '从构图基础到高级技巧，结合实战案例讲解如何拍出专业的商业照片。',
    content: '详细内容...',
    images: ['https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&h=600&fit=crop'],
    authorId: 'user_5',
    authorName: '摄影师老李',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Photo',
    skill: 'design',
    tags: ['摄影', '构图', '商业摄影'],
    likes: 445,
    comments: [],
    views: 3890,
    createdAt: new Date('2026-03-21'),
    updatedAt: new Date('2026-03-21'),
    isLiked: false,
  },
  {
    id: 'mock_6',
    title: '日语N1备考攻略与心得',
    description: '三个月通过日语N1考试的备考经验，包含学习计划、资料推荐和应试技巧。',
    content: '详细内容...',
    images: ['https://images.unsplash.com/photo-1528164344705-47542687000d?w=800&h=600&fit=crop'],
    authorId: 'user_6',
    authorName: '语言学习家',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lang',
    skill: 'language',
    tags: ['日语', 'N1', '备考'],
    likes: 892,
    comments: [],
    views: 6234,
    createdAt: new Date('2026-03-24'),
    updatedAt: new Date('2026-03-24'),
    isLiked: false,
  },
  {
    id: 'mock_7',
    title: '家常菜烹饪秘籍100道',
    description: '精选100道简单易做的家常菜，每道菜都有详细的步骤图和烹饪小贴士。',
    content: '详细内容...',
    images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop'],
    authorId: 'user_7',
    authorName: '美食博主小红',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cook',
    skill: 'cooking',
    tags: ['烹饪', '家常菜', '食谱'],
    likes: 1234,
    comments: [],
    views: 8901,
    createdAt: new Date('2026-03-26'),
    updatedAt: new Date('2026-03-26'),
    isLiked: false,
  },
  {
    id: 'mock_8',
    title: '健身入门：科学训练计划',
    description: '为健身新手制定的4周训练计划，包含有氧、力量和拉伸，帮助你养成运动习惯。',
    content: '详细内容...',
    images: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop'],
    authorId: 'user_8',
    authorName: '健身教练阿强',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Gym',
    skill: 'business',
    tags: ['健身', '训练计划', '入门'],
    likes: 678,
    comments: [],
    views: 4567,
    createdAt: new Date('2026-03-23'),
    updatedAt: new Date('2026-03-23'),
    isLiked: false,
  },
  {
    id: 'mock_9',
    title: 'Vue3 + TypeScript 项目实战',
    description: '使用 Vue3 和 TypeScript 构建企业级应用，包含组件设计、状态管理和性能优化。',
    content: '详细内容...',
    images: ['https://images.unsplash.com/photo-1607799275518-d58665d099db?w=800&h=600&fit=crop'],
    authorId: 'user_9',
    authorName: '全栈开发者',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=FullStack',
    skill: 'programming',
    tags: ['Vue3', 'TypeScript', '实战'],
    likes: 456,
    comments: [],
    views: 3210,
    createdAt: new Date('2026-03-19'),
    updatedAt: new Date('2026-03-19'),
    isLiked: false,
  },
  {
    id: 'mock_10',
    title: '插画创作：从素描到数字绘画',
    description: '分享插画创作的全过程，从草图构思到数字上色，适合零基础学员。',
    content: '详细内容...',
    images: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop'],
    authorId: 'user_10',
    authorName: '插画师小艺',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Art',
    skill: 'design',
    tags: ['插画', '数字绘画', '教程'],
    likes: 789,
    comments: [],
    views: 5432,
    createdAt: new Date('2026-03-27'),
    updatedAt: new Date('2026-03-27'),
    isLiked: false,
  },
];