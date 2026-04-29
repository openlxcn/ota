import { useState } from 'react';
import { OtaPlatform, PriceCalculation } from '../utils/types';
import { PLATFORMS } from '../utils/constants';

export const usePriceCalculator = () => {
  const [basePrice, setBasePrice] = useState<number>(500);
  const [discount, setDiscount] = useState<number>(0.15);
  const [platform, setPlatform] = useState<OtaPlatform>('ctrip');

  const calculate = (): PriceCalculation => {
    const config = PLATFORMS.find(p => p.name === platform);
    const commissionRate = config?.commissionRate || 0.12;
    
    const discountedPrice = basePrice * (1 - discount);
    const netPrice = discountedPrice * (1 - commissionRate);
    
    return {
      basePrice,
      discount,
      discountedPrice: Math.round(discountedPrice * 100) / 100,
      commissionRate,
      netPrice: Math.round(netPrice * 100) / 100,
      platform
    };
  };

  const reverseCalculate = (netPrice: number, discount: number, platform: OtaPlatform): PriceCalculation => {
    const config = PLATFORMS.find(p => p.name === platform);
    const commissionRate = config?.commissionRate || 0.12;
    
    const discountedPrice = netPrice / (1 - commissionRate);
    const basePrice = discountedPrice / (1 - discount);
    
    return {
      basePrice: Math.round(basePrice * 100) / 100,
      discount,
      discountedPrice: Math.round(discountedPrice * 100) / 100,
      commissionRate,
      netPrice,
      platform
    };
  };

  return {
    basePrice,
    setBasePrice,
    discount,
    setDiscount,
    platform,
    setPlatform,
    calculate,
    reverseCalculate
  };
};
