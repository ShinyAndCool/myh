// pages/patient/list/list.js
Page({
  data: {
    patients: [],
    isSelect: false
  },

  onLoad: function (options) {
    if (options.isSelect) {
      this.setData({ isSelect: true });
    }
  },

  onShow: function () {
    const savedPatients = wx.getStorageSync('patients');
    if (savedPatients && savedPatients.length > 0) {
      this.setData({ patients: savedPatients });
    } else {
      // 首次加载提供模拟数据并保存
      const mockPatients = [
        { id: 1, name: '张三', gender: '男', age: 30, idCard: '4401**********1234', isDefault: true },
        { id: 2, name: '李四', gender: '女', age: 28, idCard: '4401**********5678', isDefault: false }
      ];
      this.setData({ patients: mockPatients });
      wx.setStorageSync('patients', mockPatients);
    }
  },

  addPatient: function () {
    wx.navigateTo({
      url: '/pages/patient/edit/edit'
    });
  },

  editPatient: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/patient/edit/edit?id=${id}`
    });
  },

  onPatientSelect: function (e) {
    if (this.data.isSelect) {
      const id = e.currentTarget.dataset.id;
      const patient = this.data.patients.find(p => p.id == id);
      wx.setStorageSync('tempSelectedPatient', patient);
      wx.navigateBack();
    }
  }
});
