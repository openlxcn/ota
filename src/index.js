const express = require('express');
const dotenv = require('dotenv');
const OtaManager = require('./services/OtaManager');
const PriceCalculator = require('./services/PriceCalculator');

dotenv.config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.post('/api/activities', async (req, res) => {
  try {
    const { platform, credentials } = req.body;
    const manager = new OtaManager(platform, credentials);
    const activities = await manager.getAvailableActivities();
    res.json({ success: true, data: activities });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/calculate-price', async (req, res) => {
  try {
    const { basePrice, discount, platform } = req.body;
    const calculator = new PriceCalculator(platform);
    const result = calculator.calculateNetPrice(basePrice, discount);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/join-activity', async (req, res) => {
  try {
    const { platform, credentials, activityId, netPrice } = req.body;
    const manager = new OtaManager(platform, credentials);
    const result = await manager.joinActivity(activityId, netPrice);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`OTA平台管理器服务已启动，端口: ${PORT}`);
});

module.exports = app;
