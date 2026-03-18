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
          
          const mappedWorks: CommunityWork[] = records.map((item: any) => ({
            id: item.id,
            title: item.title || '',
            description: item.content?.substring(0, 100) || '',
            content: item.content || '',
            images: [], // 后端好像没有存images字段，如果有关联再补充
            authorId: item.authorid || 'unknown',
            authorName: '社区用户', // 可以后续通过关联查询获取
            authorAvatar: '/api/placeholder/100/100',
            skill: item.skill || 'programming',
            tags: typeof item.tags === 'string' ? JSON.parse(item.tags) : (item.tags || []),
            likes: item.likescount || 0,
            comments: [], // 评论需另外获取，目前为空
            views: item.viewscount || 0,
            createdAt: new Date(item.createdat || Date.now()),
            updatedAt: new Date(item.createdat || Date.now()),
            isLiked: false,
          }));
          
          set({ works: mappedWorks });
        } catch (error) {
          console.error('获取作品失败:', error);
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
      skipHydration: true, // 建议让组件挂载后重新fetch，而不是依赖本地持久化展示旧数据
    }
  )
);