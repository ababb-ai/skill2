'use client';

import React, { useState, useRef } from 'react';
import { useCommunityStore } from '@/store/useCommunityStore';
import { UploadFormData } from '@/types/community';
import {
  Upload,
  X,
  Image as ImageIcon,
  Loader2,
  Send,
  Tag,
  Code,
  Palette,
  Music,
  Languages,
  Briefcase,
  ChefHat,
  Sparkles,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

interface WorkUploadProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const WorkUpload: React.FC<WorkUploadProps> = ({ isOpen, onClose, onSuccess }) => {
  const { uploadWork, isUploading } = useCommunityStore();
  const [formData, setFormData] = useState<UploadFormData>({
    title: '',
    description: '',
    content: '',
    skill: 'programming',
    tags: [],
    images: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const skillOptions = [
    { value: 'programming', label: '编程开发', icon: Code, color: 'from-blue-500 to-indigo-500', bgColor: 'bg-blue-50' },
    { value: 'design', label: '艺术设计', icon: Palette, color: 'from-pink-500 to-rose-500', bgColor: 'bg-pink-50' },
    { value: 'music', label: '音乐演奏', icon: Music, color: 'from-violet-500 to-purple-500', bgColor: 'bg-violet-50' },
    { value: 'language', label: '语言学习', icon: Languages, color: 'from-emerald-500 to-teal-500', bgColor: 'bg-emerald-50' },
    { value: 'business', label: '商业技能', icon: Briefcase, color: 'from-amber-500 to-orange-500', bgColor: 'bg-amber-50' },
    { value: 'cooking', label: '烹饪美食', icon: ChefHat, color: 'from-red-500 to-pink-500', bgColor: 'bg-red-50' },
  ];

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    addImages(files);
  };

  const addImages = (files: File[]) => {
    const validFiles = files.filter(file => file.type.startsWith('image/'));
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...validFiles].slice(0, 9),
    }));
  };

  const handleImageRemove = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    addImages(files);
  };

  const handleTagAdd = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput('');
    }
  };

  const handleTagRemove = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim() || !formData.content.trim()) {
      alert('请填写完整的作品信息');
      return;
    }

    if (formData.images.length === 0) {
      alert('请至少上传一张作品图片');
      return;
    }

    try {
      await uploadWork(formData);
      onSuccess?.();
      onClose();
      setFormData({
        title: '',
        description: '',
        content: '',
        skill: 'programming',
        tags: [],
        images: [],
      });
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('上传失败:', error);
      alert('上传失败，请重试');
    }
  };

  if (!isOpen) return null;

  const currentSkill = skillOptions.find(s => s.value === formData.skill);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        {/* 背景遮罩 */}
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

        {/* 弹窗内容 */}
        <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* 头部 */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">发布作品</h2>
                <p className="text-sm text-gray-500">分享你的学习成果，与社区一起成长</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white rounded-xl transition-colors shadow-sm"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 左侧：基本信息 */}
              <div className="space-y-6">
                {/* 作品标题 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    作品标题 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all"
                    placeholder="给你的作品起个响亮的标题"
                    maxLength={100}
                  />
                  <div className="text-right text-xs text-gray-400 mt-1">
                    {formData.title.length}/100
                  </div>
                </div>

                {/* 作品描述 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    作品描述 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all resize-none"
                    placeholder="简要描述你的作品特点和亮点"
                    rows={3}
                    maxLength={200}
                  />
                  <div className="text-right text-xs text-gray-400 mt-1">
                    {formData.description.length}/200
                  </div>
                </div>

                {/* 技能领域 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    技能领域 <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {skillOptions.map((skill) => {
                      const Icon = skill.icon;
                      const isSelected = formData.skill === skill.value;
                      return (
                        <button
                          key={skill.value}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, skill: skill.value }))}
                          className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all duration-300 ${
                            isSelected
                              ? `border-indigo-500 bg-gradient-to-br ${skill.color} text-white shadow-lg`
                              : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-gray-500'}`} />
                          <span className={`text-xs font-medium ${isSelected ? 'text-white' : 'text-gray-600'}`}>
                            {skill.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 详细介绍 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    详细介绍 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all resize-none"
                    placeholder="详细介绍你的创作过程、技术要点、设计理念等..."
                    rows={5}
                  />
                </div>
              </div>

              {/* 右侧：图片和标签 */}
              <div className="space-y-6">
                {/* 作品图片 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    作品图片 <span className="text-red-500">*</span>
                    <span className="text-gray-400 font-normal ml-2">(最多9张)</span>
                  </label>

                  {/* 已上传图片预览 */}
                  {formData.images.length > 0 && (
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {formData.images.map((image, index) => (
                        <div key={index} className="relative group aspect-square">
                          <img
                            src={URL.createObjectURL(image)}
                            alt={`上传的图片${index + 1}`}
                            className="w-full h-full object-cover rounded-xl"
                          />
                          <button
                            type="button"
                            onClick={() => handleImageRemove(index)}
                            className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 shadow-lg"
                          >
                            <X className="w-3 h-3" />
                          </button>
                          <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/50 text-white text-xs rounded-lg">
                            {index + 1}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* 上传区域 */}
                  {formData.images.length < 9 && (
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`relative border-2 border-dashed rounded-2xl p-8 transition-all duration-300 ${
                        dragOver
                          ? 'border-indigo-500 bg-indigo-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageSelect}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="flex flex-col items-center justify-center cursor-pointer"
                      >
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                          dragOver ? 'bg-indigo-100' : 'bg-gray-100'
                        }`}>
                          <Upload className={`w-8 h-8 transition-colors ${
                            dragOver ? 'text-indigo-600' : 'text-gray-400'
                          }`} />
                        </div>
                        <p className="text-sm font-medium text-gray-700 mb-1">
                          点击或拖拽上传图片
                        </p>
                        <p className="text-xs text-gray-400">
                          支持 JPG、PNG 格式，单个文件不超过 10MB
                        </p>
                      </label>
                    </div>
                  )}
                </div>

                {/* 作品标签 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    作品标签
                    <span className="text-gray-400 font-normal ml-2">(添加标签让更多人发现)</span>
                  </label>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <div className="flex-1 relative">
                        <Tag className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="text"
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleTagAdd())}
                          className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all"
                          placeholder="输入标签后按回车添加"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleTagAdd}
                        className="px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors font-medium text-gray-600"
                      >
                        添加
                      </button>
                    </div>

                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.map((tag) => (
                          <span
                            key={tag}
                            className="flex items-center gap-2 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-sm font-medium"
                          >
                            #{tag}
                            <button
                              type="button"
                              onClick={() => handleTagRemove(tag)}
                              className="p-0.5 hover:bg-indigo-200 rounded transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 提示信息 */}
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-800">
                      <p className="font-medium mb-1">发布提示</p>
                      <ul className="space-y-1 text-amber-700">
                        <li>• 确保图片清晰，能展示作品细节</li>
                        <li>• 标题和描述要简洁明了</li>
                        <li>• 选择合适的技能领域和标签</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={isUploading}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>发布中...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>发布作品</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default WorkUpload;
