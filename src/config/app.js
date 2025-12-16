
const SWITCH_DEVELOPMENT = false;

/** S 是否H5端 **/
// #ifdef H5
const IS_H5 = true;
// #endif

// #ifndef H5
const IS_H5 = false;
// #endif
/** E 是否H5端 **/

/** S API BaseURL **/
const baseURLMap = {
  development: "",
  // 生产环境
  production: IS_H5 ? location.origin : "",
};

export const baseURL = SWITCH_DEVELOPMENT
  ? baseURLMap["development"]
  : baseURLMap[process.env.NODE_ENV];

export const version = "2.3.0"; // 版本号
export const basePath = "/mobile";
export const client = 1;
