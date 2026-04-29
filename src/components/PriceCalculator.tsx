import { usePriceCalculator } from '../hooks/usePriceCalculator';
import { PLATFORMS } from '../utils/constants';
import { Calculator, TrendingDown, TrendingUp, DollarSign, Percent } from 'lucide-react';

export const PriceCalculator = () => {
  const { basePrice, setBasePrice, discount, setDiscount, platform, setPlatform, calculate } = usePriceCalculator();
  const result = calculate();

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-purple-500 flex items-center justify-center">
          <Calculator className="text-white" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">智能价格计算器</h3>
          <p className="text-gray-600 text-sm">实时计算到手价格</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <DollarSign size={16} className="inline mr-1" />
              基础房价 (元)
            </label>
            <input
              type="number"
              value={basePrice}
              onChange={(e) => setBasePrice(Number(e.target.value) || 0)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
              placeholder="请输入基础房价"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Percent size={16} className="inline mr-1" />
              活动折扣
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="0.5"
                step="0.01"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="flex-1"
              />
              <span className="text-lg font-bold text-orange-600 w-16 text-right">
                {(discount * 100).toFixed(0)}%
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              选择平台
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value as any)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            >
              {PLATFORMS.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.displayName} (佣金 {((p.commissionRate * 100).toFixed(0)}%)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6 space-y-4">
          <h4 className="font-bold text-gray-800 mb-4">计算结果</h4>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">折扣后价格</span>
              <span className="text-lg font-semibold text-gray-800">
                ¥{result.discountedPrice.toFixed(2)}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">平台佣金</span>
              <span className="text-lg font-semibold text-orange-600 flex items-center gap-1">
                <TrendingDown size={18} />
                -{(result.discountedPrice * result.commissionRate).toFixed(2)}
              </span>
            </div>
            
            <div className="h-px bg-gray-200 my-2" />
            
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-800">实际到手价</span>
              <span className="text-2xl font-bold gradient-text flex items-center gap-1">
                <TrendingUp size={24} />
                ¥{result.netPrice.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="mt-4 p-3 bg-white rounded-lg text-sm text-gray-600">
            <p>💡 提示：您可以根据目标到手价，反向推算应该设置的基础房价</p>
          </div>
        </div>
      </div>
    </div>
  );
};
