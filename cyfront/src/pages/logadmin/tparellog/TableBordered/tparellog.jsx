import React, {PureComponent, useState} from "react";
import {Button, Table, Upload, Modal, Form, Input, Select, Cascader, DatePicker, Card, InputNumber, Tag} from "antd";
import styles from "./tparellog.less";
import {connect} from "dva";
import {PageContainer} from "@ant-design/pro-layout";
import moment from "moment";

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
            label="填报id"
            name="fillid"
            rules={[{required: true, message: '请输入填报id！'}]}
          >
            <Input placeholder="请输入填报id"/>
          </Form.Item>
          <Form.Item
            label="地块编码"
            name="parelcodeid"
            rules={[{required: true, message: '请输入地块编码！'}]}
          >
            <Input placeholder="请输入地块编码"/>
          </Form.Item>
          <Form.Item
            label="茶田状态"
            name="tstatus"
            rules={[{required: true}]}>
            <Select placeholder="请选择茶田状态">
              <Select.Option value="已颁证">已颁证</Select.Option>
              <Select.Option value="未颁证">未颁证</Select.Option>
            </Select>


          </Form.Item>
          <Form.Item
            label="调整规划"
            name="plan"
            rules={[{required: true}]}>
            <Select placeholder="请选择调整规划">
              <Select.Option value="添加茶田">添加茶田</Select.Option>
              {/*<Select.Option value="重新种茶">重新种茶</Select.Option>*/}
              {/*<Select.Option value="不再种茶">不再种茶</Select.Option>*/}
              {/*  <Select.Option value="增大面积">增大面积</Select.Option>*/}
              {/*<Select.Option value="减少面积">减少面积</Select.Option>*/}
            </Select>


          </Form.Item>
          <Form.Item
            label="茶树品种"
            name="tvariety"
            rules={[{required: true, message: '请输入茶树品种！'}]}
          >
            <Input placeholder="请输入茶树品种"/>
          </Form.Item>
          <Form.Item
            label="品种数量"
            name="tquantity"
            rules={[{required: true, message: '请输入品种数量！'}]}
          >
            <InputNumber min={0} max={1000000}/>
          </Form.Item>
          <Form.Item
            label="品种树龄"
            name="tage"
            rules={[{required: true, message: '请输入品种树龄！'}]}
          >
            <InputNumber min={0} max={1000000}/>
          </Form.Item>
          <Form.Item
            label="品种亩产"
            name="tyield"
            rules={[{required: true, message: '请输入品种亩产！'}]}
          >
            <InputNumber min={0} max={1000000}/>
          </Form.Item>
          {/*<Form.Item*/}
          {/*  label="种植面积"*/}
          {/*  name="tarea"*/}
          {/*  rules={[{required: true, message: '请输入种植面积！'}]}*/}
          {/*>*/}
          {/*  <InputNumber min={0} max={1000000}/>*/}
          {/*</Form.Item>*/}
          <Form.Item
            label="茶田面积"
            name="ttarea"
            rules={[{required: true, message: '请输入茶田面积！'}]}
          >
            <InputNumber min={0} max={1000000}/>
          </Form.Item>
          <Form.Item label="所在地区"
                     name="tdistrict"
                     rules={[
                       {
                         required: true,
                         message: '请选择地区'
                       }
                     ]}
          >
            <Input/>
            </Form.Item>
            <Form.Item label="茶田地址"
                       name="taddress"
                       rules={[
                         {
                           required: true,
                           message: '请输入茶田地址'
                         }
                       ]}
            >
              <Input/>
            </Form.Item>
            <Form.Item label="填报人"
                       name="name"
                       rules={[
                         {
                           required: true,
                           message: '请输入填报人'
                         }
                       ]}
            >
              <Input/>
            </Form.Item>
            <Form.Item label="添加时间" name="tdate">
              <DatePicker/>
            </Form.Item>

        </Form>
      </Modal>
    </>
);
};

const Datasearch = (props) =>
  {
    const [form] = Form.useForm();
    const [componentSize, setComponentSize] = useState('default');
    const onFormLayoutChange = ({size}) => {
      setComponentSize(size);
    };

    const handleSearch = values => {
      const {dispatch} = props;
      dispatch({
        type: 'tparellog/searchdate1',
        payload: values,
      });
    };

    return (
      <>
        <Card>
          <Form

            layout={"inline"}
            initialValues={{
              size: componentSize,
            }}
            onValuesChange={onFormLayoutChange}
            size={componentSize}
            onFinish={handleSearch}
            form={form}
          >
          <Form.Item
            label="请输入查询条件"
            name="search"

          >
            <Input placeholder="请输入查询条件"  />
          </Form.Item>
            {/*<Form.Item label="茶田序号" name="serialnumber">*/}
            {/*  <Input placeholder="请输入茶田序号"/>*/}
            {/*</Form.Item>*/}
            <Button type="primary" htmlType="submit">
              查询
            </Button>
          </Form>
        </Card>
      </>
    );
  }
;

@connect((
  {
    tparellog
  }
) => (
  {
  ...
    tparellog,
  }
))

class TableBordered extends PureComponent
  {
//子组件完成挂载时, 将子组件的方法 this 作为参数传到父组件的函数中
    state = {
      visible1: false,
    }

    componentDidMount()
    {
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

    render()
    {

      const columns = [
        {
          title: '调整时间',
          dataIndex: 'tdate',
          key: 'tdate',
          fixed: 'left',
          sorter: (a, b) => {
            //将日期转成毫秒数，有利于计算大小
            let atime = new Date(a.tdate.replace(/-/g, '/')).getTime();
            let btime = new Date(b.tdate.replace(/-/g, '/')).getTime();
            return atime - btime
          },
          defaultSortOrder: 'descend',
          render: (val) => {
            return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''

          },
        },
        // {
        //   title: '调整记录ID',
        //   dataIndex: 'logid',
        //   key: 'logid',
        //   fixed: 'left',
        // },
         {
          title: '茶田序号',
          dataIndex: 'serialnumber',
          key: 'serialnumber',
          fixed: 'left',
        },
        // {
        //   title: '填报ID',
        //   dataIndex: 'fillid',
        //   key: 'fillid',
        //   fixed: 'left',
        // },


        {
          title: '调整人',
          dataIndex: 'name',
          key: 'name',
          // fixed: 'left',
        },



        {
          title: '权属性质',
          dataIndex: 'attribute',
          key: 'attribute',
          filters: [
          {
            text: '农户所有',
            value: 'H',
          },
          {
            text: '国有',
            value: 'G',
          },
          {
            text: '集体所有',
            value: 'J',
          },
        ],
        filterMode: 'tree',
        // filterSearch: true,
        onFilter: (value, record) => record.attribute.startsWith(value),
          render: (_, record) => {
            let color = ''
            let content = ''
            if (record.attribute === 'H') {
              content = '农户所有'
              color = 'cyan'
            }
            if (record.attribute === 'G') {
              content = '国有'
              color = 'purple'
            }
            if (record.attribute === 'J') {
              content = '集体所有'
              color = 'gold'
            }
            return (<Tag color={color}>
              {content}</Tag>)
          },
        },

        // {
        //   title: '确权状态',
        //   dataIndex: 'state',
        //   key: 'state',
        // },
        {
          title: '调整规划',
          dataIndex: 'plan',
          key: 'plan',
          filters: [
          {
            text: '重新种茶',
            value: '重新种茶',
          },
          {
            text: '不再种茶',
            value: '不再种茶',
          },
          {
            text: '增大面积',
            value: '增大面积',
          },
            {
            text: '减少面积',
            value: '减少面积',
          },
        ],
        filterMode: 'tree',
        // filterSearch: true,
        onFilter: (value, record) => record.plan.startsWith(value),
        },

        {
          title: '茶树品种',
          dataIndex: 'tvariety',
          key: 'tvariety',
        },
        {
          title: '品种数量（株）',
          dataIndex: 'tquantity',
          key: 'tquantity',
        },
        {
          title: '品种树龄（年）',
          dataIndex: 'tage',
          key: 'tage',
        },
        {
          title: '品种亩产（斤）',
          dataIndex: 'tyield',
          key: 'tyield',
        },
        // {
        //   title: '种植面积（平方米）',
        //   dataIndex: 'tarea',
        //   key: 'tarea',
        // },
        {
          title: '茶田面积（平方米）',
          dataIndex: 'ttarea',
          key: 'ttarea',
        },


        {
          // title: '操作2',
          key: 'operation2',
          fixed: 'right',
          width: 70,

          render: (row, record, dispatch) => {
            return <a onClick={() => this.props.removeItem(row, record, dispatch)}>删除</a>
          }
        }


      ];

      const {dispatch} = this.props;
      const handleCreate = (values, dispatch) => {
        console.log("3333333");
        dispatch({
          type: 'tparellogadd/test',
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
            <div>
              {/*这是查询组件*/}
              <Datasearch {...this.props}/>
            </div>
            <div className={styles.container}>
              <div id="components-table-demo-bordered">
                <Table
                  columns={columns}
                  dataSource={this.props.arr.content}
                  bordered
                  scroll={{x: 2000, y: 1000}}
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

