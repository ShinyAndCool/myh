// pages/me/me.js
const app = getApp();

Page({
  data: {
    appointmentCount: 0,
    consultCount: 0,
    patientCount: 0,
    isLogin: false,
    userInfo: null
  },

  onShow: function () {
    const appointments = wx.getStorageSync('appointmentRecords') || [];
    const patients = wx.getStorageSync('patients') || [];
    // 模拟获取咨询记录数量
    const consults = wx.getStorageSync('consultRecords') || [];
    
    const userInfo = app.globalData.userInfo;
    let maskedPhone = '';
    
    if (userInfo) {
      // 模拟手机号（如果用户信息中没有）
      const phone = userInfo.phone || '13800138000';
      maskedPhone = phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
    }

    this.setData({
      appointmentCount: appointments.length,
      consultCount: consults.length,
      patientCount: patients.length,
      isLogin: app.globalData.isLogin,
      userInfo: userInfo,
      maskedPhone: maskedPhone
    });
  },

  goToLogin: function () {
    wx.navigateTo({
      url: '/pages/login/login'
    });
  },

  handleLogout: function () {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('userInfo');
          app.globalData.userInfo = null;
          app.globalData.isLogin = false;
          this.setData({
            isLogin: false,
            userInfo: null
          });
          wx.showToast({
            title: '已退出登录',
            icon: 'none'
          });
        }
      }
    });
  },

  goToRecords: function () {
    wx.navigateTo({
      url: '/pages/appointment/records/records'
    });
  },

  goToConsultRecords: function () {
    // 暂时跳转到咨询列表页，或者专门的咨询记录页
    // 这里假设复用咨询会话列表页，或者后续创建专门的记录页
    // 如果没有专门的记录页，可以先提示
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  goToPatients: function () {
    wx.navigateTo({
      url: '/pages/patient/list/list'
    });
  }
});
