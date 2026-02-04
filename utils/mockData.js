const popularCities = ['北京市', '上海市', '广州市', '深圳市', '杭州市', '成都市', '武汉市'];
const allCities = [
  { letter: 'A', list: ['安庆', '安阳'] },
  { letter: 'B', list: ['北京市', '保定', '本溪'] },
  { letter: 'C', list: ['成都市', '长沙', '重庆'] },
  { letter: 'G', list: ['广州市', '桂林'] },
  { letter: 'H', list: ['杭州市', '哈尔滨', '合肥'] },
  { letter: 'S', list: ['上海市', '深圳市', '苏州'] }
];

const departments = [
  { id: 1, name: '内科', icon: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png', color: '#e6f2ff' },
  { id: 2, name: '外科', icon: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png', color: '#fff0f0' },
  { id: 3, name: '妇产科', icon: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png', color: '#fff0f7' },
  { id: 4, name: '儿科', icon: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png', color: '#f0fff0' },
  { id: 5, name: '眼科', icon: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png', color: '#f0faff' },
  { id: 6, name: '口腔科', icon: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png', color: '#fff9f0' },
  { id: 7, name: '耳鼻喉科', icon: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png', color: '#f5f0ff' },
  { id: 8, name: '皮肤科', icon: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png', color: '#f0fff9' }
];

const hospitals = [
  {
    id: 1,
    name: '北京协和医院',
    image: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
    intro: '北京协和医院是集医疗、教学、科研于一体的现代化综合三级甲等医院。',
    address: '北京市东城区帅府园1号',
    region: '北京市',
    level: '三级甲等',
    type: '综合医院',
    deptIds: [1, 2, 3, 4]
  },
  {
    id: 2,
    name: '瑞金医院',
    image: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
    intro: '瑞金医院是一所三级甲等综合性教学医院。',
    address: '上海市黄浦区瑞金二路197号',
    region: '上海市',
    level: '三级甲等',
    type: '综合医院',
    deptIds: [1, 2, 5, 6]
  },
  {
    id: 3,
    name: '中山大学附属第一医院',
    image: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
    intro: '中山一院是国内规模最大、综合实力最强的医院之一。',
    address: '广州市越秀区中山二路58号',
    region: '广州市',
    level: '三级甲等',
    type: '综合医院',
    deptIds: [1, 3, 4, 7]
  }
];

const doctors = [
  {
    id: 1,
    name: '张医生',
    title: '主任医师',
    deptId: 1,
    deptName: '内科',
    hospitalId: 1,
    avatar: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
    goodAt: '擅长心脑血管疾病的诊断与治疗。',
    intro: '拥有20年临床经验，曾发表多篇学术论文。',
    hospitals: [
      { id: 1, name: '北京协和医院', hasSource: true },
      { id: 2, name: '朝阳医院', hasSource: true },
      { id: 3, name: '中山大学附属第一医院', hasSource: false }
    ],
    // 号源按医院分组
    sources: {
      1: [
        { date: '2026-02-01', morning: true, afternoon: true, night: false },
        { date: '2026-02-02', morning: false, afternoon: true, night: false },
        { date: '2026-02-03', morning: true, afternoon: false, night: true },
        { date: '2026-02-04', morning: true, afternoon: true, night: false },
        { date: '2026-02-05', morning: true, afternoon: false, night: false },
        { date: '2026-02-06', morning: false, afternoon: true, night: false },
        { date: '2026-02-07', morning: true, afternoon: true, night: true }
      ],
      2: [
        { date: '2026-02-01', morning: false, afternoon: true, night: false },
        { date: '2026-02-02', morning: true, afternoon: false, night: false },
        { date: '2026-02-08', morning: false, afternoon: false, night: false } // 新增全天无号日期
      ]
    }
  },
  {
    id: 2,
    name: '李医生',
    title: '副主任医师',
    deptId: 1,
    deptName: '内科',
    hospitalId: 1,
    avatar: 'https://img.js.design/assets/img/65a8e0f6f0c8a6f8f5f3e5f1.png',
    goodAt: '擅长消化系统疾病的诊治。',
    intro: '从医15年，对胃炎、肠炎有深入研究。',
    hospitals: [
      { id: 1, name: '北京协和医院', hasSource: true },
      { id: 2, name: '瑞金医院', hasSource: false }
    ],
    sources: {
      1: [
        { date: '2026-02-01', morning: true, afternoon: true, night: false }
      ]
    }
  }
];

module.exports = {
  popularCities,
  allCities,
  departments,
  hospitals,
  doctors
};
