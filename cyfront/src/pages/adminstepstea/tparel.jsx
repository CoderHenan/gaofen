import React, {PureComponent, useState} from 'react';
import {PageHeaderWrapper} from '@ant-design/pro-layout';
import {connect} from 'dva';
import {Cascader, DatePicker, Form, Input, Modal, Select} from "antd";
import TableBordered from './TableBordered/tparel';

@connect(({tparel}) => ({
  ...tparel,
}))

class Tparel extends PureComponent {
  // 连接models层
  componentDidMount() {   // componentDidMount，（装载完成），在render之后调用(请求数据)
    console.log(this.props);
    const {dispatch} = this.props;
    dispatch({
        type: 'tparel/test',
      },
    );
     dispatch({
        type: 'tparel/test2',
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
        type: 'tparel/test',
      },
    );
  }
  test2 = () => {
    const {dispatch} = this.props;
    dispatch({
        type: 'tparel/test2',
      },
    );
  }
// removeItem = (row) => {
//     Modal.confirm({
//       title: '删除内容',
//       content: `确定删除${row.parelcodeid}吗？`,
//        onOk = {
//      const {dispatch} = this.props;
//     dispatch({
//       type: 'tparel/ondelete',
//       payload: values,
//     }).then(res => {
//       const {dispatch} = this.props;
//       dispatch({
//           type: 'tparel/test',
//         },
//       );
//     });
//     });
//
//   }

//
// removeItem = (row) => {
//     Modal.confirm({
//       title: '警告',
//       content: `确定删除地块编码为‘${row.parelcodeid}'的茶田吗？`,
//
//         okText:"确定",
//       cancelText:'取消',
//       onOk: this.onOk(row),
//
//     }
//
//     );
//
//   }
//
//     onOk = (values) => {
//     this.onDelete(values);//执行删除操作
//   }
//   onDelete = (values) => {
//     console.log(7777)
//     const {dispatch} = this.props;
//     dispatch({
//       type: 'tparel/ondelete',
//       payload: values,
//     }).
//     then(res => {
//       const {dispatch} = this.props;
//       dispatch({
//           type: 'tparel/test',
//         },
//       );
//     });
//   };

// handleClickDel = (productId) => {
//     const del = this.props.delete
//     Modal.confirm({
//       title: '警告',
//       content: '你确认要删除id为' + productId + '的产品吗',
//       onOk() {
//         return new Promise((resolve, reject) => {
//           del(productId)
//           message.success('删除成功')
//           resolve()
//         }).catch(() => console.log('Oops errors!'));
//       },
//     });
//   }





  render() {
    console.log(this.props);
    const {data} = this.props;
    const {data1} = this.props;



    return (

        <TableBordered  arr={data} arr1={data1} onChildEvent={this.handleChildEvent}
                       />
// removeItem={this.removeItem}
    );
  }
}

export default Tparel;
