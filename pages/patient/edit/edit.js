// pages/patient/edit/edit.js
Page({
  data: {
    patient: {},
    isEdit: false,
    id: null
  },

  onLoad: function (options) {
    if (options.id) {
      const patients = wx.getStorageSync('patients') || [];
      const patient = patients.find(p => p.id == options.id);
      if (patient) {
        this.setData({
          patient,
          isEdit: true,
          id: options.id
        });
        wx.setNavigationBarTitle({ title: '编辑就诊人' });
      }
    } else {
      wx.setNavigationBarTitle({ title: '添加就诊人' });
    }
  },

  savePatient: function (e) {
    const { name, gender, age, idCard, isDefault } = e.detail.value;
    if (!name || !gender || !age || !idCard) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }

    let patients = wx.getStorageSync('patients') || [];
    
    // 如果设置为默认，先取消其他人的默认状态
    if (isDefault) {
      patients.forEach(p => p.isDefault = false);
    }

    if (this.data.isEdit) {
      const index = patients.findIndex(p => p.id == this.data.id);
      patients[index] = { ...patients[index], name, gender, age, idCard, isDefault };
    } else {
      patients.push({
        id: Date.now(),
        name,
        gender,
        age,
        idCard,
        isDefault
      });
    }

    wx.setStorageSync('patients', patients);
    wx.showToast({ title: '保存成功' });
    setTimeout(() => {
      wx.navigateBack();
    }, 1500);
  },

  deletePatient: function () {
    wx.showModal({
      title: '确认删除',
      content: '确定要删除该就诊人吗？',
      success: (res) => {
        if (res.confirm) {
          let patients = wx.getStorageSync('patients') || [];
          patients = patients.filter(p => p.id != this.data.id);
          wx.setStorageSync('patients', patients);
          wx.navigateBack();
        }
      }
    });
  }
});
