const app = getApp();

Page({
  data: {
    showNotice: true,
    messages: [],
    inputValue: '',
    lastMessageId: '',
    isPaid: false,
    isDoctorAssigned: false,
    consultStep: 1, // 1: 咨询内容, 2: 患者年龄, 3: 性别, 4: 完成(出支付)
    consultData: {
      content: '',
      age: '',
      gender: '',
      images: []
    },
    hasShownGuide: false,
    userInfo: null,
    ageRange: Array.from({length: 100}, (_, i) => (i + 1) + '岁'),
    genderRange: ['男', '女'],
    assistantAvatar: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png', // 助手头像
    doctorAvatar: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',    // 医生头像
    keyboardHeight: 0
  },

  onLoad: function () {
    this.setData({
      userInfo: app.globalData.userInfo
    });

    // 第一阶段：引导描述病情
    this.addAssistantMessage({
      type: 'text',
      content: '您好！我是您的智能咨询助手。为了能为您匹配到最合适的医生，请先详细描述一下您的症状和持续时间。'
    });
  },

  // 关闭顶部通知
  closeNotice: function () {
    this.setData({ showNotice: false });
  },

  // 输入监听
  onInput: function (e) {
    this.setData({ inputValue: e.detail.value });
  },

  // 发送消息
  sendMessage: function () {
    let value = '';
    const step = this.data.consultStep;

    if (step === 2) {
      value = this.data.consultData.age;
    } else if (step === 3) {
      value = this.data.consultData.gender;
    } else {
      value = this.data.inputValue.trim();
    }

    if (!value) return;

    const newMsg = {
      id: Date.now(),
      role: 'patient',
      type: 'text',
      content: value,
      time: this.getCurrentTime(),
      showTime: true // 所有消息显示时间
    };

    this.pushMessage(newMsg);
    this.setData({ inputValue: '' });

    // 处理引导步骤
    this.handleConsultStep(value);
  },

  onAgeChange: function (e) {
    const value = this.data.ageRange[e.detail.value];
    this.setData({
      'consultData.age': value
    });
    // 选择后自动执行发送逻辑
    this.sendMessage();
  },

  onGenderChange: function (e) {
    const value = this.data.genderRange[e.detail.value];
    this.setData({
      'consultData.gender': value
    });
    // 选择后自动执行发送逻辑
    this.sendMessage();
  },

  handleConsultStep: function (value) {
    const step = this.data.consultStep;
    
    if (step === 1) {
      // 记录咨询内容，进入年龄步骤
      this.setData({
        'consultData.content': value,
        consultStep: 2
      });
      setTimeout(() => {
        this.addAssistantMessage({
          type: 'text',
          content: '好的，已收到您的病情描述。请问患者的年龄是多少？'
        });
      }, 800);
    } else if (step === 2) {
      // 记录年龄，进入性别步骤
      this.setData({
        'consultData.age': value,
        consultStep: 3
      });
      setTimeout(() => {
        this.addAssistantMessage({
          type: 'text',
          content: '请问患者的性别是？（男/女）'
        });
      }, 800);
    } else if (step === 3) {
      // 记录性别，进入支付阶段
      this.setData({
        'consultData.gender': value,
        consultStep: 4,
        hasShownGuide: true
      });
      setTimeout(() => {
        this.addAssistantMessage({
          type: 'guide',
          title: '极速咨询服务说明',
          list: [
            '系统将根据您的病情智能匹配三甲公立医院出诊的医生为您解答疑问；',
            '三分钟极速接诊，超过1小时未接诊则自动退款；',
            '仅需18.90元，24小时内可以免费向医生追问20次。'
          ],
          showPay: true,
          isPaid: false
        });
      }, 1000);
    } else if (this.data.isPaid && this.data.isDoctorAssigned) {
      this.simulateDoctorReply();
    } else if (!this.data.isPaid && this.data.hasShownGuide) {
      setTimeout(() => {
        this.addAssistantMessage({
          type: 'text',
          content: '请先完成上方卡片中的支付，支付后系统将立即为您匹配专业医生。'
        });
      }, 1000);
    }
  },

  // 模拟支付
  handlePay: function () {
    wx.showLoading({ title: '支付中...' });
    setTimeout(() => {
      wx.hideLoading();
      this.setData({ isPaid: true });
      
      // 更新支付状态消息
      const messages = this.data.messages.map(msg => {
        if (msg.type === 'guide') {
          return { ...msg, isPaid: true };
        }
        return msg;
      });

      this.setData({ messages });

      this.addAssistantMessage({
        type: 'text',
        content: '支付成功！正在为您智能匹配三甲医院出诊医生，请稍候...'
      });

      // 模拟医生接诊
      setTimeout(() => {
        this.setData({ isDoctorAssigned: true });
        this.addDoctorMessage({
          type: 'text',
          content: '您好，我是系统为您匹配的三甲医院主治医师。我已经收到了您的咨询，请问您目前有什么症状？大概持续多久了？如果有病例或化验单，可以点击左下角上传图片。'
        });
      }, 2000);
    }, 1500);
  },

  // 上传图片
  uploadImage: function () {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0];
        const newMsg = {
          id: Date.now(),
          role: 'patient',
          type: 'image',
          content: tempFilePath,
          time: this.getCurrentTime(),
          showTime: true
        };
        this.pushMessage(newMsg);

        // 记录图片
        const images = [...this.data.consultData.images, tempFilePath];
        this.setData({ 'consultData.images': images });

        if (this.data.isDoctorAssigned) {
          this.simulateDoctorReply('好的，图片已收到，正在为您分析。');
        } else {
          // 引导阶段发送图片后的通用回复
          setTimeout(() => {
            this.addAssistantMessage({
              type: 'text',
              content: '已收到您上传的病例图片，我们将会在稍后为您匹配的医生展示。您还可以继续补充描述或上传其他图片。'
            });
          }, 800);
        }
      }
    });
  },

  // 模拟助手消息
  addAssistantMessage: function (params) {
    const msg = {
      id: Date.now(),
      role: 'assistant',
      avatar: this.data.assistantAvatar,
      time: this.getCurrentTime(),
      showTime: true,
      ...params
    };
    this.pushMessage(msg);
  },

  // 模拟医生消息
  addDoctorMessage: function (params) {
    const msg = {
      id: Date.now(),
      role: 'doctor',
      avatar: this.data.doctorAvatar,
      time: this.getCurrentTime(),
      showTime: true,
      ...params
    };
    this.pushMessage(msg);
  },

  // 模拟医生回复
  simulateDoctorReply: function (content) {
    setTimeout(() => {
      this.addDoctorMessage({
        type: 'text',
        content: content || '正在分析您的情况，请稍等...'
      });
    }, 2000);
  },

  // 消息入栈并滚动
  pushMessage: function (msg) {
    const messages = [...this.data.messages, msg];
    this.setData({
      messages,
      lastMessageId: 'msg-' + msg.id
    });
  },

  // 获取当前时间
  getCurrentTime: function () {
    const now = new Date();
    return `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
  },

  // 判断是否显示时间 (优化逻辑：距离上一条超过3分钟显示)
  shouldShowTime: function () {
    const len = this.data.messages.length;
    if (len === 0) return true;
    
    // 如果是第一条系统引导卡片，显示时间
    const lastMsg = this.data.messages[len - 1];
    if (lastMsg.type === 'guide') return true;

    // 每一组新角色的第一条消息可以显示时间
    return Math.random() > 0.6; 
  },

  // 图片预览
  previewImage: function (e) {
    const url = e.currentTarget.dataset.url;
    wx.previewImage({
      urls: [url],
      current: url
    });
  }
});