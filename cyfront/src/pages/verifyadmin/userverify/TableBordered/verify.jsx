
import React, {PureComponent, useState} from "react";
import {Button, Table, Upload, Modal, Form, Input, Select, Cascader, DatePicker, Card, InputNumber, Tag} from "antd";
import styles from "./verify.less";
import {connect} from "dva";
import {PageContainer} from "@ant-design/pro-layout";
import moment from "moment";

const tailLayout = {
  wrapperCol: {
    offset: 3,
    span: 16,
  },
};

@connect(({userverify}) => ({
  ...userverify,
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

        const userverifycolumns = [

           {
        title: '审核提交时间',
        dataIndex: 'udate',
        key: 'udate',
              fixed:'left',
             width:'100',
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
        dataIndex: 'name',
        key: 'name',
         fixed:'left',
      },

      {
        title: '姓名',
        dataIndex: 'realName',
        key: 'realName',
      },

      // {
      //   title: '密码',
      //   dataIndex: 'password',
      //   key: 'password',
      // },
          {
        title: '身份证号',
        dataIndex: 'idnumber',
        key: 'idnumber',
      },
           {
        title: '用户权限',
        dataIndex: 'permission',
        key: 'permission',
      },
      {
        title: '用户类型',
        dataIndex: 'usergroup',
        key: 'usergroup',
      },

    //   {
    //     title: '联系电话',
    //     dataIndex: 'phone',
    //     key: 'phone',
    //   },
    //   {
    //     title: 'e-mail',
    //     dataIndex: 'mail',
    //     key: 'mail',
    //   },
    //
    //    {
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
    //   onFilter: (value, record) => record.is_enpriselegperson===value,
    //   render: (_, record) => {
    //     return (record.is_enpriselegperson === true ? '是' : '否')
    //   },
    // },
    //    {
    //     title: '所属企业',
    //     dataIndex: 'affilienprise',
    //     key: 'affilienprise',
    //   },
    //    {
    //     title: '纳税人识别号',
    //     dataIndex: 'taxpayregisnum',
    //     key: 'taxpayregisnum',
    //   },


           {
    title: '审核状态',
    dataIndex: 'status',
    key: 'status',
              fixed:'right',
     render: (_,record) => {
        let color=''
        let content=''
        switch (record.status){
          case 0:
            color='gold'
            content='待审核'
            break

          case 1:
            color='green'
            content='已通过'
            break

          case 2:
            color='red'
            content='未通过'
            break

          default:
            break
        }
        return( <Tag color={color}>
          {content}</Tag>)
      },

  },
    ];

const {dispatch} = this.props;
    const handleCreate = (values, dispatch) => {
      console.log("3333333");
      dispatch({
        type: 'userverifyadd/test',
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
        <div className={styles.container}>
          <div >
            <Table
            columns={userverifycolumns}
            dataSource={this.props.arr.content}
            bordered
            // scroll={{x:500,y:1000}}
          />
          </div>
          {/*<div>*/}
          {/*<FormSizeDemo1//这是表格显示中添加组件*/}
          {/*  handleCreate={handleCreate}*/}
          {/*  visible={this.state.visible}*/}
          {/*  onCancel={onCancel}*/}
          {/*  {...this.props}*/}
          {/*  {...dispatch}*/}
          {/*/>*/}
          {/*   </div>*/}
        </div>
      </div>
        </PageContainer>
    )

  }
}

export default TableBordered

