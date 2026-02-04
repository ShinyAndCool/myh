// pages/doctor/list/list.js
const mockData = require('../../../utils/mockData.js');

Page({
  data: {
    doctors: []
  },

  onLoad: function (options) {
    const { deptId, hospitalId } = options;
    const doctors = mockData.doctors.filter(d => d.deptId == deptId);
    this.setData({
      doctors
    });
    
    const dept = mockData.departments.find(d => d.id == deptId);
    if (dept) {
      wx.setNavigationBarTitle({
        title: dept.name
      });
    }
  },

  goToDoctorDetail: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/doctor/detail/detail?id=${id}`
    });
  }
});
