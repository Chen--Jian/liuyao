const { getTodayKey } = require('./utils/storage.js');

App({
  onLaunch: function() {
    if (wx.cloud) {
      wx.cloud.init({
        env: 'cloud1-d8gevq48p42e19c7f',
        traceUser: true
      });
    }
    // 全局设置深色背景，解决页面切换白闪
    try {
      wx.setBackgroundColor({
        backgroundColor: '#0a0e1a',
        backgroundColorTop: '#0a0e1a',
        backgroundColorBottom: '#0a0e1a'
      });
      wx.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: '#0a0e1a'
      });
    } catch(e) {}

    var today = getTodayKey();
    var count = wx.getStorageSync('tianji_daily_' + today) || 0;
    this.globalData.dailyCount = count;
    var limit = wx.getStorageSync('tianji_daily_limit');
    this.globalData.dailyLimit = limit !== false;
  },
  globalData: {
    dailyCount: 0,
    dailyLimit: true,
    selectedCategory: 'all'
  }
});
