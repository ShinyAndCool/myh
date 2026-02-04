// pages/hospital/list/list.js
const mockData = require('../../../utils/mockData.js');

Page({
  data: {
    hospitals: [],
    filteredHospitals: [],
    selectedDeptId: null,
    selectedDeptName: '',
    selectedRegion: ''
  },

  onLoad: function (options) {
    const { deptId, region } = options;
    const selectedDept = mockData.departments.find(d => d.id == deptId);
    
    this.setData({
      hospitals: mockData.hospitals,
      selectedDeptId: deptId || null,
      selectedDeptName: selectedDept ? selectedDept.name : '',
      selectedRegion: region || ''
    }, () => {
      this.filterHospitals();
    });
  },

  onShow: function() {
    // 检查是否有选中的地区或科室返回
    const selectedRegion = wx.getStorageSync('selectedRegion');
    const selectedDept = wx.getStorageSync('selectedDept');
    
    let needsUpdate = false;
    let updateData = {};

    if (selectedRegion !== undefined) {
      updateData.selectedRegion = selectedRegion === '全部' ? '' : selectedRegion;
      wx.removeStorageSync('selectedRegion');
      needsUpdate = true;
    }

    if (selectedDept !== undefined) {
      updateData.selectedDeptId = selectedDept ? selectedDept.id : null;
      updateData.selectedDeptName = selectedDept ? selectedDept.name : '全部科室';
      wx.removeStorageSync('selectedDept');
      needsUpdate = true;
    }

    if (needsUpdate) {
      this.setData(updateData, () => {
        this.filterHospitals();
      });
    }
  },

  goToDeptSelect: function() {
    wx.navigateTo({
      url: '/pages/hospital/dept-select/dept-select'
    });
  },

  goToRegionSelect: function() {
    wx.navigateTo({
      url: '/pages/region/select/select?from=hospitalList'
    });
  },

  filterHospitals: function () {
    const { hospitals, selectedDeptId, selectedRegion } = this.data;
    let filtered = hospitals;

    if (selectedDeptId && selectedDeptId !== 'null') {
      filtered = filtered.filter(h => h.deptIds.includes(parseInt(selectedDeptId)));
    }

    if (selectedRegion) {
      filtered = filtered.filter(h => h.region === selectedRegion);
    }

    this.setData({
      filteredHospitals: filtered
    });
  },

  goToHospitalDetail: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/hospital/detail/detail?id=${id}`
    });
  }
});
