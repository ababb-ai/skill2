"use client";

import { useState } from "react";
import { 
  Users, 
  Briefcase, 
  MessageCircle, 
  Calendar,
  MapPin,
  Star,
  Search,
  Filter,
  Send,
  UserPlus,
  Building2,
  Target,
  TrendingUp,
  Clock,
  CheckCircle,
  X,
  Link
} from "lucide-react";

interface Contact {
  id: string;
  name: string;
  title: string;
  company: string;
  industry: string;
  location: string;
  experience: string;
  skills: string[];
  interests: string[];
  connections: number;
  rating: number;
  bio: string;
  avatar: string;
  available: boolean;
  lastActive: string;
}

interface Opportunity {
  id: string;
  title: string;
  company: string;
  type: 'partnership' | 'investment' | 'collaboration' | 'mentorship';
  category: string;
  location: string;
  remote: boolean;
  description: string;
  requirements: string[];
  benefits: string[];
  deadline: string;
  status: 'open' | 'closing' | 'closed';
  applicants: number;
}

const Networking = () => {
  const [activeTab, setActiveTab] = useState<'contacts' | 'opportunities'>('contacts');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [messageContent, setMessageContent] = useState('');
  const [linkReason, setLinkReason] = useState('');

  const contacts: Contact[] = [
    {
      id: '1',
      name: '张伟',
      title: 'CEO',
      company: '科技创新有限公司',
      industry: '人工智能',
      location: '北京',
      experience: '15年',
      skills: ['AI战略', '团队管理', '融资', '产品管理'],
      interests: ['AI技术', '创业', '投资', '技术趋势'],
      connections: 1250,
      rating: 4.8,
      bio: '专注AI领域15年，成功带领公司完成B轮融资，在人工智能和机器学习领域有深厚的技术背景和商业经验。',
      avatar: '👨‍💼',
      available: true,
      lastActive: '2小时前'
    },
    {
      id: '2',
      name: '李娜',
      title: '产品总监',
      company: '互联网金融集团',
      industry: '金融科技',
      location: '上海',
      experience: '10年',
      skills: ['产品设计', '用户研究', '数据分析', '敏捷开发'],
      interests: ['产品设计', '用户体验', '金融科技', '创新'],
      connections: 890,
      rating: 4.7,
      bio: '金融科技产品专家，主导多个千万级用户产品的设计和运营，擅长将复杂技术转化为用户友好的产品。',
      avatar: '👩‍💼',
      available: true,
      lastActive: '30分钟前'
    },
    {
      id: '3',
      name: '王强',
      title: '投资合伙人',
      company: '创投基金',
      industry: '投资',
      location: '深圳',
      experience: '12年',
      skills: ['投资分析', '项目评估', '商业谈判', '投后管理'],
      interests: ['创业投资', '科技趋势', '商业模式', '团队建设'],
      connections: 2100,
      rating: 4.9,
      bio: '专注于早期科技投资，成功投资多个独角兽企业，在TMT和人工智能领域有丰富的投资经验。',
      avatar: '👨‍💻',
      available: false,
      lastActive: '1天前'
    },
    {
      id: '4',
      name: '陈雨',
      title: '市场总监',
      company: '电商平台',
      industry: '电子商务',
      location: '杭州',
      experience: '8年',
      skills: ['品牌营销', '数字营销', '用户增长', '内容营销'],
      interests: ['品牌建设', '增长黑客', '社交媒体', '内容创作'],
      connections: 650,
      rating: 4.6,
      bio: '电商营销专家，擅长全渠道营销策略制定，成功打造多个爆款营销案例，用户增长经验丰富。',
      avatar: '👩‍🎨',
      available: true,
      lastActive: '5小时前'
    },
    {
      id: '5',
      name: '刘明',
      title: '技术副总裁',
      company: '云计算公司',
      industry: '云计算',
      location: '成都',
      experience: '14年',
      skills: ['云计算', '架构设计', 'DevOps', '团队管理'],
      interests: ['开源技术', '系统架构', '技术创新', '团队培养'],
      connections: 980,
      rating: 4.8,
      bio: '云计算架构专家，主导多个大型分布式系统设计和实施，在云原生和微服务领域有深厚技术积累。',
      avatar: '👨‍🔧',
      available: true,
      lastActive: '刚刚在线'
    }
  ];

  const opportunities: Opportunity[] = [
    {
      id: '1',
      title: 'AI产品技术合作',
      company: '智能科技公司',
      type: 'collaboration',
      category: '技术合作',
      location: '北京',
      remote: true,
      description: '寻找在自然语言处理和计算机视觉领域有技术优势的合作伙伴，共同开发下一代AI产品。',
      requirements: [
        '在AI领域有3年以上研发经验',
        '拥有核心技术和专利',
        '团队规模不少于10人',
        '有成功产品案例'
      ],
      benefits: [
        '技术入股机会',
        '共享市场资源',
        '联合研发资金支持',
        '品牌合作推广'
      ],
      deadline: '2024-12-31',
      status: 'open',
      applicants: 23
    },
    {
      id: '2',
      title: '早期项目天使投资',
      company: '创新投资基金',
      type: 'investment',
      category: '投资机会',
      location: '上海',
      remote: true,
      description: '寻找有潜力的早期科技创业项目，提供种子轮资金支持和全方位创业辅导。',
      requirements: [
        '创新型科技项目',
        '有核心团队和技术',
        '市场前景广阔',
        '融资需求在100-500万'
      ],
      benefits: [
        '种子轮投资100-500万',
        '专业创业导师指导',
        '产业资源对接',
        '后续融资支持'
      ],
      deadline: '2024-12-15',
      status: 'closing',
      applicants: 45
    },
    {
      id: '3',
      title: '战略合作伙伴招募',
      company: '供应链科技企业',
      type: 'partnership',
      category: '商业合作',
      location: '深圳',
      remote: false,
      description: '招募供应链领域的战略合作伙伴，共同打造数字化供应链生态系统。',
      requirements: [
        '供应链相关行业经验',
        '有一定的客户基础',
        '愿意数字化转型升级',
        '企业文化匹配'
      ],
      benefits: [
        '技术平台免费使用',
        '客户资源共享',
        '联合品牌推广',
        '收益分成机制'
      ],
      deadline: '2025-01-15',
      status: 'open',
      applicants: 18
    },
    {
      id: '4',
      title: '创业导师计划',
      company: '创业孵化器',
      type: 'mentorship',
      category: '导师指导',
      location: '线上',
      remote: true,
      description: '邀请成功企业家担任创业导师，为早期创业者提供指导和资源支持。',
      requirements: [
        '有成功创业经验',
        '愿意分享经验',
        '每月能投入10小时',
        '在特定领域有专长'
      ],
      benefits: [
        '导师津贴',
        '项目股权机会',
        '个人品牌提升',
        '行业影响力扩大'
      ],
      deadline: '2024-12-20',
      status: 'open',
      applicants: 67
    }
  ];

  const industries = [
    'all', '人工智能', '金融科技', '投资', '电子商务', '云计算'
  ];

  const filteredContacts = contacts.filter(contact => {
    const matchesIndustry = selectedIndustry === 'all' || contact.industry === selectedIndustry;
    const matchesSearch = contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesIndustry && matchesSearch;
  });

  const filteredOpportunities = opportunities.filter(opportunity => {
    const matchesSearch = opportunity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         opportunity.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         opportunity.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="flex items-center space-x-1">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
        ))}
        {hasHalfStar && <Star className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />}
        {[...Array(5 - fullStars - (hasHalfStar ? 1 : 0))].map((_, i) => (
          <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
        ))}
        <span className="text-sm text-gray-600 ml-1">({rating})</span>
      </div>
    );
  };

  const renderContactCard = (contact: Contact) => (
    <div
      key={contact.id}
      onClick={() => setSelectedContact(contact)}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 cursor-pointer hover:shadow-xl transition-all duration-200 card-hover"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">{contact.avatar}</div>
          <div>
            <h4 className="text-lg font-bold text-gray-900">{contact.name}</h4>
            <p className="text-sm text-gray-600">{contact.title}</p>
          </div>
        </div>
        {contact.available && (
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        )}
      </div>

      <div className="text-sm text-gray-600 mb-3">
        <div className="flex items-center mb-1">
          <Building2 className="h-4 w-4 mr-2" />
          {contact.company}
        </div>
        <div className="flex items-center mb-1">
          <MapPin className="h-4 w-4 mr-2" />
          {contact.location}
        </div>
        <div className="flex items-center">
          <Briefcase className="h-4 w-4 mr-2" />
          {contact.experience}经验
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-700 text-sm leading-relaxed line-clamp-2">
          {contact.bio}
        </p>
      </div>

      <div className="flex flex-wrap gap-1 mb-4">
        {contact.skills.slice(0, 3).map((skill, index) => (
          <span key={index} className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-xs">
            {skill}
          </span>
        ))}
        {contact.skills.length > 3 && (
          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
            +{contact.skills.length - 3}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {renderStars(contact.rating)}
          <div className="text-sm text-gray-600">
            <Users className="h-4 w-4 inline mr-1" />
            {contact.connections}
          </div>
        </div>
        <div className="text-xs text-gray-500">
          {contact.lastActive}
        </div>
      </div>
    </div>
  );

  const renderOpportunityCard = (opportunity: Opportunity) => {
    const statusColors = {
      open: 'bg-green-100 text-green-800',
      closing: 'bg-yellow-100 text-yellow-800',
      closed: 'bg-red-100 text-red-800'
    };

    const typeIcons = {
      partnership: <Users className="h-4 w-4" />,
      investment: <TrendingUp className="h-4 w-4" />,
      collaboration: <Target className="h-4 w-4" />,
      mentorship: <Briefcase className="h-4 w-4" />
    };

    return (
      <div
        key={opportunity.id}
        onClick={() => setSelectedOpportunity(opportunity)}
        className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 cursor-pointer hover:shadow-xl transition-all duration-200 card-hover"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-1">{opportunity.title}</h4>
            <p className="text-sm text-gray-600">{opportunity.company}</p>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[opportunity.status]}`}>
            {opportunity.status === 'open' ? '开放中' : 
             opportunity.status === 'closing' ? '即将关闭' : '已关闭'}
          </span>
        </div>

        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            {typeIcons[opportunity.type]}
            <span className="ml-1">{opportunity.category}</span>
          </div>
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            {opportunity.location}
          </div>
          {opportunity.remote && (
            <div className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
              可远程
            </div>
          )}
        </div>

        <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3">
          {opportunity.description}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center bg-gray-50 rounded-lg p-3">
            <div className="text-lg font-bold text-gray-900">{opportunity.applicants}</div>
            <div className="text-xs text-gray-600">申请人数</div>
          </div>
          <div className="text-center bg-gray-50 rounded-lg p-3">
            <div className="text-lg font-bold text-gray-900">
              {new Date(opportunity.deadline).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })}
            </div>
            <div className="text-xs text-gray-600">截止日期</div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-indigo-600 text-sm font-medium">
            <Send className="h-4 w-4 mr-1" />
            查看详情
          </div>
          <Clock className="h-4 w-4 text-gray-400" />
        </div>
      </div>
    );
  };

  const renderContactDetail = () => {
    if (!selectedContact) return null;

    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="text-4xl">{selectedContact.avatar}</div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{selectedContact.name}</h3>
              <p className="text-gray-600">{selectedContact.title} • {selectedContact.company}</p>
            </div>
          </div>
          <button
            onClick={() => setSelectedContact(null)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            返回列表
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center bg-indigo-50 rounded-lg p-3">
            <Users className="h-5 w-5 text-indigo-600 mx-auto mb-2" />
            <div className="text-lg font-bold text-indigo-600">{selectedContact.connections}</div>
            <div className="text-xs text-gray-600">人脉连接</div>
          </div>
          <div className="text-center bg-green-50 rounded-lg p-3">
            <Briefcase className="h-5 w-5 text-green-600 mx-auto mb-2" />
            <div className="text-lg font-bold text-green-600">{selectedContact.experience}</div>
            <div className="text-xs text-gray-600">工作经验</div>
          </div>
          <div className="text-center bg-yellow-50 rounded-lg p-3">
            <Star className="h-5 w-5 text-yellow-600 mx-auto mb-2" />
            <div className="text-lg font-bold text-yellow-600">{selectedContact.rating}</div>
            <div className="text-xs text-gray-600">用户评分</div>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h5 className="font-semibold text-gray-900 mb-3">个人简介</h5>
            <p className="text-gray-700 leading-relaxed">{selectedContact.bio}</p>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-3">专业技能</h5>
            <div className="flex flex-wrap gap-2">
              {selectedContact.skills.map((skill, index) => (
                <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-3">兴趣爱好</h5>
            <div className="flex flex-wrap gap-2">
              {selectedContact.interests.map((interest, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            <button 
              onClick={() => setShowMessageModal(true)}
              className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              <span>发送消息</span>
            </button>
            <button 
              onClick={() => setShowLinkModal(true)}
              className="flex items-center justify-center px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
            >
              <UserPlus className="h-5 w-5 mr-2" />
              <span>添加连接</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderOpportunityDetail = () => {
    if (!selectedOpportunity) return null;

    const typeLabels = {
      partnership: '合作伙伴',
      investment: '投资机会',
      collaboration: '项目合作',
      mentorship: '导师指导'
    };

    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedOpportunity.title}</h3>
            <p className="text-gray-600">{selectedOpportunity.company} • {typeLabels[selectedOpportunity.type]}</p>
          </div>
          <button
            onClick={() => setSelectedOpportunity(null)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            返回列表
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <h5 className="font-semibold text-gray-900 mb-3">项目描述</h5>
            <p className="text-gray-700 leading-relaxed">{selectedOpportunity.description}</p>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-3">申请要求</h5>
            <ul className="space-y-2">
              {selectedOpportunity.requirements.map((requirement, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{requirement}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-3">合作收益</h5>
            <ul className="space-y-2">
              {selectedOpportunity.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">截止日期</div>
              <div className="font-semibold text-gray-900">
                {new Date(selectedOpportunity.deadline).toLocaleDateString('zh-CN')}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">申请人数</div>
              <div className="font-semibold text-gray-900">{selectedOpportunity.applicants}人</div>
            </div>
          </div>

          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            <button className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
              <Send className="h-5 w-5" />
              <span>立即申请</span>
            </button>
            <button className="flex items-center justify-center px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors">
              <MessageCircle className="h-5 w-5 mr-2" />
              <span>联系咨询</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderMessageModal = () => {
    if (!showMessageModal || !selectedContact) return null;

    const handleSendMessage = () => {
      if (!messageContent.trim()) {
        alert("请输入消息内容");
        return;
      }

      // 模拟发送消息
      console.log("发送消息到", selectedContact.name, ":", messageContent);
      
      // 关闭模态框并清空内容
      setShowMessageModal(false);
      setMessageContent("");
      
      // 显示成功提示
      alert(`消息已发送给 ${selectedContact.name}`);
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{selectedContact.avatar}</div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">发送消息</h3>
                <p className="text-sm text-gray-600">给 {selectedContact.name} 发送消息</p>
              </div>
            </div>
            <button
              onClick={() => {
                setShowMessageModal(false);
                setMessageContent("");
              }}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                消息内容
              </label>
              <textarea
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                placeholder="请输入您想要发送的消息内容..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={6}
              />
              <div className="text-sm text-gray-500 mt-1">
                {messageContent.length}/500 字符
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h5 className="font-medium text-gray-900 mb-2">消息建议：</h5>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• 介绍自己和背景</p>
                <p>• 说明联系目的</p>
                <p>• 提出具体的合作或交流意向</p>
                <p>• 保持礼貌和专业</p>
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                onClick={() => {
                  setShowMessageModal(false);
                  setMessageContent("");
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSendMessage}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <Send className="h-4 w-4" />
                <span>发送消息</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderLinkModal = () => {
    if (!showLinkModal || !selectedContact) return null;

    const handleAddLink = () => {
      if (!linkReason.trim()) {
        alert("请说明添加连接的原因");
        return;
      }

      // 模拟添加连接
      console.log("添加连接到", selectedContact.name, ":", linkReason);
      
      // 关闭模态框并清空内容
      setShowLinkModal(false);
      setLinkReason("");
      
      // 显示成功提示
      alert(`已向 ${selectedContact.name} 发送连接请求`);
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{selectedContact.avatar}</div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">添加连接</h3>
                <p className="text-sm text-gray-600">与 {selectedContact.name} 建立职业连接</p>
              </div>
            </div>
            <button
              onClick={() => {
                setShowLinkModal(false);
                setLinkReason("");
              }}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                连接原因
              </label>
              <textarea
                value={linkReason}
                onChange={(e) => setLinkReason(e.target.value)}
                placeholder="请说明您想要建立连接的原因..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={4}
              />
              <div className="text-sm text-gray-500 mt-1">
                {linkReason.length}/300 字符
              </div>
            </div>

            <div className="bg-indigo-50 rounded-lg p-4">
              <h5 className="font-medium text-indigo-900 mb-2">
                <Link className="h-4 w-4 inline mr-2" />
                共同兴趣
              </h5>
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedContact.interests.map((interest, index) => (
                  <span key={index} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-sm">
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                onClick={() => {
                  setShowLinkModal(false);
                  setLinkReason("");
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleAddLink}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <UserPlus className="h-4 w-4" />
                <span>发送请求</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">人脉拓展和合作机会</h3>
        <Users className="h-5 w-5 text-indigo-500" />
      </div>

      {/* 标签页切换 */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('contacts')}
          className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md transition-colors ${
            activeTab === 'contacts'
              ? 'bg-white text-indigo-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>商业人脉</span>
        </button>
        <button
          onClick={() => setActiveTab('opportunities')}
          className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md transition-colors ${
            activeTab === 'opportunities'
              ? 'bg-white text-indigo-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Target className="h-4 w-4" />
          <span>合作机会</span>
        </button>
      </div>

      {/* 筛选和搜索 */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder={activeTab === 'contacts' ? '搜索联系人姓名、职位或公司...' : '搜索合作机会...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        
        {activeTab === 'contacts' && (
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {industries.map(industry => (
              <option key={industry} value={industry}>
                {industry === 'all' ? '所有行业' : industry}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* 内容区域 */}
      {!selectedContact && !selectedOpportunity ? (
        <>
          {activeTab === 'contacts' ? (
            <div className="grid gap-6">
              {filteredContacts.map(renderContactCard)}
            </div>
          ) : (
            <div className="grid gap-6">
              {filteredOpportunities.map(renderOpportunityCard)}
            </div>
          )}

          {((activeTab === 'contacts' && filteredContacts.length === 0) ||
            (activeTab === 'opportunities' && filteredOpportunities.length === 0)) && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {activeTab === 'contacts' ? '没有找到相关联系人' : '没有找到相关机会'}
              </p>
              <p className="text-sm text-gray-400 mt-1">尝试调整筛选条件或搜索关键词</p>
            </div>
          )}
        </>
      ) : (
        <>
          {selectedContact && renderContactDetail()}
          {selectedOpportunity && renderOpportunityDetail()}
        </>
      )}
      
      {/* 模态框 */}
      {renderMessageModal()}
      {renderLinkModal()}
    </div>
  );
};

export default Networking;