import { FeatureCard } from '../components/FeatureCard';
import { FEATURES, PLATFORMS } from '../utils/constants';
import { Sparkles, Zap, Shield, BarChart3, Cpu, Target } from 'lucide-react';

export const Features = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-4">
            <Sparkles size={16} />
            强大功能
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            全面了解我们的<span className="gradient-text">功能特点</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            从平台整合到智能分析，我们提供完整的OTA运营解决方案
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Zap className="text-white" size={28} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">为什么选择我们</h2>
            </div>
            
            <div className="space-y-4">
              {[
                '一键登录多平台，无需重复操作',
                '智能活动推荐，不错过任何曝光机会',
                '价格自动计算，确保利润空间',
                '完整操作日志，所有行为可追溯',
                '专业运营建议，提升业绩表现'
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 mt-1">
                    ✓
                  </div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-orange-50 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center">
                <Target className="text-white" size={28} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">技术特点</h2>
            </div>
            
            <div className="space-y-4">
              {[
                { icon: <Cpu size={20} />, title: '浏览器自动化', desc: '基于Playwright的智能操作' },
                { icon: <Shield size={20} />, title: '安全第一', desc: '推荐使用子账号，安全可靠' },
                { icon: <BarChart3 size={20} />, title: '数据分析', desc: '完整的运营数据报告' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-purple-600">{item.icon}</div>
                    <span className="font-semibold text-gray-800">{item.title}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold text-center mb-8">支持的 OTA 平台</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {PLATFORMS.map((platform) => (
              <div key={platform.name} className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-all">
                <div className="text-4xl mb-3">{platform.icon}</div>
                <div className="font-semibold text-gray-800">{platform.displayName}</div>
                <div className="text-sm text-gray-500 mt-1">佣金 {((platform.commissionRate * 100).toFixed(0)}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
