// 登录页面
Page({
  data: {
    name: '',
    role: 'blind' // 默认选择盲人
  },

  // 输入昵称
  onNameInput(e) {
    this.setData({ name: e.detail.value });
  },

  // 选择角色
  selectRole(e) {
    this.setData({ role: e.currentTarget.dataset.role });
  },

  // 登录
  login() {
    if (!this.data.name) {
      wx.showToast({
        title: '请输入昵称',
        icon: 'none'
      });
      return;
    }

    // 保存用户信息到本地
    const userInfo = {
      name: this.data.name,
      role: this.data.role,
      id: Date.now() // 用时间戳作为ID
    };

    wx.setStorageSync('userInfo', userInfo);
    getApp().globalData.userInfo = userInfo;

    // 跳转到首页
    wx.redirectTo({
      url: '/pages/home/home'
    });
  }
});
