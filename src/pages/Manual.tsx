import { BookOpen, User, Lock, Smartphone, Monitor, FileText, TrendingUp, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: <User size={24} />,
    title: '准备账号',
    description: '为每个OTA平台准备子账号，确保安全。建议使用独立的子账号而不是主账号。'
  },
  {
    icon: <Lock size={24} />,
    title: '配置登录信息',
    description: '在工具中配置您的账号密码或使用手机验证码登录方式。所有信息将安全保存。'
  },
  {
    icon: <Monitor size={24} />,
    title: '启动浏览器自动化',
    description: '选择可视化或无头浏览器模式，工具将自动识别页面并执行操作。'
  },
  {
    icon: <Smartphone size={24} />,
    title: '查看可用活动',
    description: '工具将自动抓取各平台的可用活动，智能筛选适合您的活动推荐。'
  },
  {
    icon: <TrendingUp size={24} />,
    title: '设置价格',
    description: '使用价格计算器确定到手价格，确认后自动设置活动价格。'
  },
  {
    icon: <FileText size={24} />,
    title: '生成报告',
    description: '操作完成后自动生成报告，包含操作日志和运营建议。'
  }
];

export const Manual = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-4">
            <BookOpen size={16} />
            使用指南
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            快速上手<span className="gradient-text"> OTA Manager</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            只需6步，轻松开始使用我们的智能OTA管理工具
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white shadow-lg ${index < steps.length - 1 ? 'relative' : ''}`}>
                    {step.icon}
                    {index < steps.length - 1 && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-primary-300 to-transparent" />
                    )}
                  </div>
                  <div className="text-center mt-2 text-2xl font-bold gradient-text">{index + 1}</div>
                </div>
                
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center">
                <Monitor className="text-white" size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-800">浏览器模式</h2>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
                <h4 className="font-semibold text-purple-800 mb-2">🖥️ 可视化模式</h4>
                <p className="text-purple-600 text-sm">可以看到浏览器操作过程，便于调试和确认</p>
              </div>
              
              <div className="p-4 rounded-xl bg-orange-50 border border-orange-100">
                <h4 className="font-semibold text-orange-800 mb-2">👻 无头模式</h4>
                <p className="text-orange-600 text-sm">后台运行，不显示浏览器界面，效率更高</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <FileText className="text-white" size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-800">报告功能</h2>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-700">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-bold">✓</span>
                <span>操作摘要和详细日志</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-bold">✓</span>
                <span>参与的活动列表</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-bold">✓</span>
                <span>价格计算详情</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-bold">✓</span>
                <span>专业运营建议</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-bold">✓</span>
                <span>支持导出 Markdown 和 HTML</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-3xl p-8 md:p-12 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">准备好提升您的OTA运营效率了吗？</h2>
            <p className="text-white/80 mb-8 text-lg">
              立即开始使用 OTA Manager，让您的酒店/民宿获得更多曝光和订单
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all"
            >
              查看 GitHub 仓库
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
