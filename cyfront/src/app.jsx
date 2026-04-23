import {PageLoading} from '@ant-design/pro-layout';
import {history} from 'umi';
import {notification} from 'antd';
import RightContent from '@/components/RightContent';
import Footer from '@/components/Footer';
import {currentUser as queryCurrentUser} from "@/services/login";

const isDev = process.env.NODE_ENV === 'development';
const loginPath = '/login1';

/** 获取用户信息比较慢的时候会展示一个 loading */

/*export const initialStateConfig = {
  // loading: <PageLoading />,
};*/
/**
 * @see  https://umijs.org/zh-CN/plugins/plugin-initial-state
 * */


export async function getInitialState() {

  const fetchUserInfo = async () => {

    try {
      const msg = await queryCurrentUser();
      return msg.data;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log("in app.jsx error")
      history.push(loginPath);
    }

    return undefined;
  };

  // 如果不是登录页面，执行
  if (history.location.pathname !== loginPath) {
    const currentUser = await fetchUserInfo();
    return {
      fetchUserInfo,
      currentUser,
      settings: {},
    };
  }

  return {
    fetchUserInfo,
    settings: {},
  };
} // ProLayout 支持的api https://procomponents.ant.design/components/layout

export const request = {
  errorHandler: (error) => {
    const {response} = error;

    if (!response) {
      notification.error({
        description: '您的网络发生异常，无法连接服务器',
        message: '网络异常',
      });
    }

    throw error;
  },
}; // ProLayout 支持的api https://procomponents.ant.design/components/layout


export const layout = ({initialState}) => {

  return {

    rightContentRender: () => <RightContent/>,
    disableContentMargin: false,
    waterMarkProps: {
      // content: initialState?.currentUser?.name,
    },
    footerRender: () => <Footer/>,
    onPageChange: () => {
      const {location} = history; // 如果没有登录，重定向到 login1

      if (!initialState?.currentUser && location.pathname !== loginPath) {
        history.push(loginPath);
      }
      // console.log("location.pathname这个是不是有值呢")
      // console.log(location)
      // console.log(location.pathname)
      // console.log(loginPath)
      // console.log("location.pathname这个是不是有值呢")
      //  if (!initialState?.currentUser ) {
      //   history.push(loginPath);
      // }
    },
    links: isDev
      ? []
      : [],
    menuHeaderRender: undefined,
    // 自定义 403 页面
    // unAccessible: <div>unAccessible</div>,
    /*...initialState?.settings,*/
  };
};
