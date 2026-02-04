// pages/region/select/select.js
const mockData = require('../../../utils/mockData.js');

Page({
  data: {
    popularCities: [],
    allCities: []
  },

  onLoad: function () {
    this.setData({
      popularCities: mockData.popularCities,
      allCities: mockData.allCities
    });
  },

  selectRegion: function (e) {
    const region = e.currentTarget.dataset.region;
    wx.setStorageSync('selectedRegion', region);
    wx.navigateBack();
  }
});
