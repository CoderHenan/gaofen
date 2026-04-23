
import React, {PureComponent, useState} from 'react';
import {connect} from 'dva';

import TableBordered from "../data/TableBordered/data";

@connect(({homechart}) => ({
  ...homechart,
}))

class Homechart extends PureComponent {
  // 连接models层
  componentDidMount() {   // componentDidMount，（装载完成），在render之后调用(请求数据)
    console.log(this.props);
    const {dispatch} = this.props;
    dispatch({
        type: 'homechart/test',
      },
    );
    // dispatch({
    //     type: 'getdigital/getdigital1',
    //   },
    // );
    console.log(this.childRef);
  }

  handleChildEvent = (ref) => {
    // 将子组件的实例存到 this.childRef 中, 这样整个父组件就能拿到
    this.childRef = ref
  }

  test = () => {
    const {dispatch} = this.props;
    dispatch({
       type: 'homechart/test',
      },
    );
  }


  render() {
    const {data} = this.props;
    const {data1} = this.props;
    const {data2} = this.props;
    const {data4} = this.props;

    console.log(data)
    console.log(data1)
     console.log(data2)
    console.log(data4)


    return (

        <TableBordered  arr={data} arr1={data1} arr2={data2} arr4={data4} onChildEvent={this.handleChildEvent} />

    );
  }
}

export default Homechart;
