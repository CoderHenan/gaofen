// import request from 'umi-request';
//
// export async function fetchSurveyStatistics() {
//   return request('/api/sum_prosearch_data/');
// }
//
// export async function fetchtypeStatistics() {
//   return request('/api/sum_typeprosearch_data/');
// }
import request from 'umi-request';

export async function fetchSurveyStatistics() {
  return request('/api/surveyStatistics/'); // 调整API端点
}

export async function fetchBasicSituationStatistics() {
  return request('/api/basicSituationStatistics/'); // 新的API端点
}
