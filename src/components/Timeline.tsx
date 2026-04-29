import { VersionInfo } from '../utils/types';
import { CheckCircle, Calendar, Zap } from 'lucide-react';

interface TimelineProps {
  versions: VersionInfo[];
}

export const Timeline = ({ versions }: TimelineProps) => {
  return (
    <div className="space-y-8">
      {versions.map((version, index) => (
        <div key={version.version} className="relative pl-8 pb-8 border-l-2 border-primary-200">
          <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center">
            <CheckCircle className="text-white" size={14} />
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-bold">
                v{version.version}
              </span>
              <span className="flex items-center gap-2 text-gray-600">
                <Calendar size={16} />
                {version.date}
              </span>
            </div>
            
            {version.features.length > 0 && (
              <div className="mb-4">
                <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <Zap size={18} className="text-orange-500" />
                  新功能
                </h4>
                <ul className="space-y-2">
                  {version.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <span className="text-primary-500 mt-1">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {version.fixes.length > 0 && (
              <div className="mb-4">
                <h4 className="font-bold text-gray-800 mb-2">修复</h4>
                <ul className="space-y-2">
                  {version.fixes.map((fix, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <span className="text-green-500 mt-1">•</span>
                      {fix}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {version.breakingChanges.length > 0 && (
              <div>
                <h4 className="font-bold text-red-600 mb-2">⚠️ 破坏性更新</h4>
                <ul className="space-y-2">
                  {version.breakingChanges.map((change, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <span className="text-red-500 mt-1">•</span>
                      {change}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
