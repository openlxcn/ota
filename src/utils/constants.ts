import { PlatformConfig, Feature, VersionInfo } from './types';

export const PLATFORMS: PlatformConfig[] = [
  {
    name: 'ctrip',
    displayName: '携程eBooking',
    icon: '🌐',
    commissionRate: 0.15,
    loginUrl: 'https://ebooking.ctrip.com',
    description: '中国领先的在线旅游服务平台，提供酒店预订服务'
  },
  {
    name: 'meituan',
    displayName: '美团eBooking',
    icon: '🛵',
    commissionRate: 0.12,
    loginUrl: 'https://ebooking.meituan.com',
    description: '中国最大的本地生活服务平台之一'
  },
  {
    name: 'fliggy',
    displayName: '飞猪eBooking',
    icon: '🐷',
    commissionRate: 0.10,
    loginUrl: 'https://ebooking.fliggy.com',
    description: '阿里巴巴旗下的旅游服务平台'
  },
  {
    name: 'douyin',
    displayName: '抖音来客',
    icon: '🎵',
    commissionRate: 0.08,
    loginUrl: 'https://life.douyin.com',
    description: '字节跳动旗下的短视频和本地生活服务平台'
  },
  {
    name: 'xiaohongshu',
    displayName: '小红书',
    icon: '📖',
    commissionRate: 0.10,
    loginUrl: 'https://www.xiaohongshu.com',
    description: '中国领先的生活方式分享平台'
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'multi-platform',
    icon: '🔗',
    title: '多平台集成',
    description: '一站式管理携程、美团、飞猪、抖音、小红书等主流OTA平台',
    color: 'from-primary-500 to-accent-500'
  },
  {
    id: 'auto-activities',
    icon: '🎉',
    title: '活动智能管理',
    description: '自动获取平台活动，智能筛选符合条件的活动，一键报名参加',
    color: 'from-purple-500 to-primary-500'
  },
  {
    id: 'price-calculation',
    icon: '💰',
    title: '智能价格计算',
    description: '根据活动折扣和佣金比例，自动计算实际到手价格',
    color: 'from-orange-500 to-purple-500'
  },
  {
    id: 'browser-automation',
    icon: '🤖',
    title: '浏览器自动化',
    description: '支持可视化和无头浏览器模式，自动识别页面并执行操作',
    color: 'from-accent-500 to-primary-500'
  },
  {
    id: 'report-generation',
    icon: '📊',
    title: '报告生成',
    description: '自动生成操作报告和运营建议，支持多种导出格式',
    color: 'from-primary-500 to-purple-500'
  },
  {
    id: 'security-tracking',
    icon: '🔒',
    title: '安全可追踪',
    description: '推荐使用子账号，所有操作可记录追踪，确保安全可控',
    color: 'from-purple-500 to-accent-500'
  }
];

export const VERSIONS: VersionInfo[] = [
  {
    version: '1.0.0',
    date: '2024-04-29',
    features: [
      '初始版本发布',
      '支持5大OTA平台集成',
      '活动智能获取和管理',
      '价格自动计算功能',
      '浏览器自动化操作',
      '报告生成功能'
    ],
    fixes: [],
    breakingChanges: []
  }
];

export const SAMPLE_ACTIVITIES = [
  {
    id: 'act_001',
    name: '周末特惠活动',
    discount: 0.15,
    startDate: '2024-05-01',
    endDate: '2024-05-31',
    eligible: true,
    platform: 'ctrip'
  },
  {
    id: 'act_002',
    name: '新客专享',
    discount: 0.20,
    startDate: '2024-05-01',
    endDate: '2024-06-30',
    eligible: true,
    platform: 'meituan'
  },
  {
    id: 'act_003',
    name: '暑期大促',
    discount: 0.25,
    startDate: '2024-06-01',
    endDate: '2024-08-31',
    eligible: true,
    platform: 'fliggy'
  }
];

export const SAMPLE_SUGGESTIONS = [
  '建议在淡季提前参与平台促销活动，吸引更多客流',
  '重点关注节假日期间的价格策略，灵活调整房价',
  '定期查看各平台活动，不错过任何曝光机会',
  '建议使用子账号进行操作，确保主账号安全',
  '根据市场热点及时调整运营策略'
];
