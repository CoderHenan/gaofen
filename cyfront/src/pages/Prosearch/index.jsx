import React, {useState, useEffect,useRef,Component} from 'react';
import { ProTable } from '@ant-design/pro-components';
import {PageContainer} from '@ant-design/pro-layout';
import {PlusOutlined, UploadOutlined} from '@ant-design/icons';
import {Button, Alert, Modal, Form, Input, Select, message, Card, Upload} from 'antd';
import {connect} from 'dva';
import ProForm, { ProFormText,ProFormSelect,ProFormDatePicker } from "@ant-design/pro-form";
import {Link, request} from "umi";
import {proadd,getProLists,prodelete,proquery,todoedit} from '@/services/prosearch'
import * as G2 from '@antv/g2';

// 添加数据
// const DataAdd = (props) => {
//   let [isModalVisible, setIsModalVisible] = useState(false);
//   const onClick = () => {
//     console.log("click!")
//     setIsModalVisible(true);
//   };
//   const handleCancel = () => {
//     setIsModalVisible(false);
//   };
//       const handleRemove = (file) => {
//       const index = fileList.indexOf(file);
//       let newFileList = fileList.slice();
//       newFileList.splice(index - 1, 1);
//       return {
//         fileList: newFileList,
//         fileName: [],
//       }
//     };
//   const avatarBeforeUpload = file => {
//     let fileType = file.name.split('.');
//     const fileExt = fileType[fileType.length - 1];
//     if (['zip', 'rar', 'jpg', 'png', 'pdf', 'tiff'].indexOf(fileExt.toLowerCase()) < 0) { // 注意添加了.toLowerCase()来确保大小写不敏感
//       file.status = 'error';
//       message.error('仅支持文件格式：.rar、.zip、.jpg、.png、.pdf、.tiff格式附件!');
//       message.error(`${file.name} 文件上传失败.`);
//       // 注意这里不能使用 this.setState，因为这不是一个类组件，而是函数组件
//       // 如果你原本意图是更新状态以显示错误信息，那么这部分逻辑需要调整为使用useState
//       return false;
//     }
//     return true; // 确保其他检查未失败时返回true
//   };
//   // The rest of your code remains unchanged
//   const [fileList, setFileList] = useState([]);
//   const onChange = ({fileList: newFileList}) => {
//     setFileList(newFileList);
//   };
//   const onPreview = async (file) => {
//     console.log('Your upload file:', file);
//     let src = file.url;
//     console.log('Your upload file:', file.type);
//     if (file.type === "image/png" || file.type === "image/jpeg") {
//       if (!src) {
//         src = await new Promise((resolve) => {
//           const reader = new FileReader();
//           reader.readAsDataURL(file.originFileObj);
//           reader.onload = () => resolve(reader.result);
//         });
//       }
//       const image = new Image();
//       image.src = src;
//       const imgWindow = window.open(src);
//       imgWindow?.document.write(image.outerHTML);
//     }
//     if (file.type === "application/pdf") {
//       const reader = new FileReader();
//       reader.readAsDataURL(file.originFileObj);
//       reader.onload = function () {
//         const url = URL.createObjectURL(file.originFileObj);
//         window.open(url);
//       };
//     }
//   };
//   const handleDownload = (file) => {
//     if (file.type === "image/png" || file.type === "image/jpeg" || file.type === "application/pdf") {
//       const reader = new FileReader();
//       reader.readAsDataURL(file.originFileObj);
//       reader.onload = function () {
//         const url = URL.createObjectURL(file.originFileObj);
//         window.open(url);
//       };
//     } else {
//       const reader = new FileReader();
//       reader.readAsDataURL(file.originFileObj);
//       reader.onload = function () {
//         const url = URL.createObjectURL(file.originFileObj);
//         window.location.href = url;
//       };
//     }
//   };
//   const validator = (_, file, callback) => {
//     if (fileList.length === 0) {
//       callback(new Error("请选择需要上传的附件"));
//     } else {
//       callback();
//     }
//   };
//   const handleForm = async (value) => {
//     //检查是否添加成功。
//     const res = await proadd(value)
//     console.log("wentichuzainanie")
//     console.log(res)
//
//     if (res === 'sur_name','sur_area') {
//       //刷新todoList
//       props.dispatch({
//         type: 'prosearch/getProList',
//         payload: null,
//       })
//       message.success("添加成功！")//前后不要有空行
//     } else {
//       message.error("添加失败！")
//     }
//   }
//
//   return(
//     <>
//       <div>
//         {/*<div align="right">*/}
//           <Button type="primary" key="primary" onClick={onClick}>
//             <PlusOutlined /> 新建
//           </Button>
//         {/*</div>*/}
//       <Modal title="添加项目进度" visible={isModalVisible} onCancel={handleCancel} footer={null}>
//           <ProForm onFinish={(values) => { handleForm(values) }}>
//             <ProFormText
//               name="name"
//               label="名称"
//             />
//             <ProFormText
//               name="area"
//               label="地区"
//             />
//             <ProFormSelect
//               name="type"
//               label="类型"
//               options={[
//                 {
//                   label: '历史文化名城',
//                 },
//                 {
//                   label: '历史文化名镇',
//                 },
//                 {
//                   label: '传统村落',
//                 },
//                 {
//                   label: '历史文化街区',
//                 },
//                 {
//                   label: '文物保护单位',
//                 },
//                 {
//                   label: '未定级不可移动文物',
//                 },
//                 {
//                   label: '历史建筑',
//                 },
//               ]}
//             />
//             <ProFormText
//               name="batch"
//               label="公布批次"
//             />
//             <ProFormDatePicker
//               name="createdAt"
//               label="添加时间"
//               width="xl"
//             />
//             <ProFormSelect
//               name="instatus"
//               label="调查状态"
//               options={[
//                 {
//                   label: '完成',
//                   value: '1',
//                 },
//                 {
//                   label: '待办',
//                   value: '0',
//                 },
//               ]}
//             />
//               <Form.Item
//                 name='avatar'
//                 width="400"
//                 // required
//                 valuePropName="fileList"
//                 rules={[
//                   {
//                     validator: validator
//                   }
//                 ]}
//               >
//                 <Upload
//                   name='avatar'
//                   maxCount={1}
//                   action='/api/upload_handle/'
//                   enctype='multipart/form-data'
//                   method="post"
//                   type="file"
//
//                   // listType="picture"
//                   accept='.rar,.zip,.jpg,.png,.pdf,'
//                   beforeUpload={avatarBeforeUpload}
//                   fileList={fileList}
//                   onChange={onChange}
//                   onPreview={onPreview}
//                   onDownload={handleDownload}
//                   onRemove={handleRemove}
//                   showUploadList={
//                     {showRemoveIcon: true, showDownloadIcon: true, showPreviewIcon: true}
//                   }
//                 >
//                   <Button type="file" name="avatar" icon={<UploadOutlined/>}>上传附件</Button>
//                 </Upload>
//                 <div style={{color: 'red'}}>支持上传附件类型：jpg，png，pdf，zip，rar,tiff,仅支持单文件上传，多文件上传请选择压缩文件</div>
//
//               </Form.Item>
//           </ProForm>
//       </Modal>
//
//       </div>
//     </>
//   )
// };

//查询操作
const Datasearch = (props) => {
  const [form] = Form.useForm();
  const [componentSize, setComponentSize] = useState('default');

  const onFormLayoutChange = ({ size }) => {
    setComponentSize(size);
  };

  const handleSearch = values => {
    console.log(values);
    console.log(props);
    props.dispatch({
      type: 'prosearch/searchdate1',
      payload: values,
    });
  };

  // const handleExport = () => {
  //   // 执行导出数据的操作
  //   // 可以通过 props.dispatch 或其他方式调用后端接口来触发导出操作
  //   console.log('导出数据');
  // };

  return (
    <>
      <Card>
        <Form
          layout={"inline"}
          onValuesChange={onFormLayoutChange}
          size={componentSize}
          onFinish={handleSearch}
          form={form}
        >
          <Form.Item
            label="请输入查询条件"
            name="search"
          >
            <Input placeholder="请输入需要查询的名称" allowClear />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              查询
            </Button>
          </Form.Item>
          {/*<Form.Item>*/}
          {/*  <Button type="primary" onClick={handleExport}>*/}
          {/*    导出数据*/}
          {/*  </Button>*/}
          {/*</Form.Item>*/}
        </Form>
      </Card>
    </>
  );
};

const onChange = (e) => {
  console.log(e);
};

@connect(({prosearch, loading }) => ({
  prosearch,
  loading: loading.models.prosearch,
}))
@connect(({ proadd, loading }) => ({
  proadd,
  loading: loading.models.proadd,
}))
class Prosearch extends Component {

  componentDidMount() {
    const { dispatch } = this.props;
    dispatch({
      type: 'prosearch/getProList',
    });
  }

  render() {
    const status = [
      <Alert message="待办" type="info" showIcon />,
      <Alert message="完成" type="success" showIcon />,
    ]
    const valueEnum = {
      0: 'todo',
      1: 'finish',
    };
    const columns = [
      {
      title: 'ID',
      dataIndex: 'sur_id',
      width: 80,
      },{
      title: '名称',
      dataIndex: 'sur_name',
      width: 150,
      }, {
      title: '地区',
      dataIndex: 'sur_area',
      width: 150,
      }, {
      title: '类型',
      dataIndex: 'sur_type',
      width: 120,
      },{
      title: '公布批次',
      dataIndex: 'sur_batch',
      width: 100,
      },{
      title: '公布时间',
      width: 100,
      dataIndex: 'sur_createdAt',
      hideInSearch: true,
      valueType: 'date',
      sorter: (a, b) => {
        // 将字符串日期转换为 Date 对象
        const dateA = new Date(a.sur_createdAt);
        const dateB = new Date(b.sur_createdAt);
        // 比较两个日期对象
        return dateA - dateB;
      }},{
      title: '调查状态',
      dataIndex: 'sur_instatus',
      width: 150,
      hideInSearch: true,
      render: (_, record) => status[record.sur_instatus], //record拿到表单数据
      filters: true,
      onFilter: true,
      valueType: 'select',
      valueEnum: {
        0: { text: '待办', status: 'todo' },
        1: { text: '完成', status: 'finish' },
      },},{
        title: '获取影像',
        dataIndex: 'sur_avatar',
        width: 80,
        render: (_,record) => [
            <a href={'http://127.0.0.1:8000/media/'+record.sur_avatar}style={{width:'50%'}}>点击下载</a>
           // <Link  to={'http://127.0.0.1:9080/media/'+record.avatar}style={{width:'50%'}}>图片预览</Link>
        ]
      },
      // {
      //   title: '修改状态',
      //   hideInSearch: true,
      //   width: 50,
      //   render: (_, record) => {
      //     let editOperation = [];
      //     if (record.sur_instatus !== 0) {
      //       editOperation.push(<a onClick={() => changeStatus(record.sur_id, 0)} key={0}>待办</a>);
      //     }
      //
      //     if (record.sur_instatus !== 1) {
      //       editOperation.push(<a onClick={() => changeStatus(record.sur_id, 1)} key={1}>完成</a>);
      //     }
      //     return editOperation; // 直接返回editOperation数组
      //   },
      // },
      // {
      //   title: '操作',
      //   dataIndex: 'operation',
      //   width: 60,
      //   fixed: 'right',
      //   align: 'center',
      //   hideInSearch: true,
      //   //render: (_, record) => status[record.id] //record拿到表单数据id
      //   render: (_, record) => [
      //     <div>
      //       {/*<a onClick={() => handleDownload(record.id)} style={{ color: 'red' }}>下载</a>&nbsp;&nbsp;&nbsp;*/}
      //       <a onClick={() => deleteId(record.sur_id)} style={{ color: 'red' }}>删除</a>
      //     </div>
      //
      //   ]
      // },
    ]

    const { prosearch: { ProList } } = this.props;
    const dataSource = ProList.content;
    // const deleteId = async (id) => {
    //   const res = await prodelete(id);
    //   if (res.code ===1) {
    //     this.props.dispatch({
    //       type: 'prosearch/getProList',
    //       payload: null,
    //     })
    //     message.success("删除成功")
    //   } else {
    //     message.error("删除失败")
    //   }
    // }
    //修改状态
    const changeStatus = async (id, instatus) => {
       //调用service中的方法，修改状态
      const value = {id,instatus}
      const res = await todoedit({ value })
      if (res.state === 1) {
          //刷新todoList
        this.props.dispatch({
          type: 'prosearch/getProList',
          payload: null,
        })
        message.success("修改成功！")//前后不要有空行
        } else {
        message.error("修改失败！")
        }
    }


    return (
      <PageContainer>
        {/*<div>*/}
        {/*  /!*这是新增组件*!/*/}
        {/*  <DataAdd {...this.props}/>*/}
        {/*</div>*/}
        <div>
          {/*这是查询组件*/}
          <Datasearch {...this.props}/>
        </div>
        {/*<div>*/}
        {/*  /!*这是删除组件*!/*/}
        {/*  <BarChart  {...this.props}/>*/}
        {/*</div>*/}

        <ProTable
          columns={columns}
          rowKey = "name"
          search={false}
          dateFormatter="string"
          // headerTitle="调查进度管理"
          //dataSource={this.props.todo.todoList.content}
          dataSource={dataSource}
          pagination={{
            pageSize:10,
          }}
          scroll={{
            y: 431,
          }}
          // toolBarRender={() => [
          //   <Button key="add" type="primary" onClick={() => console.log('Add button clicked')}>
          //     Add
          //   </Button>,
          // ]}
          // toolBarRender={() => [
          //   <DataAdd key="add" {...this.props} />,
          // ]}
        />

      </PageContainer>
      );
  }
}
export default Prosearch;
