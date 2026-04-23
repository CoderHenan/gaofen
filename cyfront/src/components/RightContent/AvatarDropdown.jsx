import React, {useCallback} from 'react';
import {LogoutOutlined, SettingOutlined, UserOutlined} from '@ant-design/icons';
import {Avatar, Menu, Spin} from 'antd';
import {history, useModel} from 'umi';
import {stringify} from 'querystring';
import HeaderDropdown from '../HeaderDropdown';
import styles from './index.less';
import {outLogin1} from '@/services/ant-design-pro/api';

/**
 * 退出登录，并且将当前的 url 保存
 */
const loginOut = async () => {
  await outLogin1();
  const {query = {}, pathname} = history.location;
  const {redirect} = query; // Note: There may be security issues, please note

  // if (window.location.pathname !== '/user/login1' && !redirect) {
  //   history.replace({
  //     pathname: '/user/login1',
  //     search: stringify({
  //       redirect: pathname,
  //     }),
  //   });
  // }
    if (window.location.pathname !== '/login1' && !redirect) {
    history.replace({
      pathname: '/login1',
      search: stringify({
        redirect: pathname,
      }),
    });
  }
};
const AvatarDropdown = ({menu}) => {
  const {initialState, setInitialState} = useModel('@@initialState');
  const onMenuClick = useCallback(
    (event) => {
      const {key} = event;
      // (key === 'logout')

      if (key === 'logout') {
        // console.log("3434343434343434343434343434")
        setInitialState((s) => ({...s, currentUser: undefined}));
        // console.log("3434343434343434343434343434")
        loginOut();
        return;
      }

      history.push(`/account/${key}`);

    },
    [setInitialState],
  );
  const loading = (
    <span className={`${styles.action} ${styles.account}`}>
      <Spin
        size="small"
        style={{
          marginLeft: 8,
          marginRight: 8,
        }}
      />
    </span>
  );

  if (!initialState) {
    return loading;
  }
  const {currentUser} = initialState;

  if (!currentUser || !currentUser.username) {
    return loading;
  }
// const {username} = initialState;
//
//   if (!username ) {
//     return loading;
//   }

  //const host = " http://47.93.103.54:8002/media/"
   const host = "http://127.0.0.1:9081/media/"
  const avatar = host+currentUser.avatar
  const menuHeaderDropdown = (
    <Menu className={styles.menu} selectedKeys={[]} onClick={onMenuClick}>
      {menu && (
        <Menu.Item key="center">
          <UserOutlined/>
          个人中心
        </Menu.Item>
      )}
      {menu && (
        <Menu.Item key="settings">
          <SettingOutlined/>
          个人设置
        </Menu.Item>
      )}
      {menu && <Menu.Divider/>}

      <Menu.Item key="logout">
        <LogoutOutlined/>
        退出登录
      </Menu.Item>
    </Menu>
  );
  return (
    <HeaderDropdown overlay={menuHeaderDropdown}>
      <span className={`${styles.action} ${styles.account}`}>
        <Avatar size="small" className={styles.avatar} src={avatar} alt="avatar" />

        <span className={`${styles.name} anticon`}>{currentUser.realName}</span>
        {/*<span>管理员</span>*/}
      </span>
    </HeaderDropdown>
  );
};

export default AvatarDropdown;
