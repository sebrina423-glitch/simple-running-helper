// 发布需求页面
Page({
  data: {
    time: '',
    location: '',
    note: ''
  },

  onTimeInput(e) {
    this.setData({ time: e.detail.value });
  },

  onLocationInput(e) {
    this.setData({ location: e.detail.value });
  },

  onNoteInput(e) {
    this.setData({ note: e.detail.value });
  },

  submit() {
    if (!this.data.time || !this.data.location) {
      wx.showToast({
        title: '请填写时间和地点',
        icon: 'none'
      });
      return;
    }

    const userInfo = getApp().globalData.userInfo;
    const requests = wx.getStorageSync('requests') || [];

    // 创建新需求
    const newRequest = {
      id: Date.now(),
      userId: userInfo.id,
      userName: userInfo.name,
      time: this.data.time,
      location: this.data.location,
      note: this.data.note,
      status: 'open',
      createTime: new Date().toLocaleString()
    };

    requests.push(newRequest);
    wx.setStorageSync('requests', requests);

    wx.showToast({ title: '发布成功' });

    setTimeout(() => {
      wx.navigateBack();
    }, 1500);
  }
});
