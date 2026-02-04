// pages/hospital/detail/detail.js
const mockData = require('../../../utils/mockData.js');

Page({
  data: {
    hospital: null,
    hospitalDepartments: []
  },

  onLoad: function (options) {
    const { id } = options;
    const hospital = mockData.hospitals.find(h => h.id == id);
    if (hospital) {
      const hospitalDepartments = mockData.departments.filter(d => hospital.deptIds.includes(d.id));
      this.setData({
        hospital,
        hospitalDepartments
      });
      wx.setNavigationBarTitle({
        title: hospital.name
      });
    }
  },

  goToDoctorList: function (e) {
    const deptId = e.currentTarget.dataset.id;
    const hospitalId = this.data.hospital.id;
    wx.navigateTo({
      url: `/pages/doctor/list/list?deptId=${deptId}&hospitalId=${hospitalId}`
    });
  }
});
