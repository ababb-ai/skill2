'use client';

import React, { useState } from 'react';
import { CommunityWork } from '@/types/community';
import { useCommunityStore } from '@/store/useCommunityStore';
import {
  Heart,
  MessageCircle,
  Eye,
  Share2,
  MoreHorizontal,
  Send,
  Bookmark,
  Link2,
  Flag,
  Clock,
  Tag,
  ChevronDown,
  ChevronUp,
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
  const [showMenu, setShowMenu] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showAllTags, setShowAllTags] = useState(false);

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

  const getSkillColor = (skill: string) => {
    switch (skill) {
      case 'programming': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'design': return 'bg-pink-50 text-pink-700 border-pink-200';
      case 'music': return 'bg-violet-50 text-violet-700 border-violet-200';
      case 'language': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'business': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'cooking': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const displayedTags = showAllTags ? work.tags : work.tags.slice(0, 3);

  return (
    <div className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 overflow-hidden border border-gray-100 hover:border-indigo-200/50">
      {/* 作者信息 */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={work.authorAvatar}
                alt={work.authorName}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100 group-hover:ring-indigo-200 transition-all"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                {work.authorName}
              </h3>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className={`px-2 py-0.5 rounded-lg text-xs font-medium border ${getSkillColor(work.skill)}`}>
                  {getSkillIcon(work.skill)} {getSkillLabel(work.skill)}
                </span>
                <span className="text-gray-300">·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatDate(work.createdAt)}
                </span>
              </div>
            </div>
          </div>

          {/* 操作菜单 */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <MoreHorizontal className="w-5 h-5 text-gray-400" />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-20">
                <button className="w-full px-4 py-2.5 flex items-center gap-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  <Link2 className="w-4 h-4" />
                  复制链接
                </button>
                <button className="w-full px-4 py-2.5 flex items-center gap-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  <Flag className="w-4 h-4" />
                  举报内容
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 标题和描述 */}
        <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {work.title}
        </h2>
        <p className="text-gray-600 mb-4 leading-relaxed">{work.description}</p>

        {/* 标签 */}
        {work.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {displayedTags.map((tag, index) => (
              <span
                key={index}
                className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 text-gray-600 rounded-xl text-sm hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-pointer"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
            {work.tags.length > 3 && (
              <button
                onClick={() => setShowAllTags(!showAllTags)}
                className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 text-gray-400 rounded-xl text-sm hover:bg-gray-100 transition-colors"
              >
                {showAllTags ? (
                  <>
                    <ChevronUp className="w-3 h-3" />
                    收起
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3 h-3" />
                    +{work.tags.length - 3}
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* 图片展示 */}
      {work.images.length > 0 && (
        <div className={`grid ${work.images.length === 1 ? 'grid-cols-1' : work.images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-2 px-6`}>
          {work.images.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl group/image ${work.images.length === 1 ? 'aspect-video' : 'aspect-square'}`}
            >
              <img
                src={image}
                alt={`${work.title} - 图片${index + 1}`}
                className="w-full h-full object-cover group-hover/image:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      )}

      {/* 互动按钮 */}
      <div className="px-6 py-4 mt-4">
        <div className="flex items-center justify-between py-3 border-t border-gray-100">
          <div className="flex items-center gap-1">
            {/* 点赞 */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                work.isLiked
                  ? 'bg-red-50 text-red-500'
                  : 'text-gray-600 hover:bg-red-50 hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${work.isLiked ? 'fill-current' : ''} transition-transform active:scale-125`} />
              <span className="text-sm font-medium">{work.likes}</span>
            </button>

            {/* 评论 */}
            <button
              onClick={() => setShowComments(!showComments)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                showComments
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">{work.comments.length}</span>
            </button>

            {/* 浏览 */}
            <div className="flex items-center gap-2 px-4 py-2 text-gray-500">
              <Eye className="w-5 h-5" />
              <span className="text-sm font-medium">{work.views}</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {/* 收藏 */}
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`p-2 rounded-xl transition-all duration-300 ${
                isBookmarked
                  ? 'bg-amber-50 text-amber-500'
                  : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            {/* 分享 */}
            <button className="p-2 rounded-xl text-gray-400 hover:bg-green-50 hover:text-green-600 transition-all duration-300">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* 评论区 */}
      {showComments && (
        <div className="px-6 pb-6 border-t border-gray-100">
          {/* 评论输入 */}
          <div className="py-4">
            <div className="flex gap-3">
              <img
                src="/api/placeholder/40/40"
                alt="当前用户"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
              />
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleComment()}
                  placeholder="写下你的评论..."
                  className="flex-1 px-4 py-2.5 bg-gray-50 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all"
                />
                <button
                  onClick={handleComment}
                  disabled={!commentText.trim() || isSubmittingComment}
                  className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmittingComment ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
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
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
                  />
                  <div className="flex-1">
                    <div className="bg-gray-50 rounded-2xl rounded-tl-none p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-sm">{comment.authorName}</span>
                        <span className="text-xs text-gray-400">{formatDate(comment.createdAt)}</span>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed">{comment.content}</p>
                    </div>
                    <div className="flex items-center gap-4 mt-2 px-2">
                      <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-500 transition-colors">
                        <Heart className="w-3.5 h-3.5" />
                        {comment.likes || '赞'}
                      </button>
                      <button className="text-xs text-gray-500 hover:text-indigo-600 transition-colors">
                        回复
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">暂无评论，快来发表第一条评论吧！</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WorkCard;
