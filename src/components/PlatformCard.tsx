import { PlatformConfig } from '../utils/types';

interface PlatformCardProps {
  platform: PlatformConfig;
  index: number;
}

export const PlatformCard = ({ platform, index }: PlatformCardProps) => {
  return (
    <div
      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 card-hover animate-slide-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
          <span className="text-3xl">{platform.icon}</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">{platform.displayName}</h3>
          <p className="text-gray-500 text-sm">佣金: {(platform.commissionRate * 100).toFixed(0)}%</p>
        </div>
      </div>
      
      <p className="text-gray-600 text-sm leading-relaxed mb-4">
        {platform.description}
      </p>
      
      <a
        href={platform.loginUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm"
      >
        访问官网 →
      </a>
    </div>
  );
};
