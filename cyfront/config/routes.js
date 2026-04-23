// 在路由中加上access属性，值为对应的权限值
// 这样即可实现不同角色看到的操作列表不一样
export default [
  {
    path: '/login1',
    layout: false,
    component: './login1',
  },
  // {
  //   name: '数据展示',
  //   icon: 'home',
  //   path: '/data/data',
  //   component: './data/data',
  //   access: 'canUser',
  // },
  {
  path:'/sumprosearch',
  name:'数据展示',
  icon:'home',
  component:'./sumprosearch',
  // access: 'canUser',
  },
  //   {
  // path:'/sumprosearch',
  // name:'数据展示',
  // icon:'UnorderedListOutlined',
  // component:'./sumprosearch',
  // access: 'canUser',
  // },
  {
  path:'/Prosearch',
  name:'调查进度管理',
  icon:'UnorderedListOutlined',
  component:'./Prosearch',
  access: 'canUser',
  },
  {
  path:'/Prosearchadmin',
  name:'调查进度管理',
  icon:'UnorderedListOutlined',
  component:'./Prosearchadmin',
  access: 'canAdmin',
  },
  {
    path: '/map',
    name: '基础地图浏览',
    icon: 'EnvironmentOutlined',
    component: './Map'
  },
  // {
  //   name: '数据下载传输',
  //   path: '/adminstepstea/tparel',
  //   icon: 'appstore',
  //   component: './adminstepstea/tparel',
  //   access: 'canUser',
  // },
  //   {
  //   name: '问题反馈',
  //   path: '/Forum',
  //   icon: 'appstore',
  //   component: './Forum/Forum',
  //   // access: 'canUser',
  // },
  {
  name: '问题反馈',
  path: 'Forumadmin/index',
  icon: 'appstore',
  component: './Forumadmin/index',
  access: 'canAdmin',
  },
  {
  name: '问题反馈',
  path: 'Forum/index2',
  icon: 'appstore',
  component: './Forum/index2',
  access: 'canUser',
  },
  {
    path: '/modify',
    name: '用户管理',
    icon: 'user',
    // access: 'canFM',
    routes: [
      {
        path: '/modify/base/base',
        name: '基本信息',
        component: './modify/base/base',
      },
    ],
  },

  {
    path: '/results',
    name: '执行结果',
    icon: 'solution',
    hideInMenu: true,
    routes: [
      {
        path: '/',
        redirect: '/results/Success',
      },
      {
        name: '提交成功',
        path: '/results/Success',
        component: './results/Success',
      },
      {
        name: '提交失败',
        path: '/results/Fail',
        component: './results/Fail',
      },
    ],
  },
  {
    path: '/exception',
    name: '异常',
    icon: 'warning',
    hideInMenu: true,
    routes: [
      {
        name: '403',
        path: '/exception/403',
        component: './exception/403',
      },
      {
        name: '404',
        path: '/exception/404',
        component: './exception/404',
      },
      {
        name: '500',
        path: '/exception/500',
        component: './exception/500',
      },
    ],
  },

];
