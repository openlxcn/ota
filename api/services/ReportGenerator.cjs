const { SAMPLE_SUGGESTIONS, PLATFORMS } = require('../utils/constants.cjs');

class ReportGenerator {
  constructor() {
    this.activityData = [];
    this.priceCalculations = [];
    this.actionLogs = [];
  }

  addActivity(activity) {
    this.activityData.push(activity);
  }

  addPriceCalculation(calculation) {
    this.priceCalculations.push(calculation);
  }

  addActionLog(log) {
    this.actionLogs.push(log);
  }

  generateReport() {
    const date = new Date().toISOString().split('T')[0];
    const summary = this.generateSummary();
    const suggestions = this.getSuggestions();

    return {
      date,
      activities: this.activityData,
      priceCalculations: this.priceCalculations,
      logs: this.actionLogs,
      suggestions,
      summary
    };
  }

  generateSummary() {
    const totalActivities = this.activityData.length;
    const eligibleActivities = this.activityData.filter(a => a.eligible).length;
    const totalPriceChanges = this.priceCalculations.length;
    const successfulActions = this.actionLogs.filter(l => l.status === 'success').length;

    return {
      totalActivities,
      eligibleActivities,
      totalPriceChanges,
      successfulActions,
      platforms: [...new Set(this.activityData.map(a => a.platform))]
    };
  }

  getSuggestions() {
    const currentMonth = new Date().getMonth();
    const isPeakSeason = currentMonth >= 5 && currentMonth <= 9; // 旺季：6-10月
    
    let suggestions = [...SAMPLE_SUGGESTIONS];
    
    if (isPeakSeason) {
      suggestions.push('当前是旺季，建议适当提高价格以获得更高收益');
    } else {
      suggestions.push('当前是淡季，建议积极参与平台活动以提高入住率');
    }

    return suggestions;
  }

  exportMarkdown() {
    const report = this.generateReport();
    
    let markdown = `# OTA 运营报告 - ${report.date}\n\n`;
    
    markdown += `## 摘要\n\n`;
    markdown += `- 发现活动: ${report.summary.totalActivities} 个\n`;
    markdown += `- 符合条件: ${report.summary.eligibleActivities} 个\n`;
    markdown += `- 价格变更: ${report.summary.totalPriceChanges} 次\n`;
    markdown += `- 成功操作: ${report.summary.successfulActions} 次\n\n`;

    if (report.activities.length > 0) {
      markdown += `## 活动列表\n\n`;
      markdown += `| 平台 | 活动名称 | 折扣 | 开始日期 | 结束日期 |\n`;
      markdown += `|------|----------|------|----------|----------|\n`;
      
      report.activities.forEach(activity => {
        markdown += `| ${activity.platform} | ${activity.name} | ${(activity.discount * 100).toFixed(0)}% | ${activity.startDate} | ${activity.endDate} |\n`;
      });
      markdown += `\n`;
    }

    if (report.priceCalculations.length > 0) {
      markdown += `## 价格计算详情\n\n`;
      
      report.priceCalculations.forEach(calc => {
        markdown += `### ${calc.platform}\n`;
        markdown += `- 基础价格: ¥${calc.basePrice}\n`;
        markdown += `- 折扣: ${(calc.discount * 100).toFixed(0)}%\n`;
        markdown += `- 折扣后价格: ¥${calc.discountedPrice}\n`;
        markdown += `- 佣金比例: ${(calc.commissionRate * 100).toFixed(0)}%\n`;
        markdown += `- 到手价格: ¥${calc.netPrice}\n\n`;
      });
    }

    if (report.suggestions.length > 0) {
      markdown += `## 运营建议\n\n`;
      report.suggestions.forEach((suggestion, idx) => {
        markdown += `${idx + 1}. ${suggestion}\n`;
      });
      markdown += `\n`;
    }

    markdown += `---\n`;
    markdown += `*报告由 OTA Manager 自动生成*\n`;

    return markdown;
  }

  exportHTML() {
    const markdown = this.exportMarkdown();
    
    let html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OTA 运营报告</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      max-width: 900px;
      margin: 0 auto;
      padding: 40px 20px;
      line-height: 1.6;
      color: #333;
    }
    h1, h2, h3 { color: #1e40af; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { border: 1px solid #e5e7eb; padding: 12px; text-align: left; }
    th { background: #f3f4f6; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 0.9em; }
  </style>
</head>
<body>
  ${this.markdownToHTML(markdown)}
</body>
</html>`;

    return html;
  }

  markdownToHTML(md) {
    return md
      .replace(/^# (.*$)/gm, '<h1>$1</h1>')
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^\|(.*)\|$/gm, (match, content) => {
        if (content.includes('---')) return '';
        if (content.includes('平台')) return `<thead><tr>${content.split('|').filter(c => c.trim()).map(c => `<th>${c.trim()}</th>`).join('')}</tr></thead>`;
        return `<tr>${content.split('|').filter(c => c.trim()).map(c => `<td>${c.trim()}</td>`).join('')}</tr>`;
      })
      .replace(/<tr>.*<\/tr>/s, match => `<table>${match}</table>`)
      .replace(/^- (.*$)/gm, '<li>$1</li>')
      .replace(/^\* (.*$)/gm, '<li>$1</li>')
      .replace(/^(\d+)\. (.*$)/gm, '<li>$2</li>')
      .replace(/<li>.*<\/li>/s, match => `<ul>${match}</ul>`)
      .replace(/---/g, '<hr>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/^(?!<[h|u|t|p])(.*)$/gm, '<p>$1</p>')
      .replace(/<p><\/p>/g, '');
  }

  reset() {
    this.activityData = [];
    this.priceCalculations = [];
    this.actionLogs = [];
  }
}

module.exports = ReportGenerator;
