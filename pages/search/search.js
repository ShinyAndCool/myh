const mockData = require('../../utils/mockData.js');

Page({
  data: {
    keyword: '',
    results: [],
    loading: false,
    hotSearches: ['北京协和医院', '张医生', '瑞金医院', '李医生'],
    searchHistory: ['北京协和', '感冒'],
  },

  onLoad: function (options) {
    // 从本地缓存读取搜索历史
    const history = wx.getStorageSync('searchHistory') || [];
    this.setData({ searchHistory: history });

    if (options.keyword) {
      this.setData({ keyword: options.keyword });
      this.performSearch(options.keyword);
    }
  },

  onInput: function (e) {
    const keyword = e.detail.value;
    this.setData({ keyword });
    if (!keyword) {
      this.setData({ results: [] });
    }
  },

  onClear: function () {
    this.setData({ keyword: '', results: [] });
  },

  clearHistory: function () {
    wx.showModal({
      title: '提示',
      content: '确定要清空搜索历史吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({ searchHistory: [] });
          wx.setStorageSync('searchHistory', []);
        }
      }
    });
  },

  onTagClick: function (e) {
    const keyword = e.currentTarget.dataset.keyword;
    this.setData({ keyword });
    this.performSearch(keyword);
  },

  onSearch: function () {
    const keyword = this.data.keyword.trim();
    if (!keyword) return;
    
    // 保存搜索历史
    let history = this.data.searchHistory;
    const index = history.indexOf(keyword);
    if (index > -1) {
      history.splice(index, 1);
    }
    history.unshift(keyword);
    history = history.slice(0, 10); // 只保留最近10条
    
    this.setData({ searchHistory: history });
    wx.setStorageSync('searchHistory', history);

    this.performSearch(keyword);
  },

  performSearch: function (keyword) {
    this.setData({ loading: true });
    
    // 模拟搜索逻辑
    const results = [];
    const kw = keyword.toLowerCase();

    // 搜索医院
    mockData.hospitals.forEach(h => {
      if (h.name.toLowerCase().includes(kw) || h.address.toLowerCase().includes(kw)) {
        results.push({ ...h, searchType: 'hospital' });
      }
    });

    // 搜索医生
    mockData.doctors.forEach(d => {
      if (d.name.toLowerCase().includes(kw) || d.goodAt.toLowerCase().includes(kw)) {
        results.push({ ...d, searchType: 'doctor', hospitalName: '北京协和医院' }); // 模拟数据补全
      }
    });

    setTimeout(() => {
      this.setData({
        results,
        loading: false
      });
    }, 300);
  },

  onItemClick: function (e) {
    const item = e.currentTarget.dataset.item;
    if (item.searchType === 'hospital') {
      wx.navigateTo({
        url: `/pages/hospital/detail/detail?id=${item.id}`
      });
    } else {
      wx.navigateTo({
        url: `/pages/doctor/detail/detail?id=${item.id}`
      });
    }
  }
});
