// 聊天页面
Page({
  data: {
    messages: [],
    inputText: '',
    scrollId: '',
    requestId: 0
  },

  onLoad(options) {
    this.setData({ requestId: parseInt(options.id) });
    this.loadMessages();
  },

  loadMessages() {
    const chatKey = `chat_${this.data.requestId}`;
    const messages = wx.getStorageSync(chatKey) || [];
    const userInfo = getApp().globalData.userInfo;

    // 标记哪些是自己发的
    messages.forEach(msg => {
      msg.isMine = msg.userId === userInfo.id;
    });

    this.setData({
      messages,
      scrollId: `msg${messages.length - 1}`
    });
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value });
  },

  send() {
    if (!this.data.inputText.trim()) return;

    const userInfo = getApp().globalData.userInfo;
    const chatKey = `chat_${this.data.requestId}`;
    const messages = wx.getStorageSync(chatKey) || [];

    messages.push({
      text: this.data.inputText,
      userId: userInfo.id,
      userName: userInfo.name,
      time: new Date().toLocaleTimeString()
    });

    wx.setStorageSync(chatKey, messages);

    this.setData({ inputText: '' });
    this.loadMessages();
  }
});
