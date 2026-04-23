// @ts-ignore

/* eslint-disable */
import { request } from 'umi';
/** 发送验证码 POST /api/login1/captcha */

export async function getFakeCaptcha(params, options) {
  return request('/api/login1/captcha', {
    method: 'GET',
    params: { ...params },
    ...(options || {}),
  });
}
