'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const footerLinks = {
    product: [
      { name: '功能特色', href: '/features' },
      { name: '技能分类', href: '/skills' },
      { name: '成功案例', href: '/success-stories' },
      { name: '价格方案', href: '/pricing' },
    ],
    community: [
      { name: '社区论坛', href: '/community' },
      { name: '学习小组', href: '/groups' },
      { name: '导师计划', href: '/mentors' },
      { name: '挑战活动', href: '/challenges' },
    ],
    resources: [
      { name: '学习指南', href: '/guides' },
      { name: '视频教程', href: '/tutorials' },
      { name: '博客文章', href: '/blog' },
      { name: '帮助中心', href: '/help' },
    ],
    company: [
      { name: '关于我们', href: '/about' },
      { name: '联系方式', href: '/contact' },
      { name: '加入我们', href: '/careers' },
      { name: '媒体报道', href: '/press' },
    ],
  };

  const socialLinks = [
    { name: '微信', icon: '💬', href: '#' },
    { name: '微博', icon: '📱', href: '#' },
    { name: '知乎', icon: '🧠', href: '#' },
    { name: 'B站', icon: '📺', href: '#' },
    { name: 'GitHub', icon: '💻', href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
      {/* 主要内容区域 */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* 品牌介绍 */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Link href="/" className="inline-block mb-4">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  一万小时
                </h2>
              </Link>
              <p className="text-gray-300 mb-6 leading-relaxed">
                AI驱动的沉浸式技能成长社区，让每一天的练习都有意义。
                与千万学习者一起，用一万小时成就更好的自己。
              </p>
              
              {/* 订阅表单 */}
              <form onSubmit={handleSubscribe} className="space-y-3">
                <p className="text-sm text-gray-300 font-medium">订阅我们的学习资讯</p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="输入您的邮箱"
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all"
                    required
                  />
                  <button
                    type="submit"
                    className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 transition-all transform hover:scale-105 active:scale-95"
                  >
                    订阅
                  </button>
                </div>
                {isSubscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-green-400 text-sm"
                  >
                    订阅成功！感谢您的关注 🎉
                  </motion.p>
                )}
              </form>
            </motion.div>
          </div>

          {/* 链接列 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-blue-300">产品功能</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 h-0.5 bg-blue-400 transition-all duration-200 mr-0 group-hover:mr-2"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-purple-300">社区</h3>
            <ul className="space-y-2">
              {footerLinks.community.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-purple-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 h-0.5 bg-purple-400 transition-all duration-200 mr-0 group-hover:mr-2"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-green-300">学习资源</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-green-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 h-0.5 bg-green-400 transition-all duration-200 mr-0 group-hover:mr-2"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* 社交媒体链接 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">关注我们:</span>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all transform hover:scale-110 group"
                    aria-label={social.name}
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-white transition-colors">
                隐私政策
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                服务条款
              </Link>
              <Link href="/sitemap" className="hover:text-white transition-colors">
                网站地图
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 版权信息 */}
      <div className="bg-black/30 border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © 2024 一万小时. All rights reserved. Made with ❤️ by learners, for learners.
              </p>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>累计学习时长: 1,234,567 小时</span>
              <span>•</span>
              <span>活跃学习者: 89,012</span>
              <span>•</span>
              <span>今日练习: 5,678 次</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 装饰性背景元素 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
};

export default Footer;