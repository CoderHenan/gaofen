import React, {useState, Component} from 'react';
import styles from './linye.less';
import {
  Form, Button, Input, Select, DatePicker, Cascader, Modal
} from 'antd'
import {connect} from 'dva';

const tailLayout = {
  wrapperCol: {
    offset: 3,
    span: 16,
  },
};

//整体方法，表单组件集成
const FormSizeDemo = ({visible, onCreate, onCancel, props, dispatch}) => {
  const [form] = Form.useForm();
  const [componentSize, setComponentSize] = useState('default');
  const onFormLayoutChange = ({size}) => {
    setComponentSize(size);
  };
  const onOk = () => {
    form
      .validateFields()//验证表单
      .then((values) => {
        form.resetFields();//重置表单
        onCreate(values, dispatch);//执行新增操作
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
      });
  };

  return (
    <>
      <Modal
        visible={visible}
        title="新建表单"
        okText="创建"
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
          // onFinish={handleSubmit}
          form={form}
        >
          <Form.Item label="侧摆角（°）" name="side_s_a">
            <Input/>
          </Form.Item>
          <Form.Item label="云量（%）" name="cloud_c">
            <Input/>
          </Form.Item>
          <Form.Item label="轨道圈号" name="track_c_n">
            <Input/>
          </Form.Item>
          <Form.Item label="产品类型" name="product_t">
            <Select placeholder="请选择产品类型">
              <Select.Option value="原始影像">原始影像</Select.Option>
              <Select.Option value="成果影像">成果影像</Select.Option>
              <Select.Option value="信息产品">信息产品</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="卫星（传感器）" name="satellite">
            <Cascader placeholder="请选择卫星（传感器）"
                      options={[
                        {
                          value: 'GF1',
                          label: 'GF1',
                          children: [
                            {
                              value: 'PMS1',
                              label: 'PMS1',
                            },
                            {
                              value: 'PMS2',
                              label: 'PMS2',
                            },
                            {
                              value: 'WFV1',
                              label: 'WFV1',
                            },
                            {
                              value: 'WFV2',
                              label: 'WFV2',
                            },
                            {
                              value: 'WFV3',
                              label: 'WFV3',
                            },
                            {
                              value: 'WFV4',
                              label: 'WFV4',
                            },
                          ],
                        },
                        {
                          value: 'GF2',
                          label: 'GF2',
                          children: [
                            {
                              value: 'PMS1',
                              label: 'PMS1',
                            },
                            {
                              value: 'PMS2',
                              label: 'PMS2',
                            },
                          ]
                        },
                        {
                          value: 'GF3',
                          label: 'GF3',
                          children: [
                            {
                              value: 'SAR',
                              label: 'SAR',
                            },
                          ],
                        },
                        {
                          value: 'GF4',
                          label: 'GF4',
                          children: [
                            {
                              value: 'B1',
                              label: 'B1',
                            },
                            {
                              value: 'B3',
                              label: 'B3',
                            },
                            {
                              value: 'IRS',
                              label: 'IRS',
                            },
                            {
                              value: 'PMI',
                              label: 'PMI',
                            },
                            {
                              value: 'PMS',
                              label: 'PMS',
                            },
                          ],
                        },
                        {
                          value: 'GF5',
                          label: 'GF5',
                          children: [
                            {
                              value: 'AHSI',
                              label: 'AHSI',
                            },
                            {
                              value: 'VIMS',
                              label: 'VIMS',
                            },
                          ],
                        },
                        {
                          value: 'GF6',
                          label: 'GF6',
                          children: [
                            {
                              value: 'PMS',
                              label: 'PMS',
                            },
                            {
                              value: 'WFV',
                              label: 'WFV',
                            },
                          ],
                        },
                        {
                          value: 'GF7',
                          label: 'GF7',
                          children: [
                            {
                              value: 'BWD',
                              label: 'BWD',
                            },
                            {
                              value: 'DLC',
                              label: 'DLC',
                            },
                          ],
                        },
                        {
                          value: 'TripleSat Constellation',
                          label: 'TripleSat Constellation',
                          children: [
                            {
                              value: 'PMS',
                              label: 'PMS',
                            },
                          ],
                        },
                        {
                          value: 'TripleSat Constellation-4',
                          label: 'TripleSat Constellation-4',
                          children: [
                            {
                              value: 'PMS',
                              label: 'PMS',
                            },
                          ],
                        },
                      ]}
            />
          </Form.Item>
          <Form.Item label="输入日期" name="date">
            <DatePicker/>
          </Form.Item>
          <Form.Item {...tailLayout}>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

@connect(({linye}) => ({
  ...linye,
}))
class Bar extends Component {

  state = {
    visible: false,
  }

  render() {
    const {dispatch} = this.props;
    const onCreate = (values, dispatch) => {
      console.log("3333333");
      dispatch({
        type: 'linye/test',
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
      <div>
        <div>
          <Button
            type="primary"
            onClick={onClick}
          >
            新建
          </Button>
        </div>
        <div>
          <FormSizeDemo
            onCreate={onCreate}
            visible={this.state.visible}
            onCancel={onCancel}
            {...this.props}
            {...dispatch}
          />
        </div>
      </div>
    );
  }
}

export default Bar;

