/**
 * @see https://umijs.org/zh-CN/plugins/plugin-access
 * */
// 定义权限变量
export default function access(initialState) {
  const { currentUser } = initialState || {};
  // console.log("vxvxvxvxvxvxvxvxvxvxv");
  // console.log(currentUser);
  // console.log("xvxvxvxvxvxvxvxvxvxvxvxv");
  return {
    // canChef:currentUser && currentUser.access === 'chef'||currentUser && currentUser.access === 'user',
    canUser:currentUser && currentUser.access === "1",//1代表用户权限
    // canFOM:currentUser && currentUser.access === 'front_office_manager'||currentUser && currentUser.access === 'user',
    canAdmin: currentUser && currentUser.access === "0",//代表管理员权限
  };
}
