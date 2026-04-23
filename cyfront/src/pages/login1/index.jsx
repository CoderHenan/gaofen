
import {
  LockOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {Alert, message, Tabs} from 'antd';
import React, {useState} from 'react';
import ProForm, {ProFormCheckbox, ProFormText} from '@ant-design/pro-form';
import {useIntl, Link, history, FormattedMessage, SelectLang, useModel} from 'umi';
import Footer from '@/components/Footer';
import {login} from '@/services/login';
import styles from './index.less';

const {ANT_DESIGN_PRO_ONLY_DO_NOT_USE_IN_YOUR_PRODUCTION} = process.env;
/**
 * 当前用户的权限，如果为空代表没登录
 * current user access， if is '', user need login1
 * 如果是 pro 的预览，默认是有权限的
 */
let access = ANT_DESIGN_PRO_ONLY_DO_NOT_USE_IN_YOUR_PRODUCTION === 'site' ? 'admin' : '';

const getAccess = () => {
  return access;
}; // 代码中会兼容本地 service mock 以及部署站点的静态数据


const LoginMessage = ({content}) => (
  <Alert
    style={{
      marginBottom: 24,
    }}
    message={content}
    type="error"
    showIcon
  />
);

const Login = () => {
  const [submitting, setSubmitting] = useState(false);
  const [userLoginState, setUserLoginState] = useState({});
  const [type, setType] = useState('account');
  const [data5, setData5] = useState()
  const {initialState, setInitialState} = useModel('@@initialState');
  const intl = useIntl();
  // console.log("initialState44444444444444")
  // console.log(initialState)
  // console.log("initialState44444444444444")


  const fetchUserInfo = async () => {
    const userInfo = await initialState?.fetchUserInfo?.();
    // console.log("userInfo55555555555555555555555555")
    // console.log(userInfo)
    // console.log("userInfo55555555555555555555555555")
    if (userInfo) {
      await setInitialState((s) => ({...s, currentUser: userInfo}));
      // console.log("揍我了")
    }
  };

  const handleSubmit = async (values) => {
    setSubmitting(true);
    // console.log("6666999955552222")
    // console.log(values)
    // console.log("6666999955552222")


    try {
      // 登录
      const msg = await login({...values, type});
      // console.log("11111111111111111")
      // console.log(msg)
      // console.log(msg.data.currentAuthority)


      if (msg.data.status === 'ok') {
        // console.log("被调用多少次啊")
        setData5(values);
        access = 'admin';
        const defaultLoginSuccessMessage = intl.formatMessage({
          id: 'pages.login.success',
          defaultMessage: '登录成功！',
        });
        message.success(defaultLoginSuccessMessage);
        await fetchUserInfo();

        /** 此方法会跳转到 redirect 参数所在的位置 */
        if (!history) return;
        const {query} = history.location;
        const {redirect} = query;
        // eslint-disable-next-line no-console
        // console.log("redirect:", redirect)
        // 根据不同角色重定义路径
        let redirectPath = ''
        switch (msg.data.currentAuthority) {
          case "admin":
            redirectPath = '/data/data'
            break
          case "user":
            redirectPath = '/data/data'
            break
          // chef/admin都是从food页开始
          default:
            redirectPath = '/data/data'
            break
        }
        history.push(redirect || redirectPath);
        return;
      }
      if (msg.data.status === 'error') {
        message.error("登录失败，请重试！");
      }
      // 如果失败去设置用户错误信息
      setUserLoginState(msg);
    } catch (error) {
      const defaultLoginFailureMessage = intl.formatMessage({
        id: 'pages.login.failure',
        defaultMessage: '登录失败，请重试！',
      });
      message.error(defaultLoginFailureMessage);
    }

    setSubmitting(false);
  };

  const {status, type: loginType} = userLoginState;
  return (
    <div className={styles.container}>
      <div className={styles.lang} data-lang>
        {SelectLang && <SelectLang/>}
      </div>
      <div className={styles.content}>
        <div className={styles.top}>
          <div className={styles.header}>
            <Link to="/">
              <span className={styles.title}>黄河文化资源调查系统</span>
            </Link>
          </div>

        </div>

        <div className={styles.main}>
          <ProForm
            initialValues={{
              autoLogin: true,
            }}
            submitter={{
              searchConfig: {
                submitText: intl.formatMessage({
                  id: 'pages.login.submit',
                  defaultMessage: '登录',
                }),
              },
              render: (_, dom) => dom.pop(),
              submitButtonProps: {
                loading: submitting,
                size: 'large',
                style: {
                  width: '100%',
                },
              },
            }}
            onFinish={async (values) => {
              await handleSubmit(values);

            }}
          >
            <Tabs activeKey={type} onChange={setType}>
              <Tabs.TabPane
                key="account"
                tab={intl.formatMessage({
                  id: 'pages.login.accountLogin.tab',
                  defaultMessage: '账户密码登录',
                })}
              />

            </Tabs>

            {status === 'error' && loginType === 'account' && (
              <LoginMessage
                content={intl.formatMessage({
                  id: 'pages.login.accountLogin.errorMessage',
                  defaultMessage: '账户或密码错误',
                })}
              />
            )}
            {type === 'account' && (
              <>
                <ProFormText
                  name="username"
                  fieldProps={{
                    size: 'large',
                    prefix: <UserOutlined className={styles.prefixIcon}/>,
                  }}
                  placeholder={intl.formatMessage({
                    id: 'pages.login.username.placeholder',
                    defaultMessage: '请输入用户名',
                  })}
                  rules={[
                    {
                      required: true,
                      message: (
                        <FormattedMessage
                          id="pages.login.username.required"
                          defaultMessage="请输入用户名!"
                        />
                      ),
                    },
                  ]}
                />
                <ProFormText.Password
                  name="password"
                  fieldProps={{
                    size: 'large',
                    prefix: <LockOutlined className={styles.prefixIcon}/>,
                  }}
                  placeholder={intl.formatMessage({
                    id: 'pages.login1.password.js.placeholder',
                    defaultMessage: '请输入密码',
                  })}
                  rules={[
                    {
                      required: true,
                      message: (
                        <FormattedMessage
                          id="pages.login.password.required"
                          defaultMessage="请输入密码！"
                        />
                      ),
                    },
                  ]}
                />
              </>
            )}
            <div
              style={{
                marginBottom: 24,
              }}
            >
              {/*<Link className={styles.register} to="register" >*/}
              {/*     注册账户*/}
              {/*   </Link>*/}
              {/* <a*/}
              {/*   style={{*/}
              {/*     float: 'right',*/}
              {/*   }}*/}
              {/* >*/}
              {/*   <FormattedMessage id="pages.login1.forgotPassword" defaultMessage="忘记密码" />*/}
              {/* </a>*/}
            </div>
          </ProForm>

        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Login;
