"use client";

import { useState } from 'react';
import { TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';

interface Skill {
  name: string;
  users: number;
  growth: string;
}

interface SkillsCarouselProps {
  skills: Skill[];
  onSkillClick: (skillName: string) => void;
}

const SkillsCarousel: React.FC<SkillsCarouselProps> = ({ skills, onSkillClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // 桌面端显示4个，移动端显示1个
  const itemsPerPage = 4;
  const totalItems = skills.length;
  const maxIndex = totalItems - itemsPerPage;

  const nextSlide = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative">
      {/* 左侧按钮 */}
      <button
        onClick={prevSlide}
        disabled={currentIndex <= 0}
        className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center transition-all duration-200 ${
          currentIndex > 0 
            ? 'hover:bg-orange-50 hover:text-orange-600 hover:shadow-xl cursor-pointer' 
            : 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-50'
        }`}
        aria-label="Previous skills"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* 右侧按钮 */}
      <button
        onClick={nextSlide}
        disabled={currentIndex >= maxIndex}
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center transition-all duration-200 ${
          currentIndex < maxIndex 
            ? 'hover:bg-orange-50 hover:text-orange-600 hover:shadow-xl cursor-pointer' 
            : 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-50'
        }`}
        aria-label="Next skills"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* 滑动容器 */}
      <div className="overflow-hidden mx-12">
        <div 
          className="flex transition-transform duration-300 ease-out gap-6"
          style={{
            transform: `translateX(-${currentIndex * 25}%)`
          }}
        >
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex-none w-1/4"
            >
              <div 
                className="flex items-center justify-between p-6 bg-white rounded-xl shadow-md hover:shadow-xl hover:border-orange-200 border border-transparent transition-all duration-300 cursor-pointer transform hover:-translate-y-1 h-full"
                onClick={() => onSkillClick(skill.name)}
              >
                <div className="flex items-center space-x-4">
                  <div>
                    <div className="text-lg font-semibold text-gray-900 mb-1">{skill.name}</div>
                    <div className="text-sm text-gray-600">{skill.users.toLocaleString()}人学习</div>
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-green-600 font-medium">
                  <TrendingUp className="h-4 w-4" />
                  <span>{skill.growth}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 指示器 */}
      <div className="flex justify-center items-center space-x-2 mt-6">
        {Array.from({ length: maxIndex + 1 }, (_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              i === currentIndex ? 'bg-orange-500 w-8' : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* 进度条 */}
      <div className="mt-4">
        <div className="w-full bg-gray-200 rounded-full h-1">
          <div 
            className="bg-gradient-to-r from-orange-500 to-blue-500 h-1 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / (maxIndex + 1)) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default SkillsCarousel;