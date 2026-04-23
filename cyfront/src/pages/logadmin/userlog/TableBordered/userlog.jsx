
import React, {PureComponent, useState} from "react";
import {Button, Table, Upload, Modal, Form, Input, Select, Cascader, DatePicker, Card, InputNumber, Radio} from "antd";
import styles from "./userlog.less";
import {connect} from "dva";
import {PageContainer} from "@ant-design/pro-layout";
import moment from "moment";
import {update} from "lodash";

const tailLayout = {
  wrapperCol: {
    offset: 3,
    span: 16,
  },
};

const FormSizeDemo1 = ({visible, handleCreate, onCancel, props, dispatch}) => {
  const [form] = Form.useForm();
  const [componentSize, setComponentSize] = useState('default');
   // const [isUpdate, setIsUpdate] = useState(true);
  const onFormLayoutChange = ({size}) => {
    setComponentSize(size);
  };

  const onOk = () => {
    let formValue;
    form.validateFields()//验证表单
      .then((values) => {
        form.resetFields();//重置表单
        handleCreate(values, dispatch);//执行新增操作

      })
      .catch((info) => {
        console.log('Validate Failed:', info);
      });
  };

  return (
    <>
      <Modal
        visible={visible}
       title="添加记录"
        okText="添加"
        cancelText="取消"
        onCancel={onCancel}
        onOk={onOk}>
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
                rules={[{required: true, message: '请输入id！'}]}
              >
                <Input placeholder="id"  />
              </Form.Item>
           <Form.Item
          label="调整记录ID"
          name="uid"
          rules={[
            {
              required:true,
              message:'调整记录ID！',
            }
          ]}
        >
          <Input placeholder="请输入调整id"/>
        </Form.Item>
          <Form.Item
          label="用户名"
          name="username"
          rules={[
            {
              required:true,
              message:'请输入用户名！',
            }
          ]}
        >
          <Input placeholder="请输入用户名"/>
        </Form.Item>
        {/* <Form.Item*/}
        {/*  label="密码"*/}
        {/*  name="password"*/}
        {/*  rules={[*/}
        {/*    {*/}
        {/*      required:true,*/}
        {/*      message:'请输入密码！',*/}
        {/*    }*/}
        {/*  ]}*/}
        {/*>*/}
        {/* <Input placeholder="请输入密码"/>*/}
        {/*</Form.Item>*/}
        <Form.Item
          label="姓名"
          name="name"
          rules={[
            {
              required:true,
              message:'请输入姓名！',
            }
          ]}
        >
          <Input placeholder="请输入姓名"/>
        </Form.Item>
        <Form.Item
          label="身份证号"
          name="securityid"
          rules={[
            {
              required:true,
              message:'请输入身份证号！',
            }
          ]}
        >
          <Input placeholder="请输入身份证号"/>
        </Form.Item>
        <Form.Item name="phone"
                label="联系电话"
                rules={[
                  {
                    required: true,
                    message: '请输入您的联系电话!',
                  }
                  ]}
                  >
         <Input placeholder="请输入您的联系电话"/>
        </Form.Item>
        <Form.Item
                name="mail"
                label="e-mail"
                rules={[
                  {
                    required: true,
                    message: '请输入您的邮箱!',
                  },
                ]}
              >
          <Input placeholder="请输入您的邮箱"/>
        </Form.Item>
        <Form.Item

                name="country"
                label="国家">
                     <Select placeholder="请选择国家或地区">
            <Select.Option value="中国">中国</Select.Option>
          </Select>
            </Form.Item>
          <Form.Item label="省或直辖市"
                         name="province"
                         rules={[
                           {
                             required: true,
                             message: '请输入省或直辖市'
                           }
                         ]}
              >
                <Input placeholder="请输入省或直辖市"/>
              </Form.Item>
          <Form.Item label="市"
                         name="city"
                         rules={[
                           {
                             required: true,
                             message: '请输入市'
                           }
                         ]}
              >
                <Input placeholder="请输入市"/>
              </Form.Item>
          <Form.Item label="区或县"
                         name="district"
                         rules={[
                           {
                             required: true,
                             message: '请输入区或县'
                           }
                         ]}
              >
                <Input placeholder="请输入区或县"/>
              </Form.Item>

              <Form.Item label="乡或镇"
                         name="town"
                         rules={[
                           {
                             required: true,
                             message: '请输入乡或镇'
                           }
                         ]}
              >
                <Input placeholder="请输入乡或镇"/>
              </Form.Item>
          <Form.Item label="村"
                         name="village"
                         rules={[
                           {
                             required: true,
                             message: '请输入村'
                           }
                         ]}
              >
                <Input placeholder="请输入村"/>
              </Form.Item>
           <Form.Item label="用户权限" name="permission">
            <Select placeholder="请选择用户权限">
              <Select.Option value="管理人员">管理人员</Select.Option>
              <Select.Option value="权属人">权属人</Select.Option>
              <Select.Option value="企业用户">企业用户</Select.Option>
            </Select>
          </Form.Item>
        <Form.Item label="用户组" name="usergroup">
            <Select placeholder="请选择用户组">
              <Select.Option value="茶田权属人组">茶田权属人组</Select.Option>
              <Select.Option value="家庭种植户组">家庭种植户组</Select.Option>
              <Select.Option value="承包种植户组">承包种植户组</Select.Option>
              <Select.Option value="种植合作社组">种植合作社组</Select.Option>
              <Select.Option value="种植企业组">种植企业组</Select.Option>
              <Select.Option value="收储经纪人组">收储经纪人组</Select.Option>
              <Select.Option value="全产业企业组">全产业企业组</Select.Option>
              <Select.Option value="经营商户组">经营商户组</Select.Option>
              <Select.Option value="村委管理员组">村委管理员组</Select.Option>
               <Select.Option value="乡镇管理员">乡镇管理员</Select.Option>
              <Select.Option value="交易中心（如有）管理员组'">交易中心（如有）管理员组</Select.Option>
              <Select.Option value="金融机构组">金融机构组</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="是否企业法人" name="Corporate"
                     rules={[{required: true}]}>
            <Radio.Group>
              <Radio value={true}>是</Radio>
              <Radio value={false}>否</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="所属企业"
                         name="enterprise"
                         rules={[
                           {
                             required: true,
                             message: '请输入所属企业'
                           }
                         ]}
              >
                <Input placeholder="请输入所属企业"/>
          </Form.Item>
            <Form.Item label="纳税人识别号"
                         name="tax"
                         rules={[
                           {
                             required: true,
                             message: '请输入纳税人识别号'
                           }
                         ]}
              >
                <Input placeholder="请输入纳税人识别号"/>
</Form.Item>
           <Form.Item label="添加时间" name="udate">
            <DatePicker/>
          </Form.Item>

        </Form>
      </Modal>
    </>
  );
};


@connect(({userlog}) => ({
  ...userlog,
}))

class TableBordered extends PureComponent {
//子组件完成挂载时, 将子组件的方法 this 作为参数传到父组件的函数中
  state = {
    visible1: false,
  }
  componentDidMount() {
    // 在子组件中调用父组件的方法,并把当前的实例传进去
    this.props.onChildEvent(this);
    console.log(this.props);
  }

  onClick = () => {
    this.setState({
      visible1: true
    });
  };
  onCancel = () => {
    this.setState({
      visible1: false
    });
  };

  render() {

    const columns = [

 // {
 //        title: '调整记录ID',
 //        dataIndex: 'uid',
 //        key: 'uid',
 //   render:(text,record,index) => {
 //        return <span>{'A360000000'+(index+1)}</span>
 //      }
 //
 //      },

      {
         title: '调整时间',
         dataIndex: 'udate',
        key: 'udate',
          sorter: (a, b) => {
      //将日期转成毫秒数，有利于计算大小
        let atime=new Date(a.udate.replace(/-/g,'/')).getTime();
        let btime=new Date(b.udate.replace(/-/g,'/')).getTime();
        return atime- btime
      },
         defaultSortOrder: 'descend',
         render: (val) => {
           return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''

         },
       },
       {
        title: '用户名',
        dataIndex: 'username',
        key: 'username',
      },
      {
        title: '调整人',
        dataIndex: 'realName',
        key: 'realName',
      },



       {
        title: '联系电话',
        dataIndex: 'phone',
         ellipsis: true,
        key: 'phone',
      },

      {
        title: 'e-mail',
        dataIndex: 'mail',
        ellipsis: true,
        key: 'mail',
      },
      {
        title: '省/直辖市',
        dataIndex: 'province',
        key: 'province',
      },
      {
        title: '市',
        dataIndex: 'city',
        key: 'city',
      },
      {
        title: '县/区',
        dataIndex: 'district',
        key: 'district',
      },
      {
        title: '详细地址',
        dataIndex: 'detail_address',
        ellipsis: true,
        key: 'detail_address',
      },
      // {
      //   title: '用户权限',
      //   dataIndex: 'permission',
      //   key: 'permission',
      // },
      // {
      //   title: '用户类型',
      //   dataIndex: 'usergroup',
      //   key: 'usergroup',
      // },
    {
      title: '是否企业法人',
      dataIndex: 'is_enpriselegperson',
      key: 'is_enpriselegperson',
      filters: [
        {
          text: '是',
          value: true
        },
        {
          text: '否',
          value: false
        }
      ],
      onFilter: (value, record) => record.is_enpriselegperson===value,
      render: (_, record) => {
        return (record.Corporate === true ? '是' : '否')
      },
    },
      {
        title: '所属企业',
        dataIndex: 'affilienprise',
        ellipsis: true,
        key: 'affilienprise',
      },
      {
        title: '纳税人识别号',
        dataIndex: 'taxpayregisnum',
        key: 'taxpayregisnum',
        ellipsis: true,
      },


      {
        // title: '操作2',
        key: 'operation2',
        fixed: 'center',
        width: 70,
        render: (row, record, dispatch) => {
          return <a  onClick={() => this.props.removeItem(row, record, dispatch)}>删除</a>
        }
      }


];

const {dispatch} = this.props;
    const handleCreate = (values, dispatch) => {
      console.log("3333333");
      dispatch({
        type: 'userlogadd/test',
        payload: values,
      });
      this.setState({
        visible: false
      });
    };

    const onCancel = () => {
      this.setState({
        visible: false
      });
    };
    const onClick = () => {
      this.setState({
        visible: true
      });
    };

    return (
      <PageContainer>
      <div>
        {/*<div>*/}
        {/*  /!*这是查询组件*!/*/}
        {/*  <Datasearch {...this.props}/>*/}
        {/*</div>*/}
        <div className={styles.container}>
          <div id="components-table-demo-bordered">
            <Table
            columns={columns}
            dataSource={this.props.arr.content}
            bordered
            scroll={{x:2300,y:1000}}
          />
          </div>
          <div>
          <FormSizeDemo1//这是表格显示中添加组件
            handleCreate={handleCreate}
            visible={this.state.visible}
            onCancel={onCancel}
            {...this.props}
            {...dispatch}
          />
             </div>
        </div>
      </div>
        </PageContainer>
    )

  }
}

export default TableBordered

