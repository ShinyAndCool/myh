const app = getApp();

Page({
  data: {
    isAgree: false
  },

  handleCheckboxChange: function (e) {
    this.setData({
      isAgree: e.detail.value.length > 0
    });
  },

  handleWeChatLogin: function () {
    if (!this.data.isAgree) {
      wx.showToast({
        title: '请先阅读并同意用户协议',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({
      title: '正在登录...',
    });

    // 模拟微信登录流程
    setTimeout(() => {
      const mockUserInfo = {
        nickname: '微信用户',
        avatar: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
        userId: 'HY' + Math.floor(Math.random() * 100000000),
        phone: '13800138000'
      };

      wx.setStorageSync('userInfo', mockUserInfo);
      app.globalData.userInfo = mockUserInfo;
      app.globalData.isLogin = true;

      wx.hideLoading();
      wx.showToast({
        title: '登录成功',
        icon: 'success'
      });

      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }, 1500);
  }
});