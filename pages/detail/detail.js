// 需求详情页面
Page({
  data: {
    request: {}
  },

  onLoad(options) {
    const id = parseInt(options.id);
    const requests = wx.getStorageSync('requests') || [];
    const request = requests.find(r => r.id === id);

    if (request) {
      this.setData({ request });
    }
  },

  goChat() {
    const id = this.data.request.id;
    wx.navigateTo({
      url: `/pages/chat/chat?id=${id}`
    });
  }
});
