import React, {PureComponent, useState} from "react";
import {
  Button,
  Table,
  Upload,
  Modal,
  Form,
  Input,
  Checkbox,
  Select,
  Cascader,
  DatePicker,
  InputNumber,
  Card,
  Radio,
  Row, Col, message
} from "antd";
import styles from "./base.less";
import {connect} from "dva";
import {PageContainer} from "@ant-design/pro-layout";
import {outLogin1} from '@/services/ant-design-pro/api';
import {PlusOutlined} from "@ant-design/icons";
import {f} from "@/.umi/.cache/.mfsu/mf-dep_vendors-node_modules_core-js_index_js.b33679d7.async";
import {stringify} from 'querystring';
import {history} from 'umi';
const tailLayout = {
  wrapperCol: {
    offset: 3,
    span: 16,
  },
};
var enpriselegperson;


/**
 * 退出登录，并且将当前的 url 保存
 */
const loginOut = async () => {
    await outLogin1();
    const {query = {}, pathname} = history.location;
    const {redirect} = query; // Note: There may be security issues, please note

    if (window.location.pathname !== '/login1' && !redirect) {
      history.replace({
        pathname: '/login1',
        search: stringify({
          redirect: pathname,
        }),
      });
    }
  };
const FormSizeDemo = ({visible, onCreate, onCancel, row}) => {
  const [form] = Form.useForm();
  form.setFieldsValue(row)
  const [componentSize, setComponentSize] = useState('default');
  const onFormLayoutChange = ({size}) => {
    setComponentSize(size);
  };
  const onChange = (checkedValues) => {
    console.log('checked = ', checkedValues);
  };

  const onUpdate = () => {
    form
      .validateFields()//验证表单
      .then((values) => {
        onCreate(values);
        form.resetFields();//重置表单
      })
  };

  return (
    <>
      <Modal
        visible={visible}
        title="修改信息"
        okText="完成"
        cancelText="取消"
        onCancel={onCancel}
        onOk={onUpdate}>
        <Form
          labelCol={{
            span: 6,
          }}
          wrapperCol={{
            span: 10,
          }}
          layout="horizontal"
          initialValues={{
            size: componentSize,
          }}
          onValuesChange={onFormLayoutChange}
          size={componentSize}
          form={form}
        >
          <Form.Item
            label="序号"
            name="id"
            rules={[{required: true, message: '请输入ID！'}]}
          >
            <Input disabled={'disabled'}/>
          </Form.Item>

          <Form.Item
            label="用户名"
            name="username"
            rules={[
              {
                required: true,
                message: '请输入用户名！',
              }
            ]}
          >
            <Input disabled={'disabled'}/>
          </Form.Item>
          {/*<Form.Item*/}
          {/*  label="密码"*/}
          {/*  name="password"*/}
          {/*  type="password"*/}
          {/*  rules={[*/}
          {/*    {*/}
          {/*      required: true,*/}
          {/*      message: '请输入密码！',*/}
          {/*    }*/}
          {/*  ]}*/}
          {/*>*/}
          {/*  <Input*/}
          {/*    disabled={'disabled'}*/}
          {/*    type="password"*/}
          {/*  />*/}
          {/*</Form.Item>*/}
          <Form.Item
            label="姓名"
            name="realName"
            rules={[
              {
                required: true,
                message: '请输入姓名！',
              },
              {
                pattern: /^[\u4E00-\u9FA5]+$/,
                message: '请输入正确的姓名'
              },
              {
                max: 4,
              },

            ]}
          >
            <Input disabled={'disabled'}/>
          </Form.Item>

          <Form.Item
            label="身份证号"
            name="idnumber"
            rules={[
              {
                required: true,
                message: '身份证号',
              },

              // {
              //   pattern: /(^[1-9]\\d{5}(18|19|([23]\\d))\\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\\d{3}[0-9X]$)/,
              //   // pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,
              //   message: '你的身份证格式不正确'
              // },

              {
                max: 18,
              },
              {
                min: 18,
              }
            ]}
          >
            <Input maxLength='18' disabled={'disabled'}/>
          </Form.Item>

          <Form.Item
            label="联系电话"
            name="phone"
            rules={[
              {
                required: true,
                message: '请输入您的联系电话',
              },

              {
                max: 11,
              },
              {
                min: 11,
              },

              {
                pattern: /^1[3-9][0-9]{9}$/,
                message: '请输入正确的手机号',
              },
            ]}
          >
            <Input maxLength='11'/>
          </Form.Item>
          <Form.Item
            name="mail"
            label="e-mail"
            rules={[
              // {
              //   required: true,
              //   message: '请输入您的邮箱!',
              // },
              {

                type: 'email',
                message: '请输入正确的电子邮箱',

              },
              {
                max: 50,
                message: '邮箱不得超过50字符',
              }

            ]}
          >
            <Input placeholder="请输入您的邮箱"/>
          </Form.Item>
          {/*<Form.Item label="省或直辖市"*/}
          {/*           name="province"*/}
          {/*           rules={[*/}
          {/*             {*/}
          {/*               required: true,*/}
          {/*               message: '请输入省或直辖市'*/}
          {/*             },*/}
          {/*             {*/}
          {/*               pattern: /^[\u4E00-\u9FA5]+$/,*/}
          {/*               message: '名称名只能为中文'*/}
          {/*             }*/}
          {/*           ]}*/}
          {/*>*/}
          {/*  <Input disabled={'disabled'}/>*/}
          {/*</Form.Item>*/}
          {/*<Form.Item label="市"*/}
          {/*           name="city"*/}
          {/*           rules={[*/}
          {/*             {*/}
          {/*               required: true,*/}
          {/*               message: '请输入市'*/}
          {/*             },*/}
          {/*             {*/}
          {/*               pattern: /^[\u4E00-\u9FA5]+$/,*/}
          {/*               message: '名称名只能为中文'*/}
          {/*             }*/}
          {/*           ]}*/}
          {/*>*/}
          {/*  <Input disabled={'disabled'}/>*/}
          {/*</Form.Item>*/}
          {/*<Form.Item label="区或县"*/}
          {/*           name="district"*/}
          {/*           rules={[*/}
          {/*             {*/}
          {/*               required: true,*/}
          {/*               message: '请输入区或县'*/}
          {/*             },*/}
          {/*             {*/}
          {/*               pattern: /^[\u4E00-\u9FA5]+$/,*/}
          {/*               message: '名称名只能为中文'*/}
          {/*             }*/}
          {/*           ]}*/}
          {/*>*/}
          {/*  <Input disabled={'disabled'}/>*/}
          {/*</Form.Item>*/}

          <Form.Item label="详细地址"
                     name="detail_address"
                     rules={[
                       {
                         required: true,
                         message: '请输入详细地址'
                       },
                       {
                         pattern: /^[a-zA-Z0-9_\u4E00-\u9FA5]+$/,
                         message: '请输入正确的详细地址'
                       }
                     ]}
          >
            {/*<Input disabled={'disabled'}/>*/}
            <Input placeholder="请输入您的详细地址"/>
          </Form.Item>
          {/*<Form.Item label='用户权限' name='permission'>*/}
          {/*  <Checkbox.Group*/}
          {/*    style={{*/}
          {/*      width: '100%',*/}
          {/*    }}*/}
          {/*    onChange={onChange}*/}
          {/*    disabled={'disabled'}*/}
          {/*  >*/}
          {/*    /!*<Row>*!/*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="查看个人权证信息">查看个人权证信息</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="搜索个人权证信息">搜索个人权证信息</Checkbox>*/}
          {/*    </Row>*/}

          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="添加茶田">添加茶田</Checkbox>*/}
          {/*      /!*</Row>*!/*/}
          {/*      /!*<Row span={8}>*!/*/}
          {/*      <Checkbox value="搜索茶田">搜索茶田</Checkbox>*/}
          {/*    </Row>*/}

          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="修改茶田信息">修改茶田信息</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="查看系统日志">查看系统日志</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="添加用户">添加用户</Checkbox>*/}
          {/*      <Checkbox value="删除用户">删除用户</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="搜索用户">搜索用户</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="修改用户信息">修改用户信息</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="数据展示">数据展示</Checkbox>*/}
          {/*      <Checkbox value="审核权证">审核权证</Checkbox>*/}
          {/*    </Row>*/}
          {/*  </Checkbox.Group>*/}
          {/*</Form.Item>*/}

          {/*<Form.Item label="用户组" name="usergroup">*/}
          {/*  <Checkbox.Group*/}
          {/*    style={{*/}
          {/*      width: '100%',*/}
          {/*    }}*/}
          {/*    onChange={onChange}*/}
          {/*    disabled={'disabled'}*/}
          {/*  >*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="茶田权属人组">茶田权属人组</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="家庭种植户组">家庭种植户组</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="承包种植户组">承包种植户组</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="种植合作社组">种植合作社组</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="种植企业组">种植企业组</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="收储经纪人组">收储经纪人组</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="全产业企业组">全产业企业组</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="经营商户组">经营商户组</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="村委管理员组">村委管理员组</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="乡镇管理员">乡镇管理员</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="交易中心（如有）管理员组'">交易中心（如有）管理员组</Checkbox>*/}
          {/*    </Row>*/}
          {/*    <Row span={8}>*/}
          {/*      <Checkbox value="金融机构组">金融机构组</Checkbox>*/}
          {/*    </Row>*/}
          {/*  </Checkbox.Group>*/}
          {/*</Form.Item>*/}
          {/*<Form.Item label="是否企业法人" name="is_enpriselegperson"*/}
          {/*           rules={[{required: true},*/}
          {/*             // () => ({*/}
          {/*             //   validator(_, is_enpriselegperson, callback) {*/}
          {/*             //     enpriselegperson = is_enpriselegperson*/}
          {/*             //     if (enpriselegperson === false) {*/}
          {/*             //       callback(setAffilienpriseDisabled(true), setTaxpayregisnumDisabled(true));*/}
          {/*             //*/}
          {/*             //     } else {*/}
          {/*             //       callback(setAffilienpriseDisabled(false), setTaxpayregisnumDisabled(false));*/}
          {/*             //     }*/}
          {/*             //   },*/}
          {/*             // }),*/}

          {/*           ]}>*/}
          {/*  <Radio.Group*/}
          {/*    onFocus={true}*/}
          {/*  >*/}
          {/*    <Radio value={true}>是</Radio>*/}
          {/*    <Radio value={false}>否</Radio>*/}
          {/*  </Radio.Group>*/}
          {/*</Form.Item>*/}
          {/*<Form.Item label="所属企业"*/}
          {/*           name="affilienprise"*/}
          {/*           rules={[*/}
          {/*             {*/}
          {/*               required: true,*/}
          {/*               message: '请输入所属企业,若没有则填无'*/}
          {/*             },*/}
          {/*             // {*/}
          {/*             //   pattern: /^[\u4E00-\u9FA5]+$/,*/}
          {/*             //   message: '名称名只能为中文'*/}
          {/*             // }*/}
          {/*           ]}*/}
          {/*>*/}
          {/*  <Input/>*/}
          {/*</Form.Item>*/}
          {/*<Form.Item label="纳税人识别号"*/}
          {/*           name="taxpayregisnum"*/}
          {/*           rules={[*/}
          {/*             {*/}
          {/*               required: true,*/}
          {/*               message: '请输入纳税人识别号，若没有则填写身份证号'*/}
          {/*             },*/}
          {/*             {*/}
          {/*               pattern: /^[a-zA-Z0-9]+$/,*/}
          {/*               message: '请输入正确的详细地址'*/}
          {/*             }*/}
          {/*           ]}*/}
          {/*>*/}
          {/*  <Input maxLength='20'/>*/}
          {/*</Form.Item>*/}
          <Form.Item label="用户类型" name="access"
                     rules={[{required: true}]}>
            <Radio.Group disabled={'disabled'}>
              <Radio value={"0"}>管理员</Radio>
              <Radio value={"1"}>普通用户</Radio>
            </Radio.Group>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};
const FormSizeDemo1 = ({visible, handleCreate, onCancel}) => {
  const [form] = Form.useForm();
  const [componentSize, setComponentSize] = useState('default');
  const onFormLayoutChange = ({size}) => {
    setComponentSize(size);
  };

  const onChange = (checkedValues) => {
    console.log('checked = ', checkedValues);
  };

  const onUpdate = () => {
    form
      .validateFields()//验证表单
      .then((values) => {
        handleCreate(values);
        form.resetFields();//重置表单
        message.success('密码修改成功');
      })
  };

  return (
    <>
      <Modal
        visible={visible}
        title="修改密码"
        okText="完成"
        cancelText="取消"
        onCancel={onCancel}
        onOk={onUpdate}>
        <Form
          labelCol={{
            span: 6,
          }}
          wrapperCol={{
            span: 10,
          }}
          layout="horizontal"
          initialValues={{
            size: componentSize,
          }}
          onValuesChange={onFormLayoutChange}
          size={componentSize}
          form={form}
        >
          <Form.Item
            label="原密码"
            name="oldpassword"
            type="password"
            rules={[
              {
                required: true,
                message: '请输入密码！',
              },
              () => ({
                validator(rule, value) {
                  if (!value || passwordgetlist === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject('输入密码与用户原密码不匹配，请确认后重新输入');
                },
              }),

            ]}
          >
            <Input placeholder="请输入您的原密码" type="password"/>
          </Form.Item>


          <Form.Item
            label="新密码"
            name="password"
            rules={[
              {
                required: true,
                message: '请输入新密码！',
              },
              {
                pattern:
                // /^(?![^a-zA-Z]+$)(?!\\D+$).{8,16}$/,
                // /^\S*(?=\S{6,12})(?=\S*\d)(?=\S*[A-Z])(?=\S*[a-z])(?=\S*[!@#$%^&*? ])\S*$/,
                  /^(?![a-zA-Z]+$)(?![A-Z0-9]+$)(?![A-Z\W_]+$)(?![a-z0-9]+$)(?![a-z\W_]+$)(?![0-9\W_]+$)[a-zA-Z0-9\W_]{6,}$/,
                message: "请输入6-12需要包含大小写字母和数字以及特殊符号里至少三种",
              },
              ({getFieldValue}) => ({
                validator(rule, value) {
                  if (!value || getFieldValue('oldpassword') === value) {
                    return Promise.reject('新密码与原密码相同！');
                  }

                  return Promise.resolve();
                },
              }),

            ]}
          >
            <Input placeholder="请输入您的密码"
                   type="password"
            />
          </Form.Item>
          <Form.Item
            label="确认密码"
            name="renewpassword"
            type="password"
            dependencies={['password']}
            required
            rules={[
              ({getFieldValue}) => ({
                validator(rule, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject('新密码与确认密码不同！');
                },
              }),
            ]}

          >
            <Input placeholder="请确认您的密码" type="password"/>
          </Form.Item>

          {/* <Form.Item label="调整时间" name="udate">*/}
          {/*  /!*<DatePicker/>*!/*/}
          {/*</Form.Item>*/}
        </Form>
      </Modal>
    </>
  );
};

@connect(({information}) => ({
  ...information,
}))
@connect(({informationadd}) => ({
  ...informationadd,
}))
@connect(({passwordget}) => ({
  ...passwordget,
}))
class TableBordered extends PureComponent {
//子组件完成挂载时, 将子组件的方法 this 作为参数传到父组件的函数中
  formRef = React.createRef();
  state = {
    visible1: false,
    row: '',
    visible2: false,
  }


  componentDidMount() {
    // 在子组件中调用父组件的方法,并把当前的实例传进去
    this.props.onChildEvent(this);
    console.log(this.props);
  }

  onCreate = (values) => {
    console.log("3333333");
    const {dispatch} = this.props;
    dispatch({
      type: 'information/update1',
      payload: values,
    }).then(res => {//提交表单后获取改新后的数据
        dispatch({
            type: 'information/test',
          },
        );
        dispatch({//提交表单后获取改新后的数据添加到用户调整日志中
            type: 'userlogadd/test',
            payload: values,
          },
        );


      }
    );
    this.setState({
      visible1: false
    });
    // lou
  };

  onClick = (record) => {
    this.setState({
      visible1: true,
      row: record,
    });
  };
  onCancel = () => {
    this.setState({
      visible1: false
    });
  };

  // state2 = {
  //    visible2: false,
  //  }
  handleCreate = (values) => {
    const {dispatch} = this.props;
    console.log("11111111111111111111111",values)
    dispatch({
      type: 'password/update1',
      payload: values,
    }).then(res => {//提交表单后获取改新后的数据
        // dispatch({
        //     type: 'passwordadd/test',
        //     payload: values,
        //   },
        // );
        dispatch({
            type: 'information/test',
          },
        )
      }
    )
    ;

    this.setState({
      visible2: false
    });
    loginOut().then(r =>{} );
  };

  handleClick = () => {
    this.setState({
      visible2: true
    });
  };
  handleCancel = () => {
    this.setState({
      visible2: false
    });
  };

  render() {
    global.passwordgetlist = this.props.passwordgetlist.content

    const accessChoices = {
      "0": "管理员",
      "1": "普通用户"
    };
    const columns = [
      {
        title: '用户名',
        dataIndex: 'username',
        key: 'username',
        fixed: 'left',
      },

      {
        title: '姓名',
        dataIndex: 'realName',
        key: 'realName',
      },
      {
        title: '身份证号',
        dataIndex: 'idnumber',
        ellipsis: true,
        key: 'idnumber',
      },
      {
        title: '联系电话',
        dataIndex: 'phone',
        ellipsis: true,
        key: 'phone',
      },
      {
        title: '电子邮箱',
        dataIndex: 'mail',
        ellipsis: true,
        key: 'mail',
      },
      //  {
      //   title: '用户权限',
      //   dataIndex: 'permission',
      //   key: 'permission',
      // },
      {
        title: '用户类别',
        dataIndex: 'access',
        key: 'access',
        render: (text) => accessChoices[text] || text
      },
      // {
      //   title: '用户类型',
      //   dataIndex: 'usergroup',
      //   key: 'usergroup',
      // },

      // {
      //   title: '是否企业法人',
      //   dataIndex: 'is_enpriselegperson',
      //   key: 'is_enpriselegperson',
      //   filters: [
      //     {
      //       text: '是',
      //       value: true
      //     },
      //     {
      //       text: '否',
      //       value: false
      //     }
      //   ],
      //   onFilter: (value, record) => record.is_enpriselegperson === value,
      //   render: (_, record) => {
      //     return (record.is_enpriselegperson === true ? '是' : '否')
      //   },
      // },
      // {
      //   title: '所属企业',
      //   dataIndex: 'affilienprise',
      //   key: 'affilienprise',
      //   ellipsis: true,
      // },
      // {
      //   title: '纳税人识别号',
      //   dataIndex: 'taxpayregisnum',
      //   key: 'taxpayregisnum',
      //   ellipsis: true,
      // },
      {
        // title: 'option',
        key: 'plan',
        fixed: 'right',
        width: 120,
        render: (row, record, dispatch) => {
          return (
            // <a>
            //   <Button type="Text"size="small" onClick={() =>this.onClick(record)}>基本信息修改</Button>
            //   {/*<Button type="danger" size="small" onClick={() => this.props.removeItem(row, record, dispatch)}>删除信息</Button>*/}
            //   {/* <Button type="primary"size="small" onClick={() =>this.onClick(record)}>密码修改</Button>*/}
            //     </a>
            <a type="Text" size="small" onClick={() => this.onClick(record)}>基本信息修改</a>
          )

        }
      },
      {
        // title: 'option',
        key: 'plan',
        fixed: 'right',
        width: 90,
        render: () => {
          return (
            <a type="Text" size="small" onClick={this.handleClick}>密码修改</a>

          )

        }
      },
    ];
    return (
      <PageContainer>
        <div>
          <Card>

            <div className={styles.container}>
              <div id="components-table-demo-bordered">
                <Table//这是表格显示组件
                  columns={columns}
                  dataSource={this.props.arr.content}
                  bordered
                  scroll={{x: 1800}}
                />
              </div>
              <div>
                <FormSizeDemo//这是表格显示中修改组件
                  onCreate={this.onCreate}
                  visible={this.state.visible1}
                  onCancel={this.onCancel}
                  removeItem
                  ref={this.formRef}
                  row={this.state.row}
                />
              </div>
              <div>
                <FormSizeDemo1//这是表格显示中修改组件
                  handleCreate={this.handleCreate}
                  visible={this.state.visible2}
                  onCancel={this.handleCancel}
                  removeItem

                />
              </div>

            </div>
          </Card>
        </div>
      </PageContainer>
    )
  }
}

export default TableBordered
