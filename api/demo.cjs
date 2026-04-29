const ReportGenerator = require('./services/ReportGenerator.cjs');
const { SAMPLE_ACTIVITIES, PLATFORMS } = require('./utils/constants.cjs');

// 创建报告生成器实例
const generator = new ReportGenerator();

// 添加示例数据
SAMPLE_ACTIVITIES.forEach(activity => {
  generator.addActivity(activity);
});

// 添加价格计算示例
PLATFORMS.slice(0, 3).forEach(platform => {
  generator.addPriceCalculation({
    basePrice: 500,
    discount: 0.15,
    discountedPrice: 425,
    commissionRate: platform.commissionRate,
    netPrice: 425 * (1 - platform.commissionRate),
    platform: platform.name
  });
});

// 添加操作日志
generator.addActionLog({
  timestamp: new Date().toISOString(),
  platform: 'ctrip',
  action: 'login',
  details: { method: 'password' },
  status: 'success'
});

generator.addActionLog({
  timestamp: new Date().toISOString(),
  platform: 'ctrip',
  action: 'get_activities',
  details: { count: 2 },
  status: 'success'
});

generator.addActionLog({
  timestamp: new Date().toISOString(),
  platform: 'ctrip',
  action: 'join_activity',
  details: { activityId: 'act_001' },
  status: 'success'
});

// 生成报告
console.log('📊 正在生成报告...\n');
const report = generator.generateReport();
console.log('✅ 报告生成成功！\n');

// 输出生成的 Markdown 报告
console.log('📝 Markdown 报告预览：\n');
console.log(generator.exportMarkdown());

console.log('\n' + '='.repeat(80) + '\n');

console.log('🎯 报告摘要：');
console.log(`- 发现活动: ${report.summary.totalActivities} 个`);
console.log(`- 符合条件: ${report.summary.eligibleActivities} 个`);
console.log(`- 价格变更: ${report.summary.totalPriceChanges} 次`);
console.log(`- 成功操作: ${report.summary.successfulActions} 次`);
console.log(`- 涉及平台: ${report.summary.platforms.join(', ')}`);

console.log('\n💡 运营建议：');
report.suggestions.forEach((suggestion, idx) => {
  console.log(`${idx + 1}. ${suggestion}`);
});

console.log('\n✅ 演示完成！报告生成器工作正常。');
