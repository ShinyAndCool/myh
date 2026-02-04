/**
 * API 接口模块
 * 统一管理所有业务接口
 */

const { get, post } = require('./request.js');

/**
 * ================================
 * 首页相关接口
 * ================================
 */

// 获取首页核心菜单
function getMainMenu() {
  return get('/index/menu');
}

// 获取首页轮播图
function getBanners() {
  return get('/index/banners');
}

// 获取首页公告
function getNotices() {
  return get('/index/notices');
}

// 获取快捷挂号科室列表
function getDepartments() {
  return get('/index/departments');
}

// 获取推荐医院列表
function getRecommendHospitals(params = {}) {
  return get('/index/hospitals', params);
}

/**
 * ================================
 * 医院相关接口
 * ================================
 */

// 获取医院列表
function getHospitalList(params = {}) {
  return get('/hospital/list', params);
}

// 获取医院详情
function getHospitalDetail(id) {
  return get(`/hospital/detail/${id}`);
}

// 获取医院科室列表
function getHospitalDepts(hospitalId) {
  return get(`/hospital/${hospitalId}/depts`);
}

/**
 * ================================
 * 医生相关接口
 * ================================
 */

// 获取医生列表
function getDoctorList(params = {}) {
  return get('/doctor/list', params);
}

// 获取医生详情
function getDoctorDetail(id) {
  return get(`/doctor/detail/${id}`);
}

// 获取医生号源
function getDoctorSchedule(doctorId, hospitalId) {
  return get(`/doctor/${doctorId}/schedule`, { hospitalId });
}

/**
 * ================================
 * 搜索相关接口
 * ================================
 */

// 综合搜索（医院、医生、科室）
function search(keyword, type = 'all') {
  return get('/search', { keyword, type });
}

// 获取热门搜索词
function getHotSearches() {
  return get('/search/hot');
}

/**
 * ================================
 * 预约挂号相关接口
 * ================================
 */

// 创建预约
function createAppointment(data) {
  return post('/appointment/create', data);
}

// 获取预约记录列表
function getAppointmentRecords(params = {}) {
  return get('/appointment/records', params);
}

// 取消预约
function cancelAppointment(id) {
  return post(`/appointment/cancel/${id}`);
}

/**
 * ================================
 * 就诊人相关接口
 * ================================
 */

// 获取就诊人列表
function getPatientList() {
  return get('/patient/list');
}

// 添加就诊人
function addPatient(data) {
  return post('/patient/add', data);
}

// 更新就诊人信息
function updatePatient(id, data) {
  return post(`/patient/update/${id}`, data);
}

// 删除就诊人
function deletePatient(id) {
  return post(`/patient/delete/${id}`);
}

/**
 * ================================
 * 用户相关接口
 * ================================
 */

// 微信登录
function wxLogin(code) {
  return post('/user/wxLogin', { code });
}

// 获取用户信息
function getUserInfo() {
  return get('/user/info');
}

// 更新用户信息
function updateUserInfo(data) {
  return post('/user/update', data);
}

/**
 * ================================
 * 地区相关接口
 * ================================
 */

// 获取城市列表
function getCityList() {
  return get('/region/cities');
}

// 获取热门城市
function getPopularCities() {
  return get('/region/popular');
}

module.exports = {
  // 首页
  getMainMenu,
  getBanners,
  getNotices,
  getDepartments,
  getRecommendHospitals,
  
  // 医院
  getHospitalList,
  getHospitalDetail,
  getHospitalDepts,
  
  // 医生
  getDoctorList,
  getDoctorDetail,
  getDoctorSchedule,
  
  // 搜索
  search,
  getHotSearches,
  
  // 预约
  createAppointment,
  getAppointmentRecords,
  cancelAppointment,
  
  // 就诊人
  getPatientList,
  addPatient,
  updatePatient,
  deletePatient,
  
  // 用户
  wxLogin,
  getUserInfo,
  updateUserInfo,
  
  // 地区
  getCityList,
  getPopularCities
};
