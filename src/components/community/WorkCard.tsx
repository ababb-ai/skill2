'use client';

import React, { useState } from 'react';
import { CommunityWork, Comment } from '@/types/community';
import { useCommunityStore } from '@/store/useCommunityStore';
import { 
  Heart, 
  MessageCircle, 
  Eye, 
  Share2, 
  MoreHorizontal,
  Send,
  Heart as HeartFilled,
  Trash2,
  User,
  Calendar,
  Tag
} from 'lucide-react';

interface WorkCardProps {
  work: CommunityWork;
  onUpdate?: () => void;
}

const WorkCard: React.FC<WorkCardProps> = ({ work, onUpdate }) => {
  const { likeWork, unlikeWork, addComment } = useCommunityStore();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  const handleLike = async () => {
    if (work.isLiked) {
      await unlikeWork(work.id);
    } else {
      await likeWork(work.id);
    }
    onUpdate?.();
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;

    setIsSubmittingComment(true);
    try {
      await addComment(work.id, commentText.trim());
      setCommentText('');
      onUpdate?.();
    } catch (error) {
      console.error('评论失败:', error);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      const hours = Math.floor(diff / (1000 * 60 * 60));
      if (hours === 0) {
        const minutes = Math.floor(diff / (1000 * 60));
        return minutes === 0 ? '刚刚' : `${minutes}分钟前`;
      }
      return `${hours}小时前`;
    } else if (days === 1) {
      return '昨天';
    } else if (days < 7) {
      return `${days}天前`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const getSkillIcon = (skill: string) => {
    switch (skill) {
      case 'programming': return '💻';
      case 'design': return '🎨';
      case 'music': return '🎵';
      case 'language': return '🗣️';
      case 'business': return '💼';
      case 'cooking': return '👨‍🍳';
      default: return '📚';
    }
  };

  const getSkillLabel = (skill: string) => {
    switch (skill) {
      case 'programming': return '编程开发';
      case 'design': return '艺术设计';
      case 'music': return '音乐演奏';
      case 'language': return '语言学习';
      case 'business': return '商业技能';
      case 'cooking': return '烹饪美食';
      default: return '其他';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* 作者信息 */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img
              src={work.authorAvatar}
              alt={work.authorName}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-900">{work.authorName}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>{getSkillIcon(work.skill)} {getSkillLabel(work.skill)}</span>
                <span>·</span>
                <span>{formatDate(work.createdAt)}</span>
              </div>
            </div>
          </div>
          
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreHorizontal className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* 标题和描述 */}
        <h2 className="text-xl font-bold text-gray-900 mb-2">{work.title}</h2>
        <p className="text-gray-600 mb-4">{work.description}</p>

        {/* 标签 */}
        {work.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {work.tags.map((tag, index) => (
              <span
                key={index}
                className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 图片展示 */}
      {work.images.length > 0 && (
        <div className={`grid ${work.images.length === 1 ? 'grid-cols-1' : work.images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-2 p-6 pt-0`}>
          {work.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${work.title} - 图片${index + 1}`}
              className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-95 transition-opacity"
            />
          ))}
        </div>
      )}

      {/* 互动按钮 */}
      <div className="px-6 pb-4">
        <div className="flex items-center justify-between py-3 border-t border-b">
          <div className="flex items-center gap-6">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 transition-colors ${
                work.isLiked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
              }`}
            >
              {work.isLiked ? (
                <HeartFilled className="w-5 h-5 fill-current" />
              ) : (
                <Heart className="w-5 h-5" />
              )}
              <span className="text-sm font-medium">{work.likes}</span>
            </button>

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">{work.comments.length}</span>
            </button>

            <div className="flex items-center gap-2 text-gray-500">
              <Eye className="w-5 h-5" />
              <span className="text-sm font-medium">{work.views}</span>
            </div>
          </div>

          <button className="flex items-center gap-2 text-gray-600 hover:text-green-500 transition-colors">
            <Share2 className="w-5 h-5" />
            <span className="text-sm font-medium">分享</span>
          </button>
        </div>
      </div>

      {/* 评论区 */}
      {showComments && (
        <div className="px-6 pb-6 border-t">
          {/* 评论输入 */}
          <div className="py-4">
            <div className="flex gap-3">
              <img
                src="/api/placeholder/40/40"
                alt="当前用户"
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleComment()}
                  placeholder="写下你的评论..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleComment}
                  disabled={!commentText.trim() || isSubmittingComment}
                  className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {isSubmittingComment ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* 评论列表 */}
          {work.comments.length > 0 ? (
            <div className="space-y-4">
              {work.comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <img
                    src={comment.authorAvatar}
                    alt={comment.authorName}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm">{comment.authorName}</span>
                        <span className="text-xs text-gray-500">{formatDate(comment.createdAt)}</span>
                      </div>
                      <p className="text-gray-700 text-sm">{comment.content}</p>
                    </div>
                    <div className="flex items-center gap-4 mt-2 px-3">
                      <button className="text-xs text-gray-500 hover:text-red-500 transition-colors">
                        <Heart className="inline w-3 h-3 mr-1" />
                        {comment.likes}
                      </button>
                      <button className="text-xs text-gray-500 hover:text-blue-500 transition-colors">
                        回复
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-gray-500 text-sm">
              暂无评论，快来发表第一条评论吧！
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WorkCard;