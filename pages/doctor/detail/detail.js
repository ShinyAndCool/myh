// pages/doctor/detail/detail.js
const mockData = require('../../../utils/mockData.js');

Page({
  data: {
    doctor: null,
    selectedHospitalId: null,
    selectedDate: '',
    currentSource: null,
    hospitalSources: [],
    selectedPatient: null
  },

  onShow: function () {
    const tempPatient = wx.getStorageSync('tempSelectedPatient');
    if (tempPatient) {
      this.setData({ selectedPatient: tempPatient });
      wx.removeStorageSync('tempSelectedPatient');
    }
  },

  onLoad: function (options) {
    const { id } = options;
    const doctor = mockData.doctors.find(d => d.id == id);
    if (doctor) {
      const selectedHospitalId = doctor.hospitals[0].id;
      const hospitalSources = doctor.sources[selectedHospitalId] || [];
      const selectedDate = hospitalSources.length > 0 ? hospitalSources[0].date : '';
      
      this.setData({
        doctor,
        selectedHospitalId,
        hospitalSources,
        selectedDate,
        currentSource: hospitalSources.length > 0 ? hospitalSources[0] : null
      });
      wx.setNavigationBarTitle({
        title: doctor.name
      });
    }
  },

  selectHospital: function (e) {
    const hospitalId = e.currentTarget.dataset.id;
    const hospitalSources = this.data.doctor.sources[hospitalId] || [];
    const selectedDate = hospitalSources.length > 0 ? hospitalSources[0].date : '';
    
    this.setData({
      selectedHospitalId: hospitalId,
      hospitalSources,
      selectedDate,
      currentSource: hospitalSources.length > 0 ? hospitalSources[0] : null
    });
  },

  selectDate: function (e) {
    const date = e.currentTarget.dataset.date;
    const source = this.data.hospitalSources.find(s => s.date === date);
    this.setData({
      selectedDate: date,
      currentSource: source
    });
  },

  goToSelectPatient: function () {
    wx.navigateTo({
      url: '/pages/patient/list/list?isSelect=true'
    });
  },

  reserve: function (e) {
    const period = e.currentTarget.dataset.period;
    const { currentSource, doctor, selectedPatient, selectedHospitalId } = this.data;
    
    if (!selectedPatient) {
      wx.showToast({ title: '请先选择就诊人', icon: 'none' });
      return;
    }

    const hospital = doctor.hospitals.find(h => h.id == selectedHospitalId);

    let isAvailable = false;
    if (period === '上午' && currentSource.morning) isAvailable = true;
    if (period === '下午' && currentSource.afternoon) isAvailable = true;
    if (period === '晚上' && currentSource.night) isAvailable = true;

    if (!isAvailable) {
      wx.showToast({
        title: '该时段已约满',
        icon: 'none'
      });
      return;
    }

    wx.showModal({
      title: '预约确认',
      content: `确认预约 ${doctor.name} 医生\n医院：${hospital.name}\n时间：${currentSource.date} ${period}\n就诊人：${selectedPatient.name}`,
      success: (res) => {
        if (res.confirm) {
          // 模拟预约成功，保存到本地存储
          const records = wx.getStorageSync('appointmentRecords') || [];
          records.push({
            id: Date.now(),
            doctorName: doctor.name,
            doctorTitle: doctor.title,
            deptName: doctor.deptName,
            hospitalName: hospital.name,
            patientName: selectedPatient.name,
            date: currentSource.date,
            period: period,
            status: '已预约'
          });
          wx.setStorageSync('appointmentRecords', records);
          
          wx.showToast({
            title: '预约成功',
            icon: 'success'
          });
          setTimeout(() => {
            wx.navigateTo({
              url: '/pages/appointment/records/records'
            });
          }, 1500);
        }
      }
    });
  }
});
