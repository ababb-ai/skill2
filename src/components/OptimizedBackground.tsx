"use client";

import { useState, useEffect } from 'react';

interface OptimizedBackgroundProps {
  imageUrl: string;
  fallbackColor?: string;
  opacity?: number;
  children?: React.ReactNode;
  className?: string;
}

const OptimizedBackground: React.FC<OptimizedBackgroundProps> = ({
  imageUrl,
  fallbackColor = '#f9fafb',
  opacity = 1,
  children,
  className = ''
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    // 检测元素是否在视口中
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('bg-container');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;

    // 预加载图片
    const img = new Image();
    img.src = imageUrl;
    
    img.onload = () => {
      setIsLoaded(true);
    };
    
    img.onerror = () => {
      console.warn('Failed to load background image:', imageUrl);
    };

    // 设置CSS变量
    if (isLoaded) {
      document.documentElement.style.setProperty('--bg-image', `url('${imageUrl}')`);
    }
  }, [imageUrl, isInView]);

  return (
    <div 
      id="bg-container"
      className={`relative overflow-hidden ${className}`}
      style={{
        backgroundColor: fallbackColor,
        opacity: isLoaded ? opacity : 0.7
      }}
    >
      {/* 加载占位 */}
      {!isLoaded && (
        <div 
          className="absolute inset-0 bg-loading"
          style={{ backgroundColor: fallbackColor }}
        />
      )}
      
      {/* 背景图片 */}
      {isInView && (
        <div 
          className={`absolute inset-0 bg-image-optimized lazy-bg ${isLoaded ? 'loaded' : ''}`}
          style={{
            '--bg-image': `url('${imageUrl}')`,
            opacity: opacity
          } as React.CSSProperties}
        />
      )}
      
      {/* 内容 */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default OptimizedBackground;