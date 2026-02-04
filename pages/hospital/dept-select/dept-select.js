// pages/hospital/dept-select/dept-select.js
const mockData = require('../../../utils/mockData.js');

Page({
  data: {
    departments: []
  },

  onLoad: function () {
    this.setData({
      departments: mockData.departments
    });
  },

  selectDept: function (e) {
    const { id, name } = e.currentTarget.dataset;
    wx.setStorageSync('selectedDept', { id, name });
    wx.navigateBack();
  }
});
