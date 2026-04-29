import { Github, Twitter, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                <span className="text-white text-xl">🌟</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">OTA Manager</h3>
                <p className="text-sm text-gray-400">智能平台管理工具</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              一站式管理您的OTA平台，让运营更简单高效
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">快速链接</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/features" className="hover:text-white transition-colors">功能介绍</a></li>
              <li><a href="/manual" className="hover:text-white transition-colors">使用手册</a></li>
              <li><a href="/changelog" className="hover:text-white transition-colors">更新日志</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">关于我们</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">关注我们</h4>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Github size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="mailto:contact@example.com" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>© 2024 OTA Manager. All rights reserved.</p>
          <p className="mt-2">Made with ❤️ for the hospitality industry</p>
        </div>
      </div>
    </footer>
  );
};
