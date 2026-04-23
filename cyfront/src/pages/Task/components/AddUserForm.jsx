// import React, { useState } from 'react';
// import { Form, Input, Button, Upload, message } from 'antd';
// import { addUser } from "@/services/upload";
//
// const AddUserForm = () => {
//   const [form] = Form.useForm();
//   const [loading, setLoading] = useState(false);
//
//   const onFinish = async (values) => {
//     setLoading(true);
//     try {
//       const response = await addUser(values.name, values.address, values.image.fileList[0].originFileObj);
//       message.success(response.message);
//       form.resetFields();
//     } catch (error) {
//       message.error('添加用户失败，请重试！');
//     } finally {
//       setLoading(false);
//     }
//   };
//
//   const normFile = (e) => {
//     if (Array.isArray(e)) {
//       return e;
//     }
//     return e && e.fileList;
//   };
//
//   return (
//     <Form form={form} name="add_user" onFinish={onFinish}>
//       <Form.Item
//         name="name"
//         rules={[{ required: true, message: '请输入姓名!' }]}
//       >
//         <Input placeholder="姓名" />
//       </Form.Item>
//       <Form.Item
//         name="address"
//         rules={[{ required: true, message: '请输入地址!' }]}
//       >
//         <Input placeholder="地址" />
//       </Form.Item>
//       <Form.Item name="image">
//         <Upload.Dragger
//           name="image"
//           accept="image/*"
//           onChange={normFile}
//           beforeUpload={() => false} // 禁止直接上传，使用自定义的上传逻辑
//           rules={[{ required: true, message: '请选择图片!' }]}
//         >
//           <p className="ant-upload-drag-icon">
//             <i className="fas fa-cloud-upload" />
//           </p>
//           <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
//         </Upload.Dragger>
//       </Form.Item>
//       <Form.Item>
//         <Button type="primary" htmlType="submit" loading={loading}>
//           添加
//         </Button>
//       </Form.Item>
//     </Form>
//   );
// };
//
// export default AddUserForm;

import React, { useState } from 'react';
import { Form, Input, Button, Upload, Modal, message } from 'antd';
import { addUser } from "@/services/service1/upload";
import styles from '../style.less';

const AddUserModal = ({ onAddUserSuccess }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // 定义模态框的标题
  const modalTitle = "添加";

  // 定义模态框的可见性切换函数
  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = () => {
    form.validateFields()
      .then(values => {
        form.resetFields(); // 重置表单字段
        setIsModalVisible(false); // 关闭模态框
      })
      .catch(info => {
        console.log('Validate Failed:', info);
      });
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields(); // 重置表单字段
  };

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const response = await addUser(values.name, values.address, values.image.fileList[0].originFileObj);
      message.success(response.message);
      form.resetFields();
      handleCancel();
      // 添加用户成功后，调用onAddUserSuccess回调函数
      if (onAddUserSuccess) {
        await onAddUserSuccess();
      }
    } catch (error) {
      message.error('添加用户失败，请重试！');
    } finally {
      setLoading(false);
    }
  };

  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e && e.fileList;
  };

  return (
    <div>
      <Button type="primary" onClick={showModal}>
        添加
      </Button>
      <Modal
        title={modalTitle}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null} // 设置footer为null来隐藏默认按钮
      >
        <Form form={form} name="add_user" onFinish={onFinish}>
          {/* ...表单项目 */}
          <Form.Item
            name="name"
            rules={[{ required: true, message: '请输入名称!' }]}
          >
            <Input placeholder="名称" />
          </Form.Item>
          <Form.Item
            name="address"
            rules={[{ required: true, message: '请输入地址!' }]}
          >
            <Input placeholder="地址" />
          </Form.Item>
          <Form.Item name="image">
            <Upload.Dragger
              name="image"
              accept="image/*"
              onChange={normFile}
              beforeUpload={() => false} // 禁止直接上传，使用自定义的上传逻辑
              rules={[{ required: true, message: '请选择图片!' }]}
            >
              <p className="ant-upload-drag-icon">
                <i className="fas fa-cloud-upload" />
              </p>
              <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
            </Upload.Dragger>
          </Form.Item>
          <Form.Item>
            <div className={styles.container}>
              <Button type="primary" htmlType="submit" loading={loading}>
                添加
              </Button>
            </div>
            {/*<Button type="primary" htmlType="submit" loading={loading}>*/}
            {/*  添加*/}
            {/*</Button>*/}
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AddUserModal;

