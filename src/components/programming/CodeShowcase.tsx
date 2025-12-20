"use client";

import { useState } from "react";
import { 
  Code2, 
  Star, 
  Heart, 
  MessageCircle,
  User,
  Clock,
  Eye,
  Github,
  ExternalLink
} from "lucide-react";

interface CodeSnippet {
  id: string;
  title: string;
  author: string;
  language: string;
  code: string;
  description: string;
  likes: number;
  views: number;
  comments: number;
  tags: string[];
  createdAt: string;
}

const mockCodeSnippets: CodeSnippet[] = [
  {
    id: "1",
    title: "React Hook表单验证",
    author: "张小明",
    language: "JavaScript",
    code: `const useForm = (initialValues) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  
  const validate = () => {
    // 验证逻辑
    return true;
  };
  
  return { values, errors, validate };
};`,
    description: "一个简单的自定义React Hook，用于表单验证和状态管理",
    likes: 234,
    views: 1523,
    comments: 45,
    tags: ["React", "Hooks", "表单"],
    createdAt: "2小时前"
  },
  {
    id: "2", 
    title: "Python异步编程示例",
    author: "李小红",
    language: "Python",
    code: `import asyncio
import aiohttp

async def fetch_data(url):
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            return await response.json()

async def main():
    urls = ['url1', 'url2', 'url3']
    tasks = [fetch_data(url) for url in urls]
    results = await asyncio.gather(*tasks)
    return results`,
    description: "使用Python的asyncio进行异步HTTP请求的示例",
    likes: 189,
    views: 987,
    comments: 23,
    tags: ["Python", "异步", "HTTP"],
    createdAt: "5小时前"
  },
  {
    id: "3",
    title: "Docker Compose配置",
    author: "王大力",
    language: "YAML",
    code: `version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    depends_on:
      - db
  db:
    image: postgres:13
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:`,
    description: "一个包含Web应用和PostgreSQL数据库的Docker Compose配置",
    likes: 156,
    views: 743,
    comments: 18,
    tags: ["Docker", "DevOps", "容器化"],
    createdAt: "1天前"
  }
];

const CodeShowcase: React.FC = () => {
  const [selectedSnippet, setSelectedSnippet] = useState<CodeSnippet | null>(mockCodeSnippets[0]);
  const [activeTab, setActiveTab] = useState<'latest' | 'popular' | 'trending'>('latest');

  const getLanguageColor = (language: string) => {
    switch (language) {
      case 'JavaScript': return 'bg-yellow-100 text-yellow-800';
      case 'Python': return 'bg-blue-100 text-blue-800';
      case 'YAML': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">最新代码分享</h3>
        <div className="flex space-x-2">
          {[
            { key: 'latest', label: '最新' },
            { key: 'popular', label: '热门' },
            { key: 'trending', label: '趋势' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                activeTab === tab.key
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 代码列表 */}
        <div className="space-y-4">
          {mockCodeSnippets.map((snippet) => (
            <div
              key={snippet.id}
              onClick={() => setSelectedSnippet(snippet)}
              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                selectedSnippet?.id === snippet.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-medium text-gray-900">{snippet.title}</h4>
                  <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                    <User className="h-3 w-3" />
                    <span>{snippet.author}</span>
                    <Clock className="h-3 w-3" />
                    <span>{snippet.createdAt}</span>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded ${getLanguageColor(snippet.language)}`}>
                  {snippet.language}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{snippet.description}</p>
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <Heart className="h-3 w-3" />
                  <span>{snippet.likes}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MessageCircle className="h-3 w-3" />
                  <span>{snippet.comments}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Eye className="h-3 w-3" />
                  <span>{snippet.views}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {snippet.tags.map((tag, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 代码预览 */}
        <div className="bg-white border border-gray-200 rounded-lg">
          {selectedSnippet && (
            <div className="h-full">
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{selectedSnippet.title}</h4>
                    <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                      <User className="h-3 w-3" />
                      <span>{selectedSnippet.author}</span>
                      <span className={`px-2 py-1 text-xs rounded ${getLanguageColor(selectedSnippet.language)}`}>
                        {selectedSnippet.language}
                      </span>
                    </div>
                  </div>
                  <button className="flex items-center space-x-1 text-blue-500 hover:text-blue-600">
                    <Github className="h-4 w-4" />
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                  <pre>{selectedSnippet.code}</pre>
                </div>
                
                <div className="mt-4">
                  <p className="text-gray-600 mb-4">{selectedSnippet.description}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-1 text-gray-500 hover:text-red-500">
                        <Heart className="h-4 w-4" />
                        <span className="text-sm">{selectedSnippet.likes}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-500">
                        <MessageCircle className="h-4 w-4" />
                        <span className="text-sm">{selectedSnippet.comments}</span>
                      </button>
                    </div>
                    <button className="text-blue-500 hover:text-blue-600 text-sm font-medium">
                      查看完整代码
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeShowcase;