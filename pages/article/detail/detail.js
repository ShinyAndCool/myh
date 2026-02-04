// pages/article/detail/detail.js
Page({
  data: {
    article: {}
  },

  onLoad: function (options) {
    const id = options.id;
    this.getArticleDetail(id);
  },

  getArticleDetail: function (id) {
    // 模拟文章数据
    const articles = {
      '1': {
        id: 1,
        title: '秋冬季节如何科学预防流感？',
        author: '张文宏',
        authorTitle: '复旦大学附属华山医院感染科主任',
        avatar: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
        coverImage: 'https://img.js.design/assets/img/663d9a0e6981881512f716d7.png',
        date: '2023-10-24',
        views: 12580,
        content: `<p style="margin-bottom: 24rpx;">流感是一种由流感病毒引起的急性呼吸道传染病，主要通过飞沫传播。秋冬季节气温下降，人体免疫力相对较低，是流感的高发期。</p>
<p style="margin-bottom: 24rpx; font-weight: bold; font-size: 34rpx;">一、接种疫苗</p>
<p style="margin-bottom: 24rpx;">接种流感疫苗是预防流感最有效的手段。建议每年在流感季节来临前（通常是9-11月）接种疫苗，特别是老年人、儿童、孕妇和慢性病患者等高危人群。</p>
<p style="margin-bottom: 24rpx; font-weight: bold; font-size: 34rpx;">二、保持良好卫生习惯</p>
<p style="margin-bottom: 24rpx;">勤洗手是预防呼吸道传染病的重要措施。外出回家后、饭前便后都要用肥皂或洗手液认真洗手。保持室内空气流通，每天开窗通风2-3次，每次15-30分钟。</p>
<p style="margin-bottom: 24rpx; font-weight: bold; font-size: 34rpx;">三、增强免疫力</p>
<p style="margin-bottom: 24rpx;">均衡饮食，多吃富含维生素C的水果蔬菜；适量运动，每周至少进行150分钟中等强度的有氧运动；保证充足睡眠，成年人每天睡眠7-8小时。</p>
<p style="margin-bottom: 24rpx; font-weight: bold; font-size: 34rpx;">四、避免接触传染源</p>
<p>在流感高发期，尽量避免前往人群密集的公共场所。如必须外出，建议佩戴口罩。如果出现发热、咳嗽等症状，应及时就医并居家隔离。</p>`
      },
      '2': {
        id: 2,
        title: '高血压患者的饮食红黑榜',
        author: '李医生',
        authorTitle: '北京协和医院心内科副主任医师',
        avatar: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
        coverImage: 'https://img.js.design/assets/img/663d9a0e6981881512f716d7.png',
        date: '2023-10-20',
        views: 8902,
        content: `<p style="margin-bottom: 24rpx;">高血压是最常见的慢性病之一，合理的饮食对控制血压至关重要。今天我们来聊聊高血压患者的饮食"红黑榜"。</p>
<p style="margin-bottom: 24rpx; font-weight: bold; font-size: 34rpx;">推荐食物（绿灯）</p>
<p style="margin-bottom: 24rpx;">1. 新鲜蔬菜水果：富含钾元素，有助于降低血压<br/>2. 全谷物：燕麦、糙米等富含膳食纤维<br/>3. 低脂奶制品：补充钙质<br/>4. 深海鱼类：富含omega-3脂肪酸</p>
<p style="margin-bottom: 24rpx; font-weight: bold; font-size: 34rpx;">限制食物（红灯）</p>
<p style="margin-bottom: 24rpx;">1. 高盐食品：腌制品、咸菜、加工肉类<br/>2. 高脂肪食品：油炸食品、肥肉<br/>3. 酒精：过量饮酒会升高血压<br/>4. 咖啡因：过量摄入可能短期升高血压</p>
<p style="margin-bottom: 24rpx; font-weight: bold; font-size: 34rpx;">饮食建议</p>
<p>每日盐摄入量控制在6克以下，多采用蒸、煮、炖等低油烹饪方式，规律进餐，避免暴饮暴食。</p>`
      }
    };
    
    const article = articles[id] || articles['1'];
    this.setData({ article });
  }
});