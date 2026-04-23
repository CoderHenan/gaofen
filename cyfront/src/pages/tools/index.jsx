import React, {useState, Component} from 'react';
import {
  Form, Button, Input, Select, DatePicker, Cascader, Modal, Col, Row, Radio, Space
} from 'antd'

import {ProFormDigit, ProFormItem} from "@ant-design/pro-form";
import {Option} from "antd/es/mentions";

const tailLayout = {
  wrapperCol: {
    offset: 3,
    span: 16,
  },
};
var ttareavalue,unitvalue;
//整体方法，表单组件集成
const FormSizeDemo = ({}) => {
  const [form] = Form.useForm();
  const [componentSize, setComponentSize] = useState('default');
  const [unitDisabled, setUnitDisabled] = useState(false); // b是否禁用
  const [ttareaDisabled, setTtareaDisabled] = useState(true); // b是否禁用
  const [finalDisabled, setFinalDisabled] = useState(true); // b是否禁用
  const [transvalue,setTransvalue] = useState()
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
      <Form
        labelCol={{
          span: 5,
        }}
        wrapperCol={{
          span: 20,
        }}
        layout="horizontal"
        initialValues={{
          size: componentSize,
        }}
        onValuesChange={onFormLayoutChange}
        size={componentSize}

        form={form}
      >

        <ProFormItem
          label="茶田面积">
          <Input.Group
            compact
            width={1000}
          >
            <Form.Item
              name={['ttarea', 'unit']}
              rules={[
                {
                  required: true,
                  message: '请选择面积单位',
                },

                () => ({
                  validator(_, unit, callback) {
                    unitvalue = unit
                    if (!unitvalue) {
                      callback(new Error("请选择面积单位"));

                    } else {
                      callback(setTtareaDisabled(false));
                    }
                  },
                }),
              ]}
            >
              <Select
                disabled={unitDisabled}
                style={{width: 140}}
                placeholder="请选择面积单位">
                <Option value="平方米">平方米</Option>
                <Option value="亩">亩</Option>
              </Select>
            </Form.Item>
            <Form.Item
              name={['ttarea', 'ttarea']}
              rules={[
                () => ({
                  validator(_, ttarea, callback) {
                   ttareavalue = ttarea
                      if (!ttareavalue) {
                        callback(new Error('请输入茶田面积'));
                      } else {
                        callback();

                      }
                  },
                }),
              ]}

            >
              <ProFormDigit
                disabled={ttareaDisabled}
                validateTrigger="onBlur"
              >
              </ProFormDigit>
            </Form.Item>
            <Form.Item>
              <Space
                size={"middle"}>
                <Button
                  type="primary"
                  onClick={() => {
                    setFinalDisabled(false)
                    if (unitvalue ==='平方米'){
                      const trans = (ttareavalue * 0.0015).toFixed(4)
                      const tran = trans +' 亩'
                      setTransvalue(tran)
                    }
                    if(unitvalue==='亩'){
                      const trans = (ttareavalue * 666.6).toFixed(2)
                      const tran = trans +' 平方米'
                      setTransvalue(tran)
                    }
                  }
                    }
                >
                  单位换算
                </Button>
              </Space>
            </Form.Item>
            <Form.Item>
              <Form.Item
                // initialValue={transvalue}

              >

                <Input
                  // onChange={() => this.getData()}
                  value = {transvalue}
                  disabled={finalDisabled}/>

              </Form.Item>
            </Form.Item>
          </Input.Group>
        </ProFormItem>

      </Form>

    </>
  );
};

class Bar extends Component {

  render() {
    return (
      <div>
        <div>
          <FormSizeDemo
          />
        </div>
      </div>
    );
  }
}

export default Bar;
