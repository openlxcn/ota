# OTA平台管理技能包 - 技术架构文档

## 1. Architecture Design

```mermaid
graph TB
    subgraph "Frontend (React + Vite)"
        A[Home Page]
        B[Features Page]
        C[Manual Page]
        D[Changelog Page]
        E[About Page]
        F[Components]
        G[Hooks]
    end
    
    subgraph "Backend Services"
        H[OTA Manager Service]
        I[Price Calculator Service]
        J[Browser Automation Service]
        K[Report Generator Service]
    end
    
    subgraph "External Services"
        L[Playwright / Puppeteer]
        M[OTA Platform APIs]
    end
    
    A --> F
    B --> F
    C --> F
    D --> F
    E --> F
    F --> G
    
    H --> M
    I --> H
    J --> L
    K --> H
    K --> I
    K --> J
```

## 2. Technology Description

- Frontend: React@18 + TypeScript + tailwindcss@3 + Vite
- Initialization Tool: vite-init
- UI Components: shadcn/ui + lucide-react Icons
- Browser Automation: Playwright / Puppeteer
- Build Tool: Vite
- Package Manager: npm / pnpm

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| / | 首页 - Hero区域、功能特点、平台展示、价格演示 |
| /features | 功能介绍页 - 平台集成、活动管理、价格计算 |
| /manual | 使用手册页 - 操作说明、登录方式、报告生成 |
| /changelog | 版本更新页 - 版本历史、更新日志 |
| /about | 关于我们页 - 团队介绍、联系方式 |

## 4. Data Types

```typescript
// OTA平台类型
type OtaPlatform = 'ctrip' | 'meituan' | 'fliggy' | 'douyin' | 'xiaohongshu';

// 平台配置
interface PlatformConfig {
  name: string;
  displayName: string;
  icon: string;
  commissionRate: number;
  loginUrl: string;
}

// 活动信息
interface Activity {
  id: string;
  name: string;
  discount: number;
  startDate: string;
  endDate: string;
  eligible: boolean;
  platform: OtaPlatform;
}

// 价格计算结果
interface PriceCalculation {
  basePrice: number;
  discount: number;
  discountedPrice: number;
  commissionRate: number;
  netPrice: number;
  platform: OtaPlatform;
}

// 操作日志
interface ActionLog {
  timestamp: string;
  platform: OtaPlatform;
  action: string;
  details: any;
  status: 'success' | 'error' | 'pending';
}

// 运营报告
interface OperationReport {
  date: string;
  activities: Activity[];
  priceCalculations: PriceCalculation[];
  logs: ActionLog[];
  suggestions: string[];
  summary: string;
}

// 版本信息
interface VersionInfo {
  version: string;
  date: string;
  features: string[];
  fixes: string[];
  breakingChanges: string[];
}
```

## 5. File Structure

```
/workspace/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── FeatureCard.tsx
│   │   ├── PlatformCard.tsx
│   │   ├── PriceCalculator.tsx
│   │   ├── Timeline.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Features.tsx
│   │   ├── Manual.tsx
│   │   ├── Changelog.tsx
│   │   └── About.tsx
│   ├── hooks/
│   │   ├── usePriceCalculator.ts
│   │   └── useScrollAnimation.ts
│   ├── utils/
│   │   ├── constants.ts
│   │   ├── helpers.ts
│   │   └── types.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── images/
├── api/
│   ├── services/
│   │   ├── OtaManager.js
│   │   ├── PriceCalculator.js
│   │   └── ReportGenerator.js
│   └── index.js
├── .trae/
│   └── documents/
│       ├── prd.md
│       └── arch.md
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## 6. Core Components

### 6.1 Header Component
- 导航栏组件
- 响应式设计
- 移动端汉堡菜单
- 平滑滚动导航

### 6.2 Hero Component
- 产品标语展示
- CTA按钮
- 动画效果
- 渐变背景

### 6.3 FeatureCard Component
- 功能卡片展示
- 图标+文字
- 悬停动画
- 渐变边框

### 6.4 PriceCalculator Component
- 交互式计算器
- 实时计算
- 多平台支持
- 图表展示

### 6.5 Timeline Component
- 版本历史展示
- 时间轴布局
- 响应式设计

## 7. Browser Automation Integration

### 7.1 Technology Choice
- 主要：Playwright (跨浏览器支持)
- 备选：Puppeteer (Chrome专属)

### 7.2 Core Features
- 多浏览器支持 (Chrome, Firefox, Safari)
- 无头浏览器模式
- 页面识别和元素定位
- 自动化操作执行
- 截图和日志记录

### 7.3 Implementation
```typescript
// Browser automation service
interface BrowserService {
  launch(headless?: boolean): Promise<void>;
  login(platform: OtaPlatform, credentials: any): Promise<void>;
  getActivities(): Promise<Activity[]>;
  joinActivity(activityId: string, price: number): Promise<void>;
  takeScreenshot(name: string): Promise<string>;
  close(): Promise<void>;
}
```

## 8. Report Generation

### 8.1 Report Structure
1. 操作摘要
2. 活动列表
3. 价格计算详情
4. 操作日志
5. 运营建议
6. 总结

### 8.2 Export Formats
- Markdown
- HTML
- PDF (可选)

## 9. Styling and Theming

### 9.1 Tailwind Configuration
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          700: '#1d4ed8',
          900: '#1e3a8a',
        },
        accent: {
          500: '#06b6d4',
          600: '#0891b2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans SC', 'system-ui', 'sans-serif'],
      }
    }
  }
}
```

## 10. Performance Considerations

- Code splitting by routes
- Lazy loading for components
- Image optimization
- CSS optimization
- Bundle size monitoring
- Progressive enhancement
