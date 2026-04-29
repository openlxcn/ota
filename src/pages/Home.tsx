import { Hero } from '../components/Hero';
import { FeatureCard } from '../components/FeatureCard';
import { PlatformCard } from '../components/PlatformCard';
import { PriceCalculator } from '../components/PriceCalculator';
import { FEATURES, PLATFORMS } from '../utils/constants';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">核心功能</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们提供一系列强大的功能，帮助您更高效地管理OTA平台
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, index) => (
              <FeatureCard key={feature.id} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              支持的<span className="gradient-text"> OTA平台</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              一站式管理您的所有OTA平台账号
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PLATFORMS.map((platform, index) => (
              <PlatformCard key={platform.name} platform={platform} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-600 rounded-full text-sm font-medium mb-4">
                <Sparkles size={16} />
                实时计算
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                试试我们的<span className="gradient-text"> 价格计算器</span>
              </h2>
              <p className="text-gray-600">
                快速计算您的实际到手价格，为活动定价做准备
              </p>
            </div>
            
            <PriceCalculator />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-3xl p-8 md:p-12 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                准备好开始了吗？
              </h2>
              <p className="text-white/80 mb-8 text-lg">
                立即使用 OTA Manager，让您的酒店/民宿获得更多曝光和订单
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/manual"
                  className="bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                >
                  查看使用手册
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
