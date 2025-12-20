"use client";

import { useState, useEffect } from "react";
import { Users, MessageCircle, Globe, Clock, Star, Filter, Search, Send, User } from "lucide-react";

interface Partner {
  id: string;
  name: string;
  age: number;
  country: string;
  flag: string;
  nativeLanguage: string;
  learningLanguage: string;
  targetLanguageLevel: string;
  availability: string[];
  interests: string[];
  rating: number;
  reviews: number;
  description: string;
  lastActive: string;
  isOnline: boolean;
}

const LanguageExchange = () => {
  const [partners] = useState<Partner[]>([
    {
      id: '1',
      name: 'Emma Wilson',
      age: 28,
      country: '英国',
      flag: '🇬🇧',
      nativeLanguage: '英语',
      learningLanguage: '中文',
      targetLanguageLevel: '中级',
      availability: ['周一晚上', '周三晚上', '周末'],
      interests: ['旅行', '摄影', '美食', '电影'],
      rating: 4.8,
      reviews: 156,
      description: '我是一个热爱学习的英语母语者，想找中文学习伙伴进行语言交换。我可以帮助你练习英语口语，希望你能教我中文！',
      lastActive: '2小时前',
      isOnline: true
    },
    {
      id: '2',
      name: '田中太郎',
      age: 25,
      country: '日本',
      flag: '🇯🇵',
      nativeLanguage: '日语',
      learningLanguage: '英语',
      targetLanguageLevel: '初级',
      availability: ['周二下午', '周四晚上', '周末'],
      interests: ['动漫', '游戏', '音乐', '科技'],
      rating: 4.9,
      reviews: 89,
      description: '日本大学生，想提高英语水平。我可以教你日语和日本文化，寻找认真学习日语的伙伴！',
      lastActive: '30分钟前',
      isOnline: true
    },
    {
      id: '3',
      name: 'Pierre Dubois',
      age: 32,
      country: '法国',
      flag: '🇫🇷',
      nativeLanguage: '法语',
      learningLanguage: '中文',
      targetLanguageLevel: '高级',
      availability: ['工作日晚上', '周末全天'],
      interests: ['红酒', '艺术', '历史', '烹饪'],
      rating: 4.7,
      reviews: 234,
      description: '法语母语者，在中国工作生活3年。想找到中文母语者练习口语，我可以教你地道法语和法国文化！',
      lastActive: '1天前',
      isOnline: false
    },
    {
      id: '4',
      name: 'John Smith',
      age: 30,
      country: '美国',
      flag: '🇺🇸',
      nativeLanguage: '英语',
      learningLanguage: '日语',
      targetLanguageLevel: '中级',
      availability: ['周末', '晚上'],
      interests: ['篮球', '健身', '科技', '创业'],
      rating: 4.6,
      reviews: 78,
      description: '科技公司工程师，喜欢日本文化，正在学习日语。寻找日语母语者进行语言交换，我可以帮助你练习商务英语！',
      lastActive: '5小时前',
      isOnline: false
    },
    {
      id: '5',
      name: 'Sophie Martin',
      age: 26,
      country: '加拿大',
      flag: '🇨🇦',
      nativeLanguage: '英语、法语',
      learningLanguage: '西班牙语',
      targetLanguageLevel: '初级',
      availability: ['晚上', '周末'],
      interests: ['户外运动', '读书', '音乐', '旅行'],
      rating: 4.8,
      reviews: 167,
      description: '双语使用者（英语/法语），正在学习西班牙语。我可以教你英语或法语，寻找西班牙语母语者练习！',
      lastActive: '刚刚在线',
      isOnline: true
    }
  ]);

  const [filteredPartners, setFilteredPartners] = useState<Partner[]>(partners);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

  const languages = ['all', '英语', '中文', '日语', '法语', '西班牙语'];
  const levels = ['all', '初级', '中级', '高级'];

  const filterPartners = () => {
    let filtered = partners;

    if (searchQuery) {
      filtered = filtered.filter(partner =>
        partner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        partner.nativeLanguage.includes(searchQuery) ||
        partner.learningLanguage.includes(searchQuery) ||
        partner.interests.some(interest => interest.includes(searchQuery))
      );
    }

    if (selectedLanguage !== 'all') {
      filtered = filtered.filter(partner =>
        partner.nativeLanguage === selectedLanguage ||
        partner.learningLanguage === selectedLanguage
      );
    }

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(partner =>
        partner.targetLanguageLevel === selectedLevel
      );
    }

    setFilteredPartners(filtered);
  };

  useEffect(() => {
    filterPartners();
  }, [searchQuery, selectedLanguage, selectedLevel]);

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="flex items-center space-x-1 star-rating">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
        ))}
        {hasHalfStar && <Star className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
        ))}
        <span className="text-sm text-gray-600 ml-1">({rating})</span>
      </div>
    );
  };

  if (selectedPartner) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">伙伴详情</h3>
          <button
            onClick={() => setSelectedPartner(null)}
            className="text-gray-500 hover:text-gray-700"
          >
            返回列表
          </button>
        </div>

        <div className="space-y-6">
          {/* 基本信息 */}
          <div className="flex items-start space-x-4">
            <div className="text-4xl">{selectedPartner.flag}</div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h4 className="text-xl font-bold text-gray-900">{selectedPartner.name}</h4>
                {selectedPartner.isOnline && (
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                )}
              </div>
              <p className="text-gray-600 mb-2">
                {selectedPartner.age}岁 • {selectedPartner.country} • {selectedPartner.lastActive}
              </p>
              {renderStars(selectedPartner.rating)}
            </div>
          </div>

          {/* 语言信息 */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4">
            <h5 className="font-semibold text-gray-900 mb-3">语言能力</h5>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-600 mb-1">母语</div>
                <div className="font-medium text-gray-900">{selectedPartner.nativeLanguage}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">正在学习</div>
                <div className="font-medium text-gray-900">
                  {selectedPartner.learningLanguage} ({selectedPartner.targetLanguageLevel})
                </div>
              </div>
            </div>
          </div>

          {/* 个人介绍 */}
          <div>
            <h5 className="font-semibold text-gray-900 mb-2">个人介绍</h5>
            <p className="text-gray-700 leading-relaxed">{selectedPartner.description}</p>
          </div>

          {/* 兴趣爱好 */}
          <div>
            <h5 className="font-semibold text-gray-900 mb-2">兴趣爱好</h5>
            <div className="flex flex-wrap gap-2">
              {selectedPartner.interests.map((interest, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* 可用时间 */}
          <div>
            <h5 className="font-semibold text-gray-900 mb-2">可用时间</h5>
            <div className="flex flex-wrap gap-2">
              {selectedPartner.availability.map((time, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                >
                  {time}
                </span>
              ))}
            </div>
          </div>

          {/* 联系按钮 */}
          <div className="flex space-x-4 pt-4 border-t border-gray-200">
            <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
              <MessageCircle className="h-5 w-5" />
              <span>发送消息</span>
            </button>
            <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 border-2 border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors">
              <Users className="h-5 w-5" />
              <span>预约交换</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">语言交换伙伴匹配</h3>
        <Users className="h-5 w-5 text-indigo-500" />
      </div>

      {/* 搜索和筛选 */}
      <div className="space-y-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索伙伴姓名、语言或兴趣..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {languages.map(lang => (
              <option key={lang} value={lang}>
                {lang === 'all' ? '所有语言' : lang}
              </option>
            ))}
          </select>

          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {levels.map(level => (
              <option key={level} value={level}>
                {level === 'all' ? '所有水平' : level}
              </option>
            ))}
          </select>

          <button
            onClick={filterPartners}
            className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Filter className="h-4 w-4 mr-2" />
            筛选
          </button>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-indigo-50 rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-indigo-600">{filteredPartners.length}</div>
          <div className="text-xs text-gray-600">可用伙伴</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-green-600">
            {filteredPartners.filter(p => p.isOnline).length}
          </div>
          <div className="text-xs text-gray-600">在线</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-purple-600">
            {Math.round(filteredPartners.reduce((acc, p) => acc + p.rating, 0) / filteredPartners.length * 10) / 10}
          </div>
          <div className="text-xs text-gray-600">平均评分</div>
        </div>
      </div>

      {/* 伙伴列表 */}
      <div className="space-y-4">
        {filteredPartners.map((partner) => (
          <div
            key={partner.id}
            className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-all duration-200 cursor-pointer card-hover"
            onClick={() => setSelectedPartner(partner)}
          >
            <div className="flex items-start space-x-3">
              <div className="text-2xl">{partner.flag}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold text-gray-900">{partner.name}</h4>
                    {partner.isOnline && (
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    )}
                  </div>
                  <span className="text-xs text-gray-500">{partner.lastActive}</span>
                </div>

                <div className="text-sm text-gray-600 mb-2">
                  {partner.age}岁 • {partner.country}
                </div>

                <div className="text-sm mb-2">
                  <span className="font-medium">教：</span> {partner.nativeLanguage} | 
                  <span className="font-medium ml-2">学：</span> {partner.learningLanguage} ({partner.targetLanguageLevel})
                </div>

                <div className="flex items-center justify-between">
                  {renderStars(partner.rating)}
                  <span className="text-xs text-gray-500">{partner.reviews} 条评价</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPartners.length === 0 && (
        <div className="text-center py-8">
          <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">没有找到匹配的伙伴</p>
          <p className="text-sm text-gray-400 mt-1">尝试调整筛选条件</p>
        </div>
      )}
    </div>
  );
};

export default LanguageExchange;