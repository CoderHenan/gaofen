// components/AddModal.jsx
import React from 'react';
import { Modal, Form, Input, Button } from 'antd';
import { useState } from 'react';

const AddModal = ({ visible, onCancel, onOk }) => {
  const [form] = Form.useForm();

  const handleFormSubmit = () => {
    form.validateFields()
      .then(values => {
        // 调用服务层的上传方法
        onOk(values);
      })
      .catch(info => {
        console.log('Validate Failed:', info);
      });
  };

  return (
    <Modal
      title="添加信息"
      visible={visible}
      onOk={handleFormSubmit}
      onCancel={onCancel}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="名称"
          rules={[{ required: true, message: '请输入名称!' }]}
        >
          <Input placeholder="请输入名称" />
        </Form.Item>
        <Form.Item
          name="location"
          label="地点"
          rules={[{ required: true, message: '请输入地点!' }]}
        >
          <Input placeholder="请输入地点" />
        </Form.Item>
        {/* 这里可以添加图片上传组件，或者使用Input等其他组件 */}
      </Form>
    </Modal>
  );
};

export default AddModal;
