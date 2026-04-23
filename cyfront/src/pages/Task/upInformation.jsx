// // import React from 'react';
// // import { Button, Modal, Form, Input, Upload } from 'antd';
// // import {uploadData} from "@/services/upload";
// // import {InboxOutlined} from "@ant-design/icons";
// //
// // const ExampleForm = () => {
// //   const [form] = Form.useForm();
// //   const [visible, setVisible] = React.useState(false);
// //
// //   const showModal = () => {
// //     setVisible(true);
// //   };
// //
// //   const handleOk = () => {
// //     form.validateFields()
// //       .then(values => {
// //         uploadInfo(values.name, values.location, values.upload.fileList[0].originFileObj);
// //       })
// //       .catch(info => {
// //         console.log('Validate Failed:', info);
// //       });
// //   };
// //
// //   const handleCancel = () => {
// //     form.resetFields();
// //     setVisible(false);
// //   };
// //
// //   // const uploadInfo = async (name, location, file) => {
// //   //   try {
// //   //     //const response = await uploadData(name, location, file);
// //   //     await uploadData(name, location, file);
// //   //     // 处理响应
// //   //     setVisible(false); // 上传成功后关闭模态框
// //   //   } catch (error) {
// //   //     console.error('Error:', error);
// //   //   }
// //   // };
// //   const uploadInfo = (name, location, file) => {
// //     uploadData(name, location, file)
// //       .then(response => {
// //         // 处理响应
// //         setVisible(false); // 上传成功后关闭模态框
// //       })
// //       .catch(error => {
// //         console.error('Error:', error);
// //       });
// //   };
// //
// //   return (
// //     <div>
// //       <Button type="primary" onClick={showModal}>
// //         添加
// //       </Button>
// //       <Modal
// //         title="添加信息"
// //         visible={visible}
// //         onOk={handleOk}
// //         onCancel={handleCancel}
// //       >
// //         <Form form={form} onFinish={(values) => form.resetFields()}>
// //           <Form.Item
// //             name="name"
// //             label="名字"
// //             rules={[{ required: true, message: '请输入名字!' }]}
// //           >
// //             <Input placeholder="请输入名字" />
// //           </Form.Item>
// //           <Form.Item
// //             name="location"
// //             label="地点"
// //             rules={[{ required: true, message: '请输入地点!' }]}
// //           >
// //             <Input placeholder="请输入地点" />
// //           </Form.Item>
// //           <Form.Item name="upload" label="上传图片">
// //             <Upload.Dragger
// //               name="image"
// //               listType="text"
// //               beforeUpload={() => false}
// //               onChange={({ file }) => {
// //                 form.setFieldsValue({
// //                   upload: { fileList: [file] },
// //                 });
// //               }}
// //             >
// //               <p className="ant-upload-drag-icon">
// //                 <InboxOutlined />
// //               </p>
// //               <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
// //             </Upload.Dragger>
// //           </Form.Item>
// //         </Form>
// //       </Modal>
// //     </div>
// //   );
// // };
// //
// // export default ExampleForm;
//
//
// //
// // import React, { useState } from 'react';
// // import { Form, Input, Button, Upload, message } from 'antd';
// // import {addUser} from "@/services/upload";
// //
// //
// // const AddUserForm = () => {
// //   const [form] = Form.useForm();
// //   const [loading, setLoading] = useState(false);
// //
// //
// //   const onFinish = async (values) => {
// //     setLoading(true);
// //     try {
// //       const response = await addUser(values.name, values.address, values.image.fileList[0].originFileObj);
// //       message.success(response.message);
// //       form.resetFields();
// //     } catch (error) {
// //       message.error('添加用户失败，请重试！');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };
// //
// //   const normFile = (e) => {
// //     if (Array.isArray(e)) {
// //       return e;
// //     }
// //     return e && e.fileList;
// //   };
// //
// //   return (
// //     <Form form={form} name="add_user" onFinish={onFinish}>
// //       <Form.Item
// //         name="name"
// //         rules={[{ required: true, message: '请输入姓名!' }]}
// //       >
// //         <Input placeholder="姓名" />
// //       </Form.Item>
// //       <Form.Item
// //         name="address"
// //         rules={[{ required: true, message: '请输入地址!' }]}
// //       >
// //         <Input placeholder="地址" />
// //       </Form.Item>
// //       <Form.Item name="image">
// //         <Upload.Dragger
// //           name="image"
// //           accept="image/*"
// //           onChange={normFile}
// //           beforeUpload={() => false} // 禁止直接上传，使用自定义的上传逻辑
// //           rules={[{ required: true, message: '请选择图片!' }]}
// //         >
// //           <p className="ant-upload-drag-icon">
// //             <i className="fas fa-cloud-upload" />
// //           </p>
// //           <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
// //         </Upload.Dragger>
// //       </Form.Item>
// //       <Form.Item>
// //         <Button type="primary" htmlType="submit" loading={loading}>
// //           添加
// //         </Button>
// //       </Form.Item>
// //     </Form>
// //   );
// // };
// //
// // export default AddUserForm;
//
//
// import React, { useState } from 'react';
// import { Form, Input, Button, Upload, Modal, message } from 'antd';
// import { addUser } from "@/services/upload";
//
// const AddUserModal = () => {
//   const [form] = Form.useForm();
//   const [loading, setLoading] = useState(false);
//   const [isModalVisible, setIsModalVisible] = useState(false);
//
//   // 定义模态框的标题
//   const modalTitle = "添加用户";
//
//   // 定义模态框的可见性切换函数
//   const showModal = () => {
//     setIsModalVisible(true);
//   };
//
//   const handleOk = () => {
//     form.validateFields()
//       .then(values => {
//         form.resetFields(); // 重置表单字段
//         setIsModalVisible(false); // 关闭模态框
//       })
//       .catch(info => {
//         console.log('Validate Failed:', info);
//       });
//   };
//
//   const handleCancel = () => {
//     setIsModalVisible(false);
//     form.resetFields(); // 重置表单字段
//   };
//
//   const onFinish = async (values) => {
//     setLoading(true);
//     try {
//       const response = await addUser(values.name, values.address, values.image.fileList[0].originFileObj);
//       message.success(response.message);
//       form.resetFields();
//       handleCancel();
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
//     <div>
//       <Button type="primary" onClick={showModal}>
//         添加
//       </Button>
//       <Modal title={modalTitle} visible={isModalVisible} onOk={handleOk} onCancel={handleCancel}>
//         <Form form={form} name="add_user" onFinish={onFinish}>
//           {/* ...表单项目 */}
//           <Form.Item
//             name="name"
//             rules={[{ required: true, message: '请输入姓名!' }]}
//           >
//             <Input placeholder="姓名" />
//           </Form.Item>
//           <Form.Item
//             name="address"
//             rules={[{ required: true, message: '请输入地址!' }]}
//           >
//             <Input placeholder="地址" />
//           </Form.Item>
//           <Form.Item name="image">
//             <Upload.Dragger
//               name="image"
//               accept="image/*"
//               onChange={normFile}
//               beforeUpload={() => false} // 禁止直接上传，使用自定义的上传逻辑
//               rules={[{ required: true, message: '请选择图片!' }]}
//             >
//               <p className="ant-upload-drag-icon">
//                 <i className="fas fa-cloud-upload" />
//               </p>
//               <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
//             </Upload.Dragger>
//           </Form.Item>
//           <Form.Item>
//             <Button type="primary" htmlType="submit" loading={loading}>
//               添加
//             </Button>
//           </Form.Item>
//         </Form>
//       </Modal>
//     </div>
//   );
// };
//
// export default AddUserModal;
