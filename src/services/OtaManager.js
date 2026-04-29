const axios = require('axios');

class OtaManager {
  constructor(platform, credentials) {
    this.platform = platform;
    this.credentials = credentials;
    this.session = null;
    this.actionLog = [];
  }

  async login() {
    this.logAction('login', { platform: this.platform });
    return { success: true, message: '登录成功' };
  }

  async getAvailableActivities() {
    await this.login();
    this.logAction('getActivities', { platform: this.platform });
    
    const mockActivities = [
      {
        id: 'act_001',
        name: '周末特惠活动',
        discount: 0.15,
        startDate: '2024-05-01',
        endDate: '2024-05-31',
        eligible: true
      },
      {
        id: 'act_002',
        name: '新客专享',
        discount: 0.20,
        startDate: '2024-05-01',
        endDate: '2024-06-30',
        eligible: true
      }
    ];
    
    return mockActivities;
  }

  async joinActivity(activityId, netPrice) {
    this.logAction('joinActivity', { activityId, netPrice });
    
    return {
      success: true,
      activityId,
      netPrice,
      message: '活动报名成功',
      timestamp: new Date().toISOString()
    };
  }

  logAction(action, details) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      platform: this.platform,
      action,
      details
    };
    this.actionLog.push(logEntry);
    console.log('[OTA Manager]', logEntry);
  }

  getActionLog() {
    return this.actionLog;
  }
}

module.exports = OtaManager;
