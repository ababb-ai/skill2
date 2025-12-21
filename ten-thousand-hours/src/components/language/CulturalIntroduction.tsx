"use client";

import { useState } from "react";
import { Globe, Calendar, Users, Coffee, MapPin, Book, Heart, Star } from "lucide-react";

interface Culture {
  id: string;
  country: string;
  language: string;
  flag: string;
  description: string;
  customs: {
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
  festivals: {
    name: string;
    date: string;
    description: string;
  }[];
  etiquette: {
    title: string;
    do: string[];
    dont: string[];
  };
  funFacts: string[];
}

const CulturalIntroduction = () => {
  const [selectedCulture, setSelectedCulture] = useState<string>('english');
  const [activeTab, setActiveTab] = useState<'customs' | 'festivals' | 'etiquette' | 'facts'>('customs');

  const cultures: Culture[] = [
    {
      id: 'english',
      country: '英国',
      language: '英语',
      flag: '🇬🇧',
      description: '英国是一个拥有悠久历史和丰富文化的国家，英语作为全球通用语言，承载着深厚的文化底蕴。',
      customs: [
        {
          title: '下午茶文化',
          description: '英国人热爱下午茶，通常在下午3-5点享用，配以茶、三明治、司康饼等',
          icon: <Coffee className="h-5 w-5" />
        },
        {
          title: '排队文化',
          description: '排队是英国社会的重要组成部分，人们自觉排队体现了对秩序和他人时间的尊重',
          icon: <Users className="h-5 w-5" />
        },
        {
          title: '酒吧社交',
          description: '酒吧是英国人重要的社交场所，不仅是喝酒的地方，更是社交和放松的中心',
          icon: <Heart className="h-5 w-5" />
        }
      ],
      festivals: [
        {
          name: '圣诞节',
          date: '12月25日',
          description: '英国最重要的节日，家人团聚、交换礼物、享用圣诞大餐'
        },
        {
          name: '复活节',
          date: '春分月圆后第一个星期日',
          description: '宗教节日，彩蛋和兔子是象征，预示着新生和希望'
        },
        {
          name: '女王国庆日',
          date: '6月第二个周六',
          description: '庆祝英国君主的官方生日，有盛大的阅兵仪式'
        }
      ],
      etiquette: {
        title: '社交礼仪',
        do: [
          '见面时握手，称呼对方用Mr/Mrs/Miss + 姓氏',
          '准时赴约，迟到被认为是不礼貌的',
          '在公共场合保持安静，不大声喧哗',
          '用餐时左手叉右手刀，吃完后将餐具并排放在盘子里'
        ],
        dont: [
          '不要在公共场合讨论政治或宗教',
          '不要在地铁上大声说话或吃东西',
          '不要给人小费（餐厅通常会包含服务费）',
          '不要随意触摸他人，保持适当距离'
        ]
      },
      funFacts: [
        '英国有超过50,000个酒吧',
        '伦敦地铁是世界最古老的地铁系统',
        '英国人每年喝掉约6000万杯茶',
        '英语有超过25万个单词'
      ]
    },
    {
      id: 'japanese',
      country: '日本',
      language: '日语',
      flag: '🇯🇵',
      description: '日本是一个传统与现代完美融合的国家，日语体现了其独特的文化和哲学思想。',
      customs: [
        {
          title: '鞠躬文化',
          description: '鞠躬是日本重要的礼仪，不同角度代表不同敬意，日常问候常用15度鞠躬',
          icon: <Users className="h-5 w-5" />
        },
        {
          title: '温泉文化',
          description: '温泉是日本文化的重要组成部分，不仅是洗浴场所，更是社交和放松的地方',
          icon: <Heart className="h-5 w-5" />
        },
        {
          title: '换季仪式',
          description: '日本重视季节变化，有各种换季仪式，如樱花观赏、红叶观赏等',
          icon: <Calendar className="h-5 w-5" />
        }
      ],
      festivals: [
        {
          name: '樱花节',
          date: '3-4月',
          description: '樱花盛开的季节，人们会举行花见活动，赏花野餐'
        },
        {
          name: '七夕节',
          date: '7月7日',
          description: '源自中国的牛郎织女传说，人们会写下愿望挂在竹子上'
        },
        {
          name: '成人节',
          date: '1月第二个周一',
          description: '庆祝年满20岁的年轻人成年，有传统的成人仪式'
        }
      ],
      etiquette: {
        title: '社交礼仪',
        do: [
          '进屋前脱鞋，换上拖鞋',
          '用餐前说"いただきます"（我开动了），后说"ごちそうさま"（谢谢款待）',
          '递物品时用双手，表示尊重',
          '在公共场合保持安静，不大声说话'
        ],
        dont: [
          '不要在公共场合吃东西或喝饮料',
          '不要给小费（日本没有小费文化）',
          '不要用筷子插食物或传递食物',
          '不要在地铁上打电话'
        ]
      },
      funFacts: [
        '日本有超过6000个岛屿',
        '日本人的平均寿命世界最长',
        '日本有超过500种不同口味的KitKat',
        '日本是 vending machine（自动售货机）最多的国家'
      ]
    },
    {
      id: 'french',
      country: '法国',
      language: '法语',
      flag: '🇫🇷',
      description: '法国以浪漫、艺术和美食闻名于世，法语被誉为"最美语言"，体现了优雅和精致。',
      customs: [
        {
          title: '咖啡馆文化',
          description: '法国人热爱在咖啡馆社交，不仅是喝咖啡，更是重要的社交和思考场所',
          icon: <Coffee className="h-5 w-5" />
        },
        {
          title: '贴面礼',
          description: '法国人见面时习惯贴面礼，通常是左右各贴一次，表示友好和亲切',
          icon: <Heart className="h-5 w-5" />
        },
        {
          title: '市场文化',
          description: '每周的露天市场是法国人生活的重要组成部分，购买新鲜食材和社交',
          icon: <MapPin className="h-5 w-5" />
        }
      ],
      festivals: [
        {
          name: '巴士底日',
          date: '7月14日',
          description: '法国国庆日，纪念法国大革命，有盛大的阅兵和烟花表演'
        },
        {
          name: '戛纳电影节',
          date: '5月',
          description: '世界著名的电影节，吸引全球电影人参与'
        },
        {
          name: '音乐节',
          date: '6月21日',
          description: '夏季音乐节，全国各地都有免费的音乐表演'
        }
      ],
      etiquette: {
        title: '社交礼仪',
        do: [
          '见面时握手或贴面礼，称呼用"Bonjour"（你好）',
          '用餐时要等主人先动刀叉',
          '在商店进出门时要向人打招呼',
          '约会要准时，迟到15分钟内可以接受'
        ],
        dont: [
          '不要在餐厅大声说话',
          '不要给超市收银员小费',
          '不要在公共场合讨论金钱',
          '不要穿着太随意参加正式场合'
        ]
      },
      funFacts: [
        '法国是世界上最受欢迎的旅游目的地',
        '法国有超过400种奶酪',
        '法国人每年吃掉约25000吨鹅肝',
        '法国有超过40000个城堡'
      ]
    }
  ];

  const currentCulture = cultures.find(c => c.id === selectedCulture) || cultures[0];

  const renderCustoms = () => (
    <div className="space-y-4">
      {currentCulture.customs.map((custom, index) => (
        <div key={index} className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="text-indigo-600 mt-1">{custom.icon}</div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 mb-2">{custom.title}</h4>
              <p className="text-gray-700 text-sm leading-relaxed">{custom.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderFestivals = () => (
    <div className="space-y-4">
      {currentCulture.festivals.map((festival, index) => (
        <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-semibold text-gray-900">{festival.name}</h4>
            <span className="text-sm text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
              {festival.date}
            </span>
          </div>
          <p className="text-gray-700 text-sm">{festival.description}</p>
        </div>
      ))}
    </div>
  );

  const renderEtiquette = () => (
    <div className="space-y-6">
      <div className="bg-green-50 rounded-lg p-4">
        <h4 className="font-semibold text-green-900 mb-3 flex items-center">
          <Star className="h-4 w-4 mr-2" />
          应该做的事
        </h4>
        <ul className="space-y-2">
          {currentCulture.etiquette.do.map((item, index) => (
            <li key={index} className="text-green-800 text-sm flex items-start">
              <span className="mr-2">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-red-50 rounded-lg p-4">
        <h4 className="font-semibold text-red-900 mb-3 flex items-center">
          <Star className="h-4 w-4 mr-2" />
          避免做的事
        </h4>
        <ul className="space-y-2">
          {currentCulture.etiquette.dont.map((item, index) => (
            <li key={index} className="text-red-800 text-sm flex items-start">
              <span className="mr-2">✗</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderFacts = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {currentCulture.funFacts.map((fact, index) => (
        <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="text-purple-600 mt-1">
              <Star className="h-4 w-4" />
            </div>
            <p className="text-purple-800 text-sm">{fact}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const tabs = [
    { id: 'customs', label: '文化习俗', icon: <Globe className="h-4 w-4" /> },
    { id: 'festivals', label: '节日庆典', icon: <Calendar className="h-4 w-4" /> },
    { id: 'etiquette', label: '社交礼仪', icon: <Users className="h-4 w-4" /> },
    { id: 'facts', label: '趣味知识', icon: <Book className="h-4 w-4" /> }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">文化背景和习俗介绍</h3>
        <Globe className="h-5 w-5 text-indigo-500" />
      </div>

      {/* 文化选择 */}
      <div className="flex space-x-2 mb-6 overflow-x-auto">
        {cultures.map((culture) => (
          <button
            key={culture.id}
            onClick={() => setSelectedCulture(culture.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
              selectedCulture === culture.id
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="text-lg">{culture.flag}</span>
            <span className="text-sm font-medium">{culture.country}</span>
          </button>
        ))}
      </div>

      {/* 当前文化信息 */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 mb-6">
        <div className="flex items-center space-x-3 mb-3">
          <span className="text-2xl">{currentCulture.flag}</span>
          <div>
            <h4 className="font-bold text-gray-900">{currentCulture.country}</h4>
            <p className="text-sm text-gray-600">{currentCulture.language}</p>
          </div>
        </div>
        <p className="text-gray-700 text-sm leading-relaxed">{currentCulture.description}</p>
      </div>

      {/* 选项卡 */}
      <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.icon}
            <span className="text-sm font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* 内容区域 */}
      <div className="min-h-[300px]">
        {activeTab === 'customs' && renderCustoms()}
        {activeTab === 'festivals' && renderFestivals()}
        {activeTab === 'etiquette' && renderEtiquette()}
        {activeTab === 'facts' && renderFacts()}
      </div>
    </div>
  );
};

export default CulturalIntroduction;