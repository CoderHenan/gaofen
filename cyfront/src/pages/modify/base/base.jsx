import React, {PureComponent, useState} from 'react';
import {PageHeaderWrapper} from '@ant-design/pro-layout';
import {connect} from 'dva';
import {Cascader, DatePicker, Form, Input, Modal, Select} from "antd";
import TableBordered from './TableBordered/base';

@connect(({information}) => ({
  ...information,
}))
@connect(({passwordget}) => ({
  ...passwordget,
}))
class Information extends PureComponent {
  // 连接models层
  componentDidMount() {   // componentDidMount，（装载完成），在render之后调用(请求数据)
    console.log(this.props);
    const {dispatch} = this.props;
    dispatch({
        type: 'information/test',
      },
    );
    dispatch({
        type: 'passwordget/passwordgetlist',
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
        type: 'information/test',
      },
    );
  }
  passwordgetlist = () => {
    const {dispatch} = this.props;
    dispatch({
        type: 'passwordget/passwordgetlist',
      },
    );
  }


  removeItem = (row) => {
    Modal.confirm({
        title: '删除内容',
        content: `确定删除身份证号为‘${row.securityid}’，姓名为‘${row.name}‘的基本信息吗？`,
        okText: "确定",
        cancelText: '取消',
        onOk: () => {
          this.onOk(row)
        },
      }
    );

  }
  onOk = (values) => {
    this.onDelete(values);//执行删除操作
  }
  onDelete = (values) => {
    const {dispatch} = this.props;
    dispatch({
      type: 'information/ondelete',
      payload: values,
    }).then(res => {
      const {dispatch} = this.props;
      dispatch({
          type: 'information/test',
        },
      );
    });
  };


  render() {
    console.log(this.props);
    const {data} = this.props;
    const{passwordgetlist} = this.props

    return (

      <TableBordered arr={data} passwordgetlist={passwordgetlist} onChildEvent={this.handleChildEvent}
                     removeItem={this.removeItem}
      />
// removeItem={this.removeItem}
    );
  }
}

export default Information;
