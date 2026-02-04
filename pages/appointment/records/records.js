// pages/appointment/records/records.js
Page({
  data: {
    records: []
  },

  onShow: function () {
    const records = wx.getStorageSync('appointmentRecords') || [];
    this.setData({
      records: records.reverse() // 最新的在前面
    });
  }
});
