'use client';

import React from 'react';
import { Resource } from '@/types/resource';
import { useCartStore } from '@/store/useCartStore';
import { Star, ShoppingCart, Clock, Book, Package, Wrench } from 'lucide-react';

interface ResourceCardProps {
  resource: Resource;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const { addItem } = useCartStore();

  const getTypeIcon = () => {
    switch (resource.type) {
      case 'course':
        return <Book className="w-4 h-4" />;
      case 'material':
        return <Package className="w-4 h-4" />;
      case 'tool':
        return <Wrench className="w-4 h-4" />;
      case 'book':
        return <Book className="w-4 h-4" />;
      default:
        return <Book className="w-4 h-4" />;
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

  const getLevelColor = () => {
    switch (resource.level) {
      case 'beginner':
        return 'bg-green-100 text-green-700';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-700';
      case 'advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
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

  const handleAddToCart = () => {
    addItem({ ...resource, quantity: 1, addedAt: new Date() });
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* 图片区域 */}
      <div className="relative overflow-hidden">
        <img
          src={resource.thumbnail}
          alt={resource.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <div className="flex items-center gap-1 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs">
            {getTypeIcon()}
            <span>{getTypeLabel()}</span>
          </div>
          <div className={`px-2 py-1 rounded-full text-xs ${getLevelColor()}`}>
            {getLevelLabel()}
          </div>
        </div>
        {resource.originalPrice && resource.originalPrice > resource.price && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            -{Math.round(((resource.originalPrice - resource.price) / resource.originalPrice) * 100)}%
          </div>
        )}
      </div>

      {/* 内容区域 */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-bold text-lg text-gray-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
              {resource.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2 mb-3">
              {resource.description}
            </p>
          </div>
        </div>

        {/* 标签 */}
        <div className="flex flex-wrap gap-1 mb-3">
          {resource.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gray-200 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 作者和时长 */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <span>{resource.author}</span>
          {resource.duration && (
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {resource.duration}
            </span>
          )}
        </div>

        {/* 评分 */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                className={`w-4 h-4 ${
                  index < Math.floor(resource.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'fill-gray-200 text-gray-200'
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium">{resource.rating}</span>
          <span className="text-sm text-gray-500">({resource.reviewCount}条评价)</span>
        </div>

        {/* 价格和购买 */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-red-500">¥{resource.price}</span>
            {resource.originalPrice && (
              <span className="text-sm text-gray-400 line-through">¥{resource.originalPrice}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>加入购物车</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;