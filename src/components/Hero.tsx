import { ArrowRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 gradient-bg opacity-5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full text-primary-700 text-sm font-medium mb-6">
              <span className="animate-bounce-slow">✨</span>
              智能OTA平台管理工具
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              让
              <span className="gradient-text"> OTA运营 </span>
              更简单高效
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              一站式管理携程、美团、飞猪、抖音、小红书等主流平台，
              智能价格计算，自动活动报名，让您的酒店/民宿获得更多曝光
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link
              to="/features"
              className="btn-primary text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2"
            >
              了解功能
              <ArrowRight size={20} />
            </Link>
            
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl font-semibold border-2 border-gray-200 hover:border-primary-200 hover:bg-gray-50 transition-all flex items-center gap-2"
            >
              <Github size={20} />
              GitHub
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            {[
              { label: '支持平台', value: '5+' },
              { label: '智能活动', value: '自动化' },
              { label: '价格计算', value: '实时' },
              { label: '报告生成', value: '一键' }
            ].map((stat, index) => (
              <div key={index} className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full opacity-20 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-200 rounded-full opacity-20 blur-3xl" />
    </section>
  );
};
