/**
 * 公共请求封装工具
 * 统一管理API请求，处理返回格式、错误提示等
 */

const BASE_URL = 'https://apis.mingyihui.net';

// 请求超时时间（毫秒）
const TIMEOUT = 30000;

/**
 * 封装的请求方法
 * @param {Object} options 请求配置
 * @param {string} options.url - 接口路径（不含域名）
 * @param {string} options.method - 请求方法，默认 GET
 * @param {Object} options.data - 请求参数
 * @param {Object} options.header - 自定义请求头
 * @param {boolean} options.showLoading - 是否显示加载提示，默认 true
 * @param {string} options.loadingText - 加载提示文字，默认"加载中..."
 * @param {boolean} options.showError - 是否显示错误提示，默认 true
 * @returns {Promise} 返回 Promise 对象
 */
function request(options) {
  const {
    url,
    method = 'GET',
    data = {},
    header = {},
    showLoading = true,
    loadingText = '加载中...',
    showError = true
  } = options;

  return new Promise((resolve, reject) => {
    // 显示加载提示
    if (showLoading) {
      wx.showLoading({
        title: loadingText,
        mask: true
      });
    }

    // 获取用户 token（如有）
    const token = wx.getStorageSync('token') || '';

    wx.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      timeout: TIMEOUT,
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        ...header
      },
      success: (res) => {
        if (showLoading) {
          wx.hideLoading();
        }

        // 检查 HTTP 状态码
        if (res.statusCode === 200) {
          const result = res.data;
          
          // 统一返回格式：{ errcode: 0, msg: "成功", data: {} }
          if (result.errcode === 0) {
            // 请求成功
            resolve(result);
          } else {
            // 业务逻辑错误
            if (showError) {
              wx.showToast({
                title: result.msg || '请求失败',
                icon: 'none',
                duration: 2000
              });
            }
            reject(result);
          }
        } else if (res.statusCode === 401) {
          // 未授权，跳转登录
          wx.showToast({
            title: '请先登录',
            icon: 'none'
          });
          wx.navigateTo({
            url: '/pages/login/login'
          });
          reject({ errcode: 401, msg: '未授权', data: null });
        } else {
          // 其他 HTTP 错误
          if (showError) {
            wx.showToast({
              title: `服务器错误(${res.statusCode})`,
              icon: 'none'
            });
          }
          reject({ errcode: res.statusCode, msg: '服务器错误', data: null });
        }
      },
      fail: (err) => {
        if (showLoading) {
          wx.hideLoading();
        }
        
        if (showError) {
          wx.showToast({
            title: '网络连接失败',
            icon: 'none'
          });
        }
        reject({ errcode: -1, msg: '网络连接失败', data: null });
      }
    });
  });
}

/**
 * GET 请求快捷方法
 * @param {string} url - 接口路径
 * @param {Object} data - 请求参数
 * @param {Object} options - 其他配置项
 */
function get(url, data = {}, options = {}) {
  return request({
    url,
    method: 'GET',
    data,
    ...options
  });
}

/**
 * POST 请求快捷方法
 * @param {string} url - 接口路径
 * @param {Object} data - 请求参数
 * @param {Object} options - 其他配置项
 */
function post(url, data = {}, options = {}) {
  return request({
    url,
    method: 'POST',
    data,
    ...options
  });
}

/**
 * PUT 请求快捷方法
 * @param {string} url - 接口路径
 * @param {Object} data - 请求参数
 * @param {Object} options - 其他配置项
 */
function put(url, data = {}, options = {}) {
  return request({
    url,
    method: 'PUT',
    data,
    ...options
  });
}

/**
 * DELETE 请求快捷方法
 * @param {string} url - 接口路径
 * @param {Object} data - 请求参数
 * @param {Object} options - 其他配置项
 */
function del(url, data = {}, options = {}) {
  return request({
    url,
    method: 'DELETE',
    data,
    ...options
  });
}

module.exports = {
  BASE_URL,
  request,
  get,
  post,
  put,
  del
};
