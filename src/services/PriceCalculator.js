class PriceCalculator {
  constructor(platform) {
    this.platform = platform;
    this.platformConfigs = {
      ctrip: { commissionRate: 0.15 },
      meituan: { commissionRate: 0.12 },
      fliggy: { commissionRate: 0.10 },
      douyin: { commissionRate: 0.08 },
      xiaohongshu: { commissionRate: 0.10 }
    };
  }

  calculateNetPrice(basePrice, discount) {
    const config = this.platformConfigs[this.platform] || { commissionRate: 0.12 };
    const discountedPrice = basePrice * (1 - discount);
    const netPrice = discountedPrice * (1 - config.commissionRate);
    
    return {
      basePrice,
      discount,
      discountedPrice: Math.round(discountedPrice * 100) / 100,
      commissionRate: config.commissionRate,
      netPrice: Math.round(netPrice * 100) / 100,
      platform: this.platform
    };
  }

  reverseCalculate(netPrice, discount) {
    const config = this.platformConfigs[this.platform] || { commissionRate: 0.12 };
    const discountedPrice = netPrice / (1 - config.commissionRate);
    const basePrice = discountedPrice / (1 - discount);
    
    return {
      netPrice,
      discount,
      discountedPrice: Math.round(discountedPrice * 100) / 100,
      commissionRate: config.commissionRate,
      basePrice: Math.round(basePrice * 100) / 100,
      platform: this.platform
    };
  }
}

module.exports = PriceCalculator;
