import { Feature } from '../utils/types';

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

export const FeatureCard = ({ feature, index }: FeatureCardProps) => {
  return (
    <div
      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 card-hover animate-slide-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
        <span className="text-2xl">{feature.icon}</span>
      </div>
      
      <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
      
      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
      
      <div className="mt-4 h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </div>
  );
};
