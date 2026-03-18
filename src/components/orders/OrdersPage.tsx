"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { request } from "@/lib/request";
import { 
  ShoppingCart, 
  Package, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Calendar, 
  Filter,
  Search,
  Download,
  RefreshCw,
  Eye,
  ExternalLink,
  CreditCard,
  Truck,
  Star,
  MessageCircle,
  ChevronDown,
  ArrowUpDown,
  TrendingUp,
  DollarSign,
  BarChart3
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";

// 模拟订单数据
const getMockOrders = () => [
  {
    id: "ORD2024010101",
    orderDate: "2024-01-15",
    status: "completed",
    statusText: "已完成",
    totalAmount: 299,
    items: [
      {
        id: 1,
        name: "JavaScript高级编程课程",
        type: "course",
        price: 199,
        quantity: 1,
        thumbnail: "📚",
        instructor: "张老师"
      },
      {
        id: 2,
        name: "React实战项目指导",
        type: "service",
        price: 100,
        quantity: 1,
        thumbnail: "💻",
        instructor: "李导师"
      }
    ],
    paymentMethod: "支付宝",
    shippingAddress: null,
    trackingNumber: null,
    deliveryDate: "2024-01-15",
    reviewScore: 5,
    reviewComment: "非常棒的课程，老师讲解很清楚！"
  },
  {
    id: "ORD2024010102",
    orderDate: "2024-01-20",
    status: "processing",
    statusText: "处理中",
    totalAmount: 599,
    items: [
      {
        id: 3,
        name: "全栈开发训练营",
        type: "bootcamp",
        price: 599,
        quantity: 1,
        thumbnail: "🚀",
        instructor: "技术团队"
      }
    ],
    paymentMethod: "微信支付",
    shippingAddress: null,
    trackingNumber: null,
    deliveryDate: null,
    reviewScore: null,
    reviewComment: null
  },
  {
    id: "ORD2024010103",
    orderDate: "2024-01-25",
    status: "shipped",
    statusText: "已发货",
    totalAmount: 89,
    items: [
      {
        id: 4,
        name: "编程学习笔记本",
        type: "product",
        price: 89,
        quantity: 1,
        thumbnail: "📔",
        instructor: null
      }
    ],
    paymentMethod: "银行卡",
    shippingAddress: "北京市朝阳区xxx街道xxx号",
    trackingNumber: "SF1234567890",
    deliveryDate: "2024-01-28",
    reviewScore: null,
    reviewComment: null
  },
  {
    id: "ORD2024010104",
    orderDate: "2024-01-10",
    status: "pending",
    statusText: "待支付",
    totalAmount: 399,
    items: [
      {
        id: 5,
        name: "TypeScript深入浅出",
        type: "course",
        price: 399,
        quantity: 1,
        thumbnail: "📘",
        instructor: "王老师"
      }
    ],
    paymentMethod: null,
    shippingAddress: null,
    trackingNumber: null,
    deliveryDate: null,
    reviewScore: null,
    reviewComment: null
  },
  {
    id: "ORD2024010105",
    orderDate: "2024-01-05",
    status: "cancelled",
    statusText: "已取消",
    totalAmount: 199,
    items: [
      {
        id: 6,
        name: "Python数据分析入门",
        type: "course",
        price: 199,
        quantity: 1,
        thumbnail: "🐍",
        instructor: "刘老师"
      }
    ],
    paymentMethod: null,
    shippingAddress: null,
    trackingNumber: null,
    deliveryDate: null,
    reviewScore: null,
    reviewComment: null
  },
  {
    id: "ORD2024010106",
    orderDate: "2024-01-18",
    status: "completed",
    statusText: "已完成",
    totalAmount: 159,
    items: [
      {
        id: 7,
        name: "算法与数据结构精讲",
        type: "course",
        price: 159,
        quantity: 1,
        thumbnail: "🧮",
        instructor: "陈老师"
      }
    ],
    paymentMethod: "支付宝",
    shippingAddress: null,
    trackingNumber: null,
    deliveryDate: "2024-01-18",
    reviewScore: 4,
    reviewComment: "内容很充实，但希望有更多实战案例。"
  },
  {
    id: "ORD2024010107",
    orderDate: "2024-01-22",
    status: "refunded",
    statusText: "已退款",
    totalAmount: 299,
    items: [
      {
        id: 8,
        name: "Vue.js企业级项目实战",
        type: "course",
        price: 299,
        quantity: 1,
        thumbnail: "🟢",
        instructor: "赵老师"
      }
    ],
    paymentMethod: "微信支付",
    shippingAddress: null,
    trackingNumber: null,
    deliveryDate: null,
    reviewScore: null,
    reviewComment: null
  },
  {
    id: "ORD2024010108",
    orderDate: "2024-01-28",
    status: "processing",
    statusText: "处理中",
    totalAmount: 799,
    items: [
      {
        id: 9,
        name: "AI编程助手年度会员",
        type: "subscription",
        price: 799,
        quantity: 1,
        thumbnail: "🤖",
        instructor: "AI团队"
      }
    ],
    paymentMethod: "支付宝",
    shippingAddress: null,
    trackingNumber: null,
    deliveryDate: null,
    reviewScore: null,
    reviewComment: null
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'text-green-600 bg-green-50 border-green-200';
    case 'processing':
      return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'shipped':
      return 'text-purple-600 bg-purple-50 border-purple-200';
    case 'pending':
      return 'text-orange-600 bg-orange-50 border-orange-200';
    case 'cancelled':
      return 'text-red-600 bg-red-50 border-red-200';
    case 'refunded':
      return 'text-gray-600 bg-gray-50 border-gray-200';
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return CheckCircle;
    case 'processing':
      return Clock;
    case 'shipped':
      return Truck;
    case 'pending':
      return CreditCard;
    case 'cancelled':
      return XCircle;
    case 'refunded':
      return RefreshCw;
    default:
      return Package;
  }
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date_desc");
  const [orders, setOrders] = useState<any[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<any[]>([]);
  const { user } = useAuth();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      setIsLoading(true);
      try {
        const res: any = await request('/orders/list/page?current=1&size=100');
        if (res.records && res.records.length > 0) {
          // Process backend orders
          const mappedOrders = await Promise.all(res.records.map(async (order: any) => {
            // Fetch order items for each order
            const itemsRes: any = await request(`/orderitems/list/page?current=1&size=100`);
            const orderItems = itemsRes.records.filter((item: any) => item.orderid === order.id);

            return {
              id: order.id,
              orderDate: order.createdat ? new Date(order.createdat).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
              status: order.status || 'pending',
              statusText: order.status === 'completed' ? '已完成' : 
                         order.status === 'processing' ? '处理中' : 
                         order.status === 'shipped' ? '已发货' : 
                         order.status === 'cancelled' ? '已取消' : 
                         order.status === 'refunded' ? '已退款' : '待支付',
              totalAmount: order.totalamount || 0,
              items: orderItems.map((item: any) => ({
                id: item.id,
                name: item.resourcename || '未知资源',
                type: 'course',
                price: item.unitprice || 0,
                quantity: item.quantity || 1,
                thumbnail: '📚',
                instructor: '未知'
              })),
              paymentMethod: '在线支付',
              shippingAddress: null,
              trackingNumber: null,
              deliveryDate: null,
              reviewScore: order.reviewscore || null,
              reviewComment: null
            };
          }));
          setOrders(mappedOrders);
          setFilteredOrders(mappedOrders);
        } else {
          // Fallback to mock orders if no data
          const mockOrders = getMockOrders();
          setOrders(mockOrders);
          setFilteredOrders(mockOrders);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
        // Fallback to mock orders on error
        const mockOrders = getMockOrders();
        setOrders(mockOrders);
        setFilteredOrders(mockOrders);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, []);

  useEffect(() => {
    let filtered = [...orders];

    // 按状态筛选
    if (activeTab !== "all") {
      filtered = filtered.filter(order => order.status === activeTab);
    }

    // 按搜索词筛选
    if (searchTerm) {
      filtered = filtered.filter(order => 
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.items.some((item: any) => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // 排序
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "date_desc":
          return new Date(b.orderDate as string).getTime() - new Date(a.orderDate as string).getTime();
        case "date_asc":
          return new Date(a.orderDate as string).getTime() - new Date(b.orderDate as string).getTime();
        case "amount_desc":
          return (b.totalAmount as number) - (a.totalAmount as number);
        case "amount_asc":
          return (a.totalAmount as number) - (b.totalAmount as number);
        default:
          return 0;
      }
    });

    setFilteredOrders(filtered);
  }, [orders, activeTab, searchTerm, sortBy]);

  const toggleOrderExpansion = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  // 统计数据
  const stats = {
    total: orders.length,
    completed: orders.filter(o => o.status === 'completed').length,
    processing: orders.filter(o => o.status === 'processing').length,
    pending: orders.filter(o => o.status === 'pending').length,
    totalSpent: orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.totalAmount, 0)
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-indigo-50 via-white to-purple-50 rounded-2xl shadow-xl p-8 border border-indigo-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <ShoppingCart className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                我的订单
              </h1>
              <p className="text-gray-600 mt-1">管理您的购买记录和订单状态</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-indigo-200 text-indigo-600 rounded-xl hover:bg-indigo-50 transition-all">
              <Download className="h-4 w-4" />
              <span>导出订单</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg">
              <RefreshCw className="h-4 w-4" />
              <span>刷新</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center p-4 bg-white/80 backdrop-blur rounded-xl border border-indigo-100">
            <div className="text-2xl font-bold text-indigo-600">{stats.total}</div>
            <div className="text-sm text-gray-600">总订单数</div>
          </div>
          <div className="text-center p-4 bg-white/80 backdrop-blur rounded-xl border border-green-100">
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
            <div className="text-sm text-gray-600">已完成</div>
          </div>
          <div className="text-center p-4 bg-white/80 backdrop-blur rounded-xl border border-blue-100">
            <div className="text-2xl font-bold text-blue-600">{stats.processing}</div>
            <div className="text-sm text-gray-600">处理中</div>
          </div>
          <div className="text-center p-4 bg-white/80 backdrop-blur rounded-xl border border-orange-100">
            <div className="text-2xl font-bold text-orange-600">{stats.pending}</div>
            <div className="text-sm text-gray-600">待支付</div>
          </div>
          <div className="text-center p-4 bg-white/80 backdrop-blur rounded-xl border border-purple-100">
            <div className="text-2xl font-bold text-purple-600">¥{stats.totalSpent}</div>
            <div className="text-sm text-gray-600">总消费</div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索订单号、商品名称..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <ArrowUpDown className="h-4 w-4 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="date_desc">最新订单</option>
                <option value="date_asc">最早订单</option>
                <option value="amount_desc">金额从高到低</option>
                <option value="amount_asc">金额从低到高</option>
              </select>
            </div>
          </div>
        </div>

        {/* Status Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-gray-50 rounded-xl p-1 mb-6">
            <TabsTrigger 
              value="all" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-indigo-600"
            >
              全部 ({stats.total})
            </TabsTrigger>
            <TabsTrigger 
              value="pending" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-orange-600"
            >
              待支付 ({stats.pending})
            </TabsTrigger>
            <TabsTrigger 
              value="processing" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-blue-600"
            >
              处理中 ({stats.processing})
            </TabsTrigger>
            <TabsTrigger 
              value="shipped" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-purple-600"
            >
              已发货
            </TabsTrigger>
            <TabsTrigger 
              value="completed" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-green-600"
            >
              已完成 ({stats.completed})
            </TabsTrigger>
            <TabsTrigger 
              value="cancelled" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-red-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-red-600"
            >
              已取消/退款
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4 mt-6">
            {filteredOrders.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">暂无订单</h3>
                <p className="text-gray-500">您还没有相关的订单记录</p>
              </div>
            ) : (
              filteredOrders.map((order: any) => {
                const StatusIcon = getStatusIcon(order.status);
                const isExpanded = expandedOrder === order.id;
                
                return (
                  <div key={order.id} className="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden">
                    <div className="p-6">
                      {/* Order Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border ${getStatusColor(order.status)}`}>
                            <StatusIcon className="h-4 w-4" />
                            <span className="text-sm font-medium">{order.statusText}</span>
                          </div>
                          <div className="text-sm text-gray-500">
                            订单号：{order.id}
                          </div>
                          <div className="text-sm text-gray-500">
                            <Calendar className="h-3 w-3 inline mr-1" />
                            {order.orderDate}
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="text-lg font-bold text-gray-900">
                            ¥{order.totalAmount}
                          </div>
                          <button
                            onClick={() => toggleOrderExpansion(order.id)}
                            className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-700 transition-colors"
                          >
                            <Eye className="h-4 w-4" />
                            <span className="text-sm">{isExpanded ? '收起' : '详情'}</span>
                            <ChevronDown className={`h-4 w-4 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>
                        </div>
                      </div>

                      {/* Order Items Preview */}
                      <div className="flex items-center space-x-3">
                        {order.items.slice(0, 3).map((item: any, index: number) => (
                          <div key={index} className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
                            <span className="text-lg">{item.thumbnail}</span>
                            <div>
                              <div className="text-sm font-medium text-gray-900 max-w-32 truncate">{item.name}</div>
                              <div className="text-xs text-gray-500">¥{item.price} × {item.quantity}</div>
                            </div>
                          </div>
                        ))}
                        {order.items.length > 3 && (
                          <div className="text-sm text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
                            +{order.items.length - 3} 更多
                          </div>
                        )}
                      </div>

                      {/* Order Details (Expandable) */}
                      {isExpanded && (
                        <div className="mt-6 pt-6 border-t border-gray-200">
                          {/* Items List */}
                          <div className="space-y-3 mb-6">
                            <h4 className="font-medium text-gray-900 mb-3">商品详情</h4>
                            {order.items.map((item: any, index: number) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <span className="text-2xl">{item.thumbnail}</span>
                                  <div>
                                    <div className="font-medium text-gray-900">{item.name}</div>
                                    <div className="text-sm text-gray-500">
                                      {item.instructor && `讲师：${item.instructor}`}
                                    </div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-medium text-gray-900">¥{item.price}</div>
                                  <div className="text-sm text-gray-500">× {item.quantity}</div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Order Info */}
                          <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div>
                              <h4 className="font-medium text-gray-900 mb-3">订单信息</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">支付方式：</span>
                                  <span className="text-gray-900">{order.paymentMethod || '未支付'}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">下单时间：</span>
                                  <span className="text-gray-900">{order.orderDate}</span>
                                </div>
                                {order.deliveryDate && (
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">完成时间：</span>
                                    <span className="text-gray-900">{order.deliveryDate}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            {order.shippingAddress && (
                              <div>
                                <h4 className="font-medium text-gray-900 mb-3">配送信息</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">配送地址：</span>
                                    <span className="text-gray-900">{order.shippingAddress}</span>
                                  </div>
                                  {order.trackingNumber && (
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">物流单号：</span>
                                      <span className="text-indigo-600">{order.trackingNumber}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Review */}
                          {order.reviewScore && (
                            <div>
                              <h4 className="font-medium text-gray-900 mb-3">我的评价</h4>
                              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                                <div className="flex items-center space-x-2 mb-2">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-4 w-4 ${
                                        i < order.reviewScore ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                      }`}
                                    />
                                  ))}
                                  <span className="text-sm font-medium text-yellow-700 ml-1">{order.reviewScore}.0</span>
                                </div>
                                <p className="text-sm text-yellow-800">{order.reviewComment}</p>
                              </div>
                            </div>
                          )}

                          {/* Actions */}
                          <div className="flex items-center space-x-3 mt-6 pt-6 border-t border-gray-200">
                            {order.status === 'pending' && (
                              <>
                                <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all">
                                  立即支付
                                </button>
                                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all">
                                  取消订单
                                </button>
                              </>
                            )}
                            {order.status === 'completed' && !order.reviewScore && (
                              <button className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all">
                                <Star className="h-4 w-4 inline mr-2" />
                                评价订单
                              </button>
                            )}
                            {order.status === 'shipped' && (
                              <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all">
                                <Truck className="h-4 w-4 inline mr-2" />
                                查看物流
                              </button>
                            )}
                            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all">
                              <ExternalLink className="h-4 w-4 inline mr-2" />
                              联系客服
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}