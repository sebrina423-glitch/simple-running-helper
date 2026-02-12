// 简化版小程序入口
App({
  globalData: {
    userInfo: null,
    requests: [] // 存储所有需求
  },

  onLaunch() {
    // 从本地存储加载数据
    const userInfo = wx.getStorageSync('userInfo');
    const requests = wx.getStorageSync('requests') || [];

    this.globalData.userInfo = userInfo;
    this.globalData.requests = requests;
  }
});
