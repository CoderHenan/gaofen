import React, {PureComponent, useState} from "react";
import {
  Button,
  Table,
  Upload,
  Modal,
  Form,
  Input,
  Select,
  Cascader,
  DatePicker,
  Card,
  InputNumber,
  Tag,
  Tabs
} from "antd";
import styles from "./verify.less";
import {connect} from "dva";
import {PageContainer} from "@ant-design/pro-layout";
import moment from "moment";
import TabPane from "@ant-design/pro-card/es/components/TabPane";

const tailLayout = {
  wrapperCol: {
    offset: 3,
    span: 16,
  },
};


const Datasearch = (props) => {
  const [form] = Form.useForm();
  const [componentSize, setComponentSize] = useState('default');
  const onFormLayoutChange = ({size}) => {
    setComponentSize(size);
  };

  const handleSearch = values => {
    const {dispatch} = props;
    dispatch({
      type: 'verify/searchdate1',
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
            <Input placeholder="请输入查询条件"/>
          </Form.Item>
          {/*<Form.Item label="调整规划" name="plan">*/}
          {/*  <Select placeholder="请选择调整规划">*/}
          {/*    <Select.Option value="重新种茶">重新种茶</Select.Option>*/}
          {/*    <Select.Option value="不再种茶">不再种茶</Select.Option>*/}
          {/*     < Select.Option value="增大面积">增大面积</Select.Option>*/}
          {/*    < Select.Option value="减少面积">减少面积</Select.Option>*/}
          {/*  </Select>*/}
          {/*  <Input placeholder="请输入调整规划"/>*/}

          {/*</Form.Item>*/}
          {/*<Form.Item label="调整规划" name="plan">*/}
          {/*  <Input placeholder="请输入调整规划"/>*/}
          {/*</Form.Item>*/}
          <Button type="primary" htmlType="submit">
            查询
          </Button>
        </Form>
      </Card>
    </>
  );
};

@connect(({verify}) => ({
  ...verify,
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

    const processcolumns = [


      {
        title: '审核ID',
        dataIndex: 'auditid',
        key: 'auditid',
        fixed: 'left',
        // ellipsis: true,
      },
      {
        title: '调整人',
        dataIndex: 'name',
        key: 'name',
        fixed: 'left',
        // ellipsis: true,

      },


      {
        title: '茶田序号',
        dataIndex: 'serialnumber',
        key: 'serialnumber',
        // ellipsis: true,
        // fixed: 'left',
      },


      {
        title: '权属性质',
        dataIndex: 'attribute',
        key: 'attribute',
        // ellipsis: true,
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

      {
        title: '调整规划',
        dataIndex: 'plan',
        key: 'plan',
        // ellipsis: true,
        filters: [
          {
            text: '添加茶田',
            value: '添加茶田',
          },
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
        // ellipsis: true,
      },
      {
        title: '品种数量（株）',
        dataIndex: 'tquantity',
        key: 'tquantity',
        // ellipsis: true,
      },
      {
        title: '品种树龄（年）',
        dataIndex: 'tage',
        key: 'tage',
        // ellipsis: true,
      },
      {
        title: '品种亩产（斤）',
        dataIndex: 'tyield',
        key: 'tyield',
        // ellipsis: true,
      },

      {
        title: '茶园面积（平方米）',
        dataIndex: 'ttarea',
        key: 'ttarea',
        // ellipsis: true,
      },

      {
        title: '种植管理审核人',
        dataIndex: 'anameone',
        key: 'anameone',
        // ellipsis: true,

      },
      {
        title: '种植管理审核意见',
        dataIndex: 'aremarkone',
        key: 'aremarkone',
        ellipsis: true,

      },
      {
        title: '种植管理审核结果',
        dataIndex: 'resultone',
        key: 'resultone',
        // ellipsis: true,
        // fixed: 'right',
        render: (_, record) => {
          let color = ''
          let content = ''
          switch (record.resultone) {
            case 0:
              color = 'green'
              content = '审核通过'
              break
            case 1:
              color = 'gold'
              content = '未审核'
              break
            case 2:
              color = 'red'
              content = '审核拒绝'
              break


            default:
              break
          }
          return (<Tag color={color}>
            {content}</Tag>)
        },


      },


      {
        title: '种植管理审核时间',
        dataIndex: 'adateone',
        key: 'adateone',
        // ellipsis: true,
        width: '500',
        // sorter: (a, b) => {
        //   //将日期转成毫秒数，有利于计算大小
        //   let atime = new Date(a.adateone.replace(/-/g, '/')).getTime();
        //   let btime = new Date(b.adateone.replace(/-/g, '/')).getTime();
        //   return atime - btime
        // },
        defaultSortOrder: 'descend',
        render: (val) => {
          return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''

        },
      },
      {
        title: '外业管理审核人',
        dataIndex: 'anamethree',
        key: 'anamethree',
        // ellipsis: true,

      },
      {
        title: '外业管理审核时间',
        dataIndex: 'adatethree',
        key: 'adatethree',
        // ellipsis: true,
        width: '500',
        sorter: (a, b) => {
          //将日期转成毫秒数，有利于计算大小
          let atime = new Date(a.adatetwo.replace(/-/g, '/')).getTime();
          let btime = new Date(b.adatetwo.replace(/-/g, '/')).getTime();
          return atime - btime
        },
        defaultSortOrder: 'descend',
        render: (val) => {
          return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''

        },
      },

      {
        title: '确权管理审核人',
        dataIndex: 'anametwo',
        key: 'anametwo',
        // ellipsis: true,

      },
      {
        title: '确权管理审核意见',
        dataIndex: 'aremarktwo',
        key: 'aremarktwo',
        ellipsis: true,

      },
      {
        title: '确权管理审核时间',
        dataIndex: 'adatetwo',
        key: 'adatetwo',
        // ellipsis: true,
        width: '500',
        sorter: (a, b) => {
          //将日期转成毫秒数，有利于计算大小
          let atime = new Date(a.adatetwo.replace(/-/g, '/')).getTime();
          let btime = new Date(b.adatetwo.replace(/-/g, '/')).getTime();
          return atime - btime
        },
        defaultSortOrder: 'descend',
        render: (val) => {
          return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''

        },
      },

      {
        title: '填报时间',
        dataIndex: 'tdate',
        key: 'tdate',
        // ellipsis: true,

        width: '500',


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


      {
        title: '茶田状态',
        dataIndex: 'state',
        key: 'state',
        fixed: 'right',
        // ellipsis: true,
        render: (_, record) => {
          let color = ''
          let content = ''
          switch (record.state) {
            case 0:
              color = 'gold'
              content = '未审查未颁证'
              break
            case 1:
              color = 'cyan'
              content = '已审查未颁证'
              break
            case 3:
              color = 'green'
              content = '已审查已颁证'
              break
            case 5:
              color = 'purple'
              content = '外业审核通过'
              break
            case 4:
              color = 'red'
              content = '未通过'
              break

            default:
              break
          }
          return (<Tag color={color}>
            {content}</Tag>)
        },

      },


    ];
    const resultcolumns = [


      {
        title: '审核ID',
        dataIndex: 'auditid',
        key: 'auditid',
        fixed: 'left',
        // ellipsis: true,
      },
      {
        title: '调整人',
        dataIndex: 'name',
        key: 'name',
        fixed: 'left',
        // ellipsis: true,

      },


      {
        title: '茶田序号',
        dataIndex: 'serialnumber',
        key: 'serialnumber',
        // ellipsis: true,
        // fixed: 'left',
      },


      {
        title: '权属性质',
        dataIndex: 'attribute',
        key: 'attribute',
        // ellipsis: true,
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

      {
        title: '调整规划',
        dataIndex: 'plan',
        key: 'plan',
        // ellipsis: true,
        filters: [
          {
            text: '添加茶田',
            value: '添加茶田',
          },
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
        // ellipsis: true,
      },
      {
        title: '品种数量（株）',
        dataIndex: 'tquantity',
        key: 'tquantity',
        // ellipsis: true,
      },
      {
        title: '品种树龄（年）',
        dataIndex: 'tage',
        key: 'tage',
        // ellipsis: true,
      },
      {
        title: '品种亩产（斤）',
        dataIndex: 'tyield',
        key: 'tyield',
        // ellipsis: true,
      },
      // {
      //   title: '种植面积（平方米 ）',
      //   dataIndex: 'tarea',
      //   key: 'tarea',
      // },
      {
        title: '茶田面积（平方米）',
        dataIndex: 'ttarea',
        key: 'ttarea',
        // ellipsis: true,
      },

      {
        title: '种植管理审核人',
        dataIndex: 'anameone',
        key: 'anameone',
        // ellipsis: true,

      },
      {
        title: '种植管理审核意见',
        dataIndex: 'aremarkone',
        key: 'aremarkone',
        ellipsis: true,

      },
      {
        title: '种植管理审核结果',
        dataIndex: 'resultone',
        key: 'resultone',
        // ellipsis: true,
        filters: [
          {
            text: '审核通过',
            value: 0,
          },
          {
            text: '审核拒绝',
            value: 2,
          },
        ],
        filterMode: 'tree',
        onFilter: (value, record) => record.resultone.toString().startsWith(value),
        // fixed: 'right',
        render: (_, record) => {
          let color = ''
          let content = ''
          switch (record.resultone) {
            case 0:
              color = 'green'
              content = '审核通过'
              break
            case 1:
              color = 'gold'
              content = '未审核'
              break
            case 2:
              color = 'red'
              content = '审核拒绝'
              break
            case 3:
              color = 'purple'
              content = '无需审核'
              break


            default:
              break
          }
          return (<Tag color={color}>
            {content}</Tag>)
        },


      },
      {
        title: '种植管理审核时间',
        dataIndex: 'adateone',
        key: 'adateone',
        // ellipsis: true,
        // fixed: 'left',


        width: '500',


        sorter: (a, b) => {
          //将日期转成毫秒数，有利于计算大小
          let atime = new Date(a.adateone.replace(/-/g, '/')).getTime();
          let btime = new Date(b.adateone.replace(/-/g, '/')).getTime();
          return atime - btime
        },
        defaultSortOrder: 'descend',
        render: (val) => {
          return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''

        },
      },
      {
        title: '外业管理审核人',
        dataIndex: 'anamethree',
        key: 'anamethree',
        // ellipsis: true,

      },
      {
        title: '外业管理审核时间',
        dataIndex: 'adatethree',
        key: 'adatethree',
        // ellipsis: true,
        width: '500',
        sorter: (a, b) => {
          //将日期转成毫秒数，有利于计算大小
          let atime = new Date(a.adatetwo.replace(/-/g, '/')).getTime();
          let btime = new Date(b.adatetwo.replace(/-/g, '/')).getTime();
          return atime - btime
        },
        defaultSortOrder: 'descend',
        render: (val) => {
          return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''

        },
      },
      {
        title: '确权管理审核人',
        dataIndex: 'anametwo',
        key: 'anametwo',
        // ellipsis: true,

      },
      {
        title: '确权管理审核意见',
        dataIndex: 'aremarktwo',
        key: 'aremarktwo',
        ellipsis: true,

      },
      {
        title: '确权管理审核时间',
        dataIndex: 'adatetwo',
        key: 'adatetwo',
        // ellipsis: true,
        width: '500',
        sorter: (a, b) => {
          //将日期转成毫秒数，有利于计算大小
          let atime = new Date(a.adatetwo.replace(/-/g, '/')).getTime();
          let btime = new Date(b.adatetwo.replace(/-/g, '/')).getTime();
          return atime - btime
        },
        defaultSortOrder: 'descend',
        render: (val) => {
          return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''

        },
      },

      {
        title: '填报时间',
        dataIndex: 'tdate',
        key: 'tdate',
        // ellipsis: true,

        width: '500',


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


      {
        title: '茶田状态',
        dataIndex: 'state',
        key: 'state',
        fixed: 'right',
        // ellipsis: true,
        filters: [
          {
            text: '未审查未颁证',
            value: 0,
          },
          {
            text: '已审查未颁证',
            value: 1,
          },
          {
            text: '已审查已颁证',
            value: 3,
          },
          {
            text: '外业审核通过',
            value: 5,
          }, {
            text: '未通过',
            value: 4,
          },
        ],
        filterMode: 'tree',
        onFilter: (value, record) => record.state.toString().startsWith(value),
        render: (_, record) => {
          let color = ''
          let content = ''
          switch (record.state) {
            case 0:
              color = 'gold'
              content = '未审查未颁证'
              break
            case 1:
              color = 'cyan'
              content = '已审查未颁证'
              break
            case 3:
              color = 'green'
              content = '已审查已颁证'
              break
            case 5:
              color = 'purple'
              content = '外业审核通过'
              break
            case 4:
              color = 'red'
              content = '未通过'
              break

            default:
              break
          }
          return (<Tag color={color}>
            {content}</Tag>)
        },

      },

    ];
    return (
      <PageContainer>
        <div>
          <div>
            {/*这是查询组件*/}
            <Datasearch {...this.props}/>
          </div>
          <div className={styles.container}>
            <div>
              <Tabs>

                <TabPane tab="待审核信息">
                  <Table
                    columns={processcolumns}
                    // dataSource={this.props.arr.content(data, 0).sort((a, b) => {
                    //   return a.state - b.state;
                    // })}
                    dataSource={this.props.arr.content}
                    style={{whiteSpace: 'pre'}}
                    bordered
                    scroll={{x: 3300, y: 1000}}
                  />
                </TabPane>

                <TabPane tab="已审核信息" key="2">
                  <Table
                    columns={resultcolumns}
                    // dataSource={this.props.arr.content(data, 1).sort((a, b) => {
                    //   return a.state - b.state;
                    // })}
                    dataSource={this.props.arr1.content}
                    style={{whiteSpace: 'pre'}}
                    bordered
                    scroll={{x: 3300, y: 1000}}
                  />
                </TabPane>
              </Tabs>
            </div>

          </div>
        </div>
      </PageContainer>
    )
  }
}

export default TableBordered

