


import React, {PureComponent, useState} from 'react';
import {PageHeaderWrapper} from '@ant-design/pro-layout';
import {connect} from 'dva';
import {Cascader, DatePicker, Form, Input, Modal, Select} from "antd";

import TableBordered from "../userlog/TableBordered/userlog";

@connect(({userlog}) => ({
  ...userlog,
}))

class Userlog extends PureComponent {
  // 连接models层
  componentDidMount() {   // componentDidMount，（装载完成），在render之后调用(请求数据)
    console.log(this.props);
    const {dispatch} = this.props;
    dispatch({
        type: 'userlog/test',
      },
    );
    console.log(this.childRef);
  }

  handleChildEvent = (ref) => {
    // 将子组件的实例存到 this.childRef 中, 这样整个父组件就能拿到
    this.childRef = ref
  }

  test = () => {
    const {dispatch} = this.props;
    dispatch({
       type: 'userlog/test',
      },
    );
  }

  onDelete = (values) => {
    const {dispatch} = this.props;
    dispatch({
      type: 'userlog/ondelete',
      payload: values,
    }).then(res => {
      const {dispatch} = this.props;
      dispatch({
          type: 'userlog/test',
        },
      );
    });
  };

  onOk = (values) => {
    this.onDelete(values);//执行删除操作
  }

  removeItem = (row) => {
    Modal.confirm({
      title: '删除内容',
      content: `确定删除调整记录ID为'${row.uid}'的调整记录吗？`,

      onOk: ()=>{this.onOk(row)},
    });

  }

  render() {
    console.log(this.props);
    const {data} = this.props;


    return (

        <TableBordered  arr={data}  onChildEvent={this.handleChildEvent} removeItem={this.removeItem}/>

    );
  }
}

export default Userlog;
