import React, {PureComponent, useState} from "react";
import {Button, Table, Upload, Modal, Form, Input, Select, Cascader, DatePicker, Card} from "antd";
import styles from "./data.less";
import {connect} from "dva";
import {GridContent, PageContainer} from "@ant-design/pro-layout";
import moment from "moment";
import {update} from "lodash";


const Datasearch = (props) => {
  const [form] = Form.useForm();
  const [componentSize, setComponentSize] = useState('default');
  const onFormLayoutChange = ({size}) => {
    setComponentSize(size);
  };

  const handleSearch = values => {
    const {dispatch} = props;
    dispatch({
      type: 'homechart/searchdate1',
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
          <Form.Item label='请输入乡（镇）或村委会名称' name="search">
            <Input placeholder="请输入乡（镇）或村委会名称"/>
          </Form.Item>
          <Button type="primary" htmlType="submit">
            查询
          </Button>
        </Form>
      </Card>
    </>
  );
};

@connect(({homechart}) => ({
  ...homechart,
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

    const Udigitalcolumns = [
      {
        title: '最终数字资产ID',
        dataIndex: 'digitalid',
        key: 'digitalid',
      },
      // {
      //   title: '更新时间',
      //   dataIndex: 'uudate',
      //   sorter: true,
      //   valueType: 'dateTime',
      //   render: (val) => {
      //     return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''
      //
      //   },
      // },

      {
        title: '茶田数量',
        dataIndex: 'Uquantity',
        key: 'Uquantity',
      },
      {
        title: '品种种类',
        dataIndex: 'Udvariety',
        key: 'Udvariety',
      },
      {
        title: '茶树总数量（株）',
        dataIndex: 'Udquantity',
        key: 'Udquantity',
      },
      {
        title: '茶树总亩产（斤）',
        dataIndex: 'Udyield',
        key: 'Udyield',
      },
      {
        title: '茶田总面积（平方米）',
        dataIndex: 'Uddarea',
        key: 'Uddarea',
      },

    ];
    const Tdigitalcolumns = [


      {
        title: '茶田数量',
        dataIndex: 'Tquantity',
        key: 'Tquantity',

      },
      {
        title: '品种种类',
        dataIndex: 'Tdvariety',
        key: 'Tdvariety',

      },
      {
        title: '茶树总数量（株）',
        dataIndex: 'Tdquantity',
        key: 'Tdquantity',

      },
      {
        title: '茶树总亩产（斤）',
        dataIndex: 'Tdyield',
        key: 'Tdyield',

      },
      {
        title: '茶田总面积（平方米）',
        dataIndex: 'Tddarea',
        key: 'Tddarea',

      },

    ];
    const varietycolumns = [
      {
        title: '排序',
        dataIndex: 'vid',
        key: 'vid',
        render: (text, record, index) => {
          return <span>{(index + 1)}</span>
        }
      },

      {
        title: '品种名称',
        dataIndex: 'tvariety',
        key: 'tvariety',
      },

      {
        title: '品种数量（株）',
        dataIndex: 'vquantity',
        key: 'vquantity',
        hideInForm: true,
        editable: false,
        defaultSortOrder: 'descend',//默认降序，升序用ascend
        sorter: (a, b) => a.vquantity - b.vquantity,
        hideInSearch: false,
      },
      {
        title: '品种亩产（斤）',
        dataIndex: 'vyield',
        key: 'vyield',
      },

      {
        title: '茶田面积（平方米）',
        dataIndex: 'varea',
        key: 'varea',
      },
    ]
    const townshhipcolumns = [
      {
        title: '序号',
        dataIndex: 'id',
        key: 'id',
      },
      {
        title: '村委会（居委会）',
        dataIndex: 'village',
        key: 'village',
      },

      {
        title: '乡（镇）',
        dataIndex: 'town',
        key: 'town',
      },

    ]

    console.log(this.props.arr)
    console.log(this.props.arr1)
    console.log(this.props.arr2)

    return (
      <GridContent>

        <Card
          title='最终数字资产统计表'>
          <div className={styles.container}>
            <div>
              <Table
                columns={Udigitalcolumns}
                dataSource={this.props.arr4.content}
                bordered
              />
            </div>
          </div>
        </Card>
         <Card
          title="品种基本情况"

          style={{
            height: '100%',
          }}
        >
          <Table
            columns={varietycolumns}
            dataSource={this.props.arr1.content}
            bordered
          />
        </Card>


        <Card
          title='临时数字资产统计表'
        >

          <div className={styles.container}>
            <div>
              <Table
                columns={Tdigitalcolumns}
                dataSource={this.props.arr.content}
                bordered
              />
            </div>
          </div>
        </Card>



        <Card
          title="乡镇基本情况"

          style={{
            height: '100%',
          }}
        >
          <div>
            {/*这是查询组件*/}
            <Datasearch {...this.props}/>
          </div>
          <Table
            columns={townshhipcolumns}
            dataSource={this.props.arr2.content}
            bordered
          />
        </Card>
      </GridContent>

    )

  }
}

export default TableBordered

