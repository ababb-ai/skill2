'use client';

import React from 'react';
import { Resource } from '@/types/resource';
import { useCartStore } from '@/store/useCartStore';
import { Star, ShoppingCart, Clock, Book, Wrench, Play, Download, ExternalLink, Heart, TrendingUp, Users, Flame } from 'lucide-react';

interface ResourceCardProps {
  resource: Resource;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const { addItem } = useCartStore();

  const getTypeIcon = () => {
    switch (resource.type) {
      case 'course':
        return <Play className="w-3.5 h-3.5" />;
      case 'material':
        return <Download className="w-3.5 h-3.5" />;
      case 'tool':
        return <Wrench className="w-3.5 h-3.5" />;
      case 'book':
        return <Book className="w-3.5 h-3.5" />;
      default:
        return <ExternalLink className="w-3.5 h-3.5" />;
    }
  };

  const getTypeStyle = () => {
    switch (resource.type) {
      case 'course':
        return 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white';
      case 'material':
        return 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white';
      case 'tool':
        return 'bg-gradient-to-r from-violet-500 to-purple-500 text-white';
      case 'book':
        return 'bg-gradient-to-r from-amber-500 to-orange-500 text-white';
      default:
        return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white';
    }
  };

  const getTypeLabel = () => {
    switch (resource.type) {
      case 'course':
        return '课程';
      case 'material':
        return '资料';
      case 'tool':
        return '工具';
      case 'book':
        return '书籍';
      default:
        return '资源';
    }
  };

  const getLevelStyle = () => {
    switch (resource.level) {
      case 'beginner':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'intermediate':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'advanced':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getLevelLabel = () => {
    switch (resource.level) {
      case 'beginner':
        return '入门';
      case 'intermediate':
        return '进阶';
      case 'advanced':
        return '高级';
      default:
        return '全部';
    }
  };

  // 获取热门排名的样式
  const getHotRankStyle = (rank?: number) => {
    if (!rank) return '';
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-400 text-white';
      case 3:
        return 'bg-gradient-to-r from-amber-600 to-amber-700 text-white';
      default:
        return 'bg-gradient-to-r from-rose-500 to-pink-500 text-white';
    }
  };

  const handleAddToCart = () => {
    addItem({ ...resource, quantity: 1, addedAt: new Date() });
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-indigo-200/50 flex flex-col h-full">
      {/* 悬停光效 */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 transition-all duration-500 pointer-events-none" />

      {/* 图片区域 */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={resource.thumbnail}
          alt={resource.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        {/* 渐变遮罩 */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* 左上角标签 */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold shadow-lg ${getTypeStyle()}`}>
            {getTypeIcon()}
            <span>{getTypeLabel()}</span>
          </div>
        </div>

        {/* 右上角热门标识 */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {resource.isHot && (
            <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold shadow-lg ${getHotRankStyle(resource.hotRank)}`}>
              <Flame className="w-3 h-3" />
              {resource.hotRank && resource.hotRank <= 3 ? (
                <span>TOP {resource.hotRank}</span>
              ) : (
                <span>热门</span>
              )}
            </div>
          )}
          <button className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-rose-500 hover:bg-white shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0">
            <Heart className="w-4 h-4" />
          </button>
        </div>

        {/* 底部悬停信息 */}
        <div className="absolute bottom-3 left-3 right-3 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <div className="flex items-center gap-3 text-white text-sm">
            {resource.duration && (
              <span className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-lg">
                <Clock className="w-3.5 h-3.5" />
                {resource.duration}
              </span>
            )}
            {resource.students && (
              <span className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-lg">
                <Users className="w-3.5 h-3.5" />
                {resource.students >= 10000 ? `${(resource.students / 10000).toFixed(1)}万` : resource.students}人学习
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="p-4 relative flex flex-col flex-grow">
        {/* 难度标签 */}
        <div className="flex items-center gap-2 mb-2">
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getLevelStyle()}`}>
            {getLevelLabel()}
          </span>
          {resource.originalPrice && resource.originalPrice > resource.price && (
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-600">
              -{Math.round(((resource.originalPrice - resource.price) / resource.originalPrice) * 100)}%
            </span>
          )}
        </div>

        {/* 标题 */}
        <h3 className="font-bold text-base text-gray-900 line-clamp-2 mb-2 group-hover:text-indigo-600 transition-colors duration-300 leading-tight">
          {resource.title}
        </h3>

        {/* 描述 */}
        <p className="text-sm text-gray-500 line-clamp-2 mb-3 leading-relaxed flex-grow">
          {resource.description}
        </p>

        {/* 标签 */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {resource.tags.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition-colors duration-300"
            >
              {tag}
            </span>
          ))}
          {resource.tags.length > 2 && (
            <span className="px-2 py-0.5 bg-gray-50 text-gray-400 text-xs rounded-md">
              +{resource.tags.length - 2}
            </span>
          )}
        </div>

        {/* 作者 */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white text-xs font-bold">
            {resource.author.charAt(0)}
          </div>
          <span className="text-sm text-gray-600 font-medium truncate">{resource.author}</span>
        </div>

        {/* 评分和学习人数 */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  className={`w-3 h-3 transition-all duration-300 ${
                    index < Math.floor(resource.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-gray-100 text-gray-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-bold text-gray-800">{resource.rating}</span>
          </div>
          {resource.students && (
            <span className="text-xs text-gray-400 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {resource.students >= 10000 ? `${(resource.students / 10000).toFixed(1)}万` : resource.students}人在学
            </span>
          )}
        </div>

        {/* 价格和购买 */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              ¥{resource.price}
            </span>
            {resource.originalPrice && (
              <span className="text-xs text-gray-400 line-through">¥{resource.originalPrice}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-3 py-2 rounded-lg font-medium shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-sm">加入购物车</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
