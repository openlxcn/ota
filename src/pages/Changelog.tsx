import { Timeline } from '../components/Timeline';
import { VERSIONS } from '../utils/constants';
import { History, Rocket } from 'lucide-react';

export const Changelog = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-4">
            <History size={16} />
            更新历史
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            版本<span className="gradient-text"> 更新记录</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            查看 OTA Manager 的发展历程和功能更新
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Timeline versions={VERSIONS} />
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Rocket className="text-white" size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">未来计划</h2>
                <p className="text-gray-600">我们正在开发的功能</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {[
                '支持更多OTA平台',
                'AI 智能定价推荐',
                '多房间批量管理',
                '数据统计仪表盘',
                '移动端 App',
                '团队协作功能'
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl p-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                    🚀
                  </div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">有功能建议或发现Bug？</p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold"
          >
            在 GitHub 提交 Issue →
          </a>
        </div>
      </div>
    </div>
  );
};
