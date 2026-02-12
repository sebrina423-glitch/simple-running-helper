// 首页
Page({
  data: {
    userName: '',
    userRole: '',
    myRequests: [],
    openRequests: []
  },

  onLoad() {
    const userInfo = getApp().globalData.userInfo;
    if (!userInfo) {
      wx.redirectTo({ url: '/pages/login/login' });
      return;
    }

    this.setData({
      userName: userInfo.name,
      userRole: userInfo.role
    });

    this.loadData();
  },

  onShow() {
    this.loadData();
  },

  // 加载数据
  loadData() {
    const requests = wx.getStorageSync('requests') || [];
    const userInfo = getApp().globalData.userInfo;

    if (userInfo.role === 'blind') {
      // 盲人：显示自己的需求
      const myRequests = requests.filter(r => r.userId === userInfo.id);
      this.setData({ myRequests });
    } else {
      // 志愿者：显示待接单的需求
      const openRequests = requests.filter(r => r.status === 'open');
      this.setData({ openRequests });
    }
  },

  // 跳转到创建需求页面
  goCreate() {
    wx.navigateTo({ url: '/pages/create/create' });
  },

  // 跳转到详情页面
  goDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },

  // 接单
  acceptRequest(e) {
    const id = e.currentTarget.dataset.id;
    const requests = wx.getStorageSync('requests') || [];
    const userInfo = getApp().globalData.userInfo;

    // 找到这个需求并更新状态
    const request = requests.find(r => r.id === id);
    if (request) {
      request.status = 'accepted';
      request.volunteerId = userInfo.id;
      request.volunteerName = userInfo.name;

      wx.setStorageSync('requests', requests);

      wx.showToast({ title: '接单成功' });
      this.loadData();
    }
  }
});
