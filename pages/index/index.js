// pages/index/index.js
const mockData = require('../../utils/mockData.js');
const api = require('../../utils/api.js');

// 是否使用真实接口（上线时改为 true）
const USE_REAL_API = false;

Page({
  data: {
    isLoading: true,
    currentRegion: '北京市',
    departments: [],
    recommendHospitals: [],
    banners: [],
    notices: [],
    mainMenu: [],
    expertArticles: []
  },

  onLoad: function () {
    this.loadPageData();
  },

  /**
   * 加载首页所有数据
   */
  loadPageData: function () {
    this.setData({ isLoading: true });

    if (USE_REAL_API) {
      // 真实接口调用
      this.loadFromApi();
    } else {
      // 使用模拟数据
      this.loadFromMock();
    }
  },

  /**
   * 从真实接口加载数据
   */
  loadFromApi: function () {
    // 并发请求多个接口
    Promise.all([
      api.getMainMenu(),
      api.getBanners(),
      api.getNotices(),
      api.getDepartments(),
      api.getRecommendHospitals()
    ]).then(([menuRes, bannersRes, noticesRes, deptsRes, hospitalsRes]) => {
      this.setData({
        mainMenu: menuRes.data || [],
        banners: bannersRes.data || [],
        notices: noticesRes.data || [],
        departments: deptsRes.data || [],
        recommendHospitals: hospitalsRes.data || [],
        isLoading: false
      });
    }).catch(err => {
      console.error('加载首页数据失败:', err);
      this.setData({ isLoading: false });
      wx.showToast({
        title: '加载失败，请重试',
        icon: 'none'
      });
    });
  },

  /**
   * 从模拟数据加载（开发调试用）
   */
  loadFromMock: function () {
    setTimeout(() => {
      this.setData({
        mainMenu: [
          {
            id: 1,
            name: '预约挂号',
            desc: '专业医疗服务',
            icon: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
            bgClass: 'bg-primary-light',
            url: '/pages/hospital/list/list'
          },
          {
            id: 2,
            name: '在线咨询',
            desc: '医生在线答疑',
            icon: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
            bgClass: 'bg-green-light',
            url: '/pages/consult/chat/chat'
          }
        ],
        banners: [
          { id: 1, image: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png' },
          { id: 2, image: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png' }
        ],
        notices: ['欢迎使用互联网医院挂号平台', '温馨提示：请提前预约挂号，佩戴口罩就诊'],
        departments: mockData.departments,
        recommendHospitals: mockData.hospitals,
        expertArticles: [
          {
            id: 1,
            title: '秋冬季节如何科学预防流感？',
            desc: '流感高发季，这些预防措施你做对了吗？',
            author: '张文宏',
            avatar: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
            image: 'https://img.js.design/assets/img/663d9a0e6981881512f716d7.png',
            views: 12580
          },
          {
            id: 2,
            title: '高血压患者的饮食红黑榜',
            desc: '控制血压，从每一顿饭开始。',
            author: '李医生',
            avatar: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
            image: 'https://img.js.design/assets/img/663d9a0e6981881512f716d7.png',
            views: 8902
          }
        ],
        isLoading: false
      });
    }, 1000);
  },

  onShow: function() {
    // 检查是否有选中的地区返回
    const selectedRegion = wx.getStorageSync('selectedRegion');
    if (selectedRegion) {
      this.setData({
        currentRegion: selectedRegion
      });
      wx.removeStorageSync('selectedRegion');
    }
  },

  goToRegionSelect: function () {
    wx.navigateTo({
      url: '/pages/region/select/select'
    });
  },

  goToSearch: function () {
    wx.navigateTo({
      url: '/pages/search/search'
    });
  },

  goToHospitalList: function () {
    wx.navigateTo({
      url: '/pages/hospital/list/list'
    });
  },

  goToConsultChat: function () {
    wx.navigateTo({
      url: '/pages/consult/chat/chat'
    });
  },

  onMenuClick: function (e) {
    const url = e.currentTarget.dataset.url;
    if (url) {
      wx.navigateTo({ url });
    }
  },

  onDeptClick: function (e) {
    const deptId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/hospital/list/list?deptId=${deptId}`
    });
  },

  goToHospitalDetail: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/hospital/detail/detail?id=${id}`
    });
  },

  goToArticleDetail: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/article/detail/detail?id=${id}`
    });
  }
});
