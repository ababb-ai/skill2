const fs = require('fs');
const path = require('path');

// 创建SVG占位图片
function createPlaceholderSVG(width, height, text, color = '#3B82F6') {
  const svg = `
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="${color}" opacity="0.1"/>
  <rect width="100%" height="100%" fill="none" stroke="${color}" stroke-width="2"/>
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="16" text-anchor="middle" dy=".3em" fill="${color}">
    ${text}
  </text>
</svg>`;
  return svg;
}

// 确保目录存在
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// 图片映射
const images = [
  // 编程课程
  { path: 'public/images/courses/javascript-complete.jpg', width: 400, height: 300, text: 'JavaScript 完全开发指南', color: '#F59E0B' },
  { path: 'public/images/courses/react-advanced.jpg', width: 400, height: 300, text: 'React 框架实战开发', color: '#3B82F6' },
  { path: 'public/images/courses/python-data.jpg', width: 400, height: 300, text: 'Python 数据分析入门', color: '#10B981' },
  { path: 'public/images/courses/java-enterprise.jpg', width: 400, height: 300, text: 'Java 企业级开发实战', color: '#EF4444' },
  { path: 'public/images/courses/ml-intro.jpg', width: 400, height: 300, text: '机器学习入门', color: '#8B5CF6' },
  { path: 'public/images/courses/frontend-fullstack.jpg', width: 400, height: 300, text: '前端开发全栈', color: '#F97316' },
  
  // 艺术设计课程
  { path: 'public/images/courses/uiux-design.jpg', width: 400, height: 300, text: 'UI/UX设计全栈实战', color: '#8B5CF6' },
  { path: 'public/images/courses/photoshop-retouch.jpg', width: 400, height: 300, text: 'Photoshop商业修图高级班', color: '#3B82F6' },
  { path: 'public/images/courses/illustration.jpg', width: 400, height: 300, text: '插画设计入门到精通', color: '#EC4899' },
  { path: 'public/images/courses/brand-design.jpg', width: 400, height: 300, text: '品牌视觉设计系统', color: '#F59E0B' },
  
  // 音乐乐器课程
  { path: 'public/images/courses/guitar-mastery.jpg', width: 400, height: 300, text: '吉他入门到精通系统课程', color: '#F97316' },
  { path: 'public/images/courses/piano-classical.jpg', width: 400, height: 300, text: '钢琴古典演奏大师班', color: '#3B82F6' },
  { path: 'public/images/courses/violin-basics.jpg', width: 400, height: 300, text: '小提琴演奏基础入门', color: '#8B5CF6' },
  { path: 'public/images/courses/drums-rhythm.jpg', width: 400, height: 300, text: '架子鼓节奏训练课程', color: '#10B981' },
  
  // 编程书籍
  { path: 'public/images/books/javascript-advanced.jpg', width: 300, height: 400, text: 'JavaScript高级程序设计', color: '#F59E0B' },
  { path: 'public/images/books/react-redux.jpg', width: 300, height: 400, text: '深入浅出React和Redux', color: '#3B82F6' },
  { path: 'public/images/books/python-crash.jpg', width: 300, height: 400, text: 'Python编程：从入门到实践', color: '#10B981' },
  { path: 'public/images/books/algorithms.jpg', width: 300, height: 400, text: '算法导论', color: '#8B5CF6' },
  
  // 设计工具
  { path: 'public/images/tools/figma-plugins.jpg', width: 400, height: 300, text: 'Figma高级插件套装', color: '#8B5CF6' },
  { path: 'public/images/tools/adobe-toolkit.jpg', width: 400, height: 300, text: 'Adobe Creative Cloud工具包', color: '#3B82F6' },
  { path: 'public/images/tools/3d-materials.jpg', width: 400, height: 300, text: '3D建模材质库', color: '#10B981' },
  { path: 'public/images/tools/vscode-plugins.jpg', width: 400, height: 300, text: 'VS Code 高效开发插件包', color: '#3B82F6' },
  { path: 'public/images/tools/git-toolkit.jpg', width: 400, height: 300, text: 'Git版本控制实战工具包', color: '#F97316' },
  { path: 'public/images/tools/editor-plugins.jpg', width: 400, height: 300, text: '代码编辑器插件套装', color: '#10B981' },
  
  // 音乐工具
  { path: 'public/images/tools/guitar-pro.jpg', width: 400, height: 300, text: 'Guitar Pro 专业制谱软件', color: '#F97316' },
  { path: 'public/images/tools/earmaster.jpg', width: 400, height: 300, text: 'EarMaster 听力训练大师', color: '#3B82F6' },
  { path: 'public/images/tools/tuner-metronome.jpg', width: 400, height: 300, text: '调音器节拍器套装', color: '#8B5CF6' },
  
  // 设计模板
  { path: 'public/images/templates/ppt-business.jpg', width: 400, height: 300, text: '商务PPT模板合集', color: '#F59E0B' },
  { path: 'public/images/templates/poster-design.jpg', width: 400, height: 300, text: '海报设计模板库', color: '#EC4899' },
  { path: 'public/images/templates/ui-components.jpg', width: 400, height: 300, text: 'UI界面设计组件库', color: '#8B5CF6' },
  
  // 音乐曲谱
  { path: 'public/images/sheets/piano-classical.jpg', width: 400, height: 300, text: '古典钢琴曲谱大全', color: '#3B82F6' },
  { path: 'public/images/sheets/guitar-popular.jpg', width: 400, height: 300, text: '流行吉他弹唱谱精选', color: '#F97316' },
  { path: 'public/images/sheets/jazz-standards.jpg', width: 400, height: 300, text: '爵士乐标准曲谱集', color: '#8B5CF6' },
  
  // 音乐音频
  { path: 'public/images/audio/backing-tracks.jpg', width: 400, height: 300, text: '高品质伴奏音轨库', color: '#10B981' },
  { path: 'public/images/audio/drum-patterns.jpg', width: 400, height: 300, text: '律动训练鼓点素材', color: '#F97316' },
  { path: 'public/images/audio/classical-collection.jpg', width: 400, height: 300, text: '古典音乐名曲集锦', color: '#3B82F6' },
  
  // 乐器配件
  { path: 'public/images/instruments/guitar-strings.jpg', width: 400, height: 300, text: '专业吉他弦套装', color: '#F97316' },
  { path: 'public/images/instruments/tuner-clip.jpg', width: 400, height: 300, text: '电子调音夹套装', color: '#8B5CF6' },
  
  // 设计素材
  { path: 'public/images/assets/texture-pack.jpg', width: 400, height: 300, text: '高清纹理贴图合集', color: '#6B7280' },
  { path: 'public/images/assets/icon-library.jpg', width: 400, height: 300, text: '创意图标素材库', color: '#3B82F6' },
  { path: 'public/images/assets/photo-bg.jpg', width: 400, height: 300, text: '摄影背景图素材', color: '#10B981' },
  
  // 设计画笔
  { path: 'public/images/brushes/procreate-watercolor.jpg', width: 400, height: 300, text: 'Procreate水彩画笔套装', color: '#EC4899' },
  { path: 'public/images/brushes/ps-pencil.jpg', width: 400, height: 300, text: 'Photoshop铅笔素描画笔', color: '#6B7280' },
  
  // 会员
  { path: 'public/images/membership/gold.jpg', width: 400, height: 300, text: '黄金会员年卡', color: '#F59E0B' },
  { path: 'public/images/membership/silver.jpg', width: 400, height: 300, text: '白银会员月卡', color: '#6B7280' },
  
  // 资源
  { path: 'public/images/resources/ui-kit.jpg', width: 400, height: 300, text: 'UI设计素材包', color: '#EC4899' }
];

// 生成所有图片
images.forEach(image => {
  const dir = path.dirname(image.path);
  ensureDir(dir);
  
  const svg = createPlaceholderSVG(image.width, image.height, image.text, image.color);
  const svgPath = image.path.replace('.jpg', '.svg');
  fs.writeFileSync(svgPath, svg);
  
  console.log(`Generated: ${svgPath}`);
});

console.log('All placeholder images generated!');