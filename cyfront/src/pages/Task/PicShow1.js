// import React, { useEffect, useState } from 'react';
// import { Table } from 'antd';
// import dataGet from "@/services/dataGet";
//
// const DataList = () => {
//   const [data, setData] = useState([]);
//
//   useEffect(() => {
//     const loadData = async () => {
//       const data = await dataGet.getPicData();
//       setData(data);
//     };
//     loadData();
//   }, []);
//
//   const columns = [
//     {
//       title: 'Name',
//       dataIndex: 'name',
//       key: 'name',
//     },
//     {
//       title: 'Address',
//       dataIndex: 'address',
//       key: 'address',
//     },
//     {
//       title: 'Image',
//       key: 'image',
//       render: (text, record) => (
//         <img src={record.image} alt="Image" style={{ width: '50px', height: '50px' }} />
//       )
//     },
//   ];
//
//   return (
//     <div>
//       <h1>People List</h1>
//       <Table columns={columns} dataSource={data} />
//     </div>
//   );
// };
//
// export default DataList;
//
//


//
// import React, { useEffect, useState } from 'react';
// import { Table, Modal, Button } from 'antd';
// import dataGet from "@/services/dataGet";
// import Icon from "antd/es/icon";
//
// const DataList = () => {
//    const [data, setData] = useState([]);
//    const [visible, setVisible] = useState(false);
//    const [currentImage, setCurrentImage] = useState('');
//    const [imageScale, setImageScale] = useState(1); // 新增状态，用于控制图片的缩放比例
//
//     useEffect(() => {
//     const loadData = async () => {
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     };
//     loadData();
//   }, []);
//
//   const columns = [
//     {
//       title: 'Name',
//       dataIndex: 'name',
//       key: 'name',
//     },
//     {
//       title: 'Address',
//       dataIndex: 'address',
//       key: 'address',
//     },
//     {
//       title: 'Image',
//       key: 'image',
//       render: (text, record) => (
//         <img
//           src={record.image}
//           alt="Image"
//           style={{ width: '50px', height: '50px', cursor: 'pointer' }}
//           onClick={() => {
//             setCurrentImage(record.image);
//             setVisible(true);
//           }}
//         />
//       ),
//     },
//   ];
//
//   const handleZoomIn = () => {
//     setImageScale(imageScale + 0.1);
//   };
//
//   const handleZoomOut = () => {
//     setImageScale(Math.max(imageScale - 0.1, 0.1));
//   };
//
//   return (
//     <div>
//       <h1>People List</h1>
//       <Table columns={columns} dataSource={data} />
//       <Modal
//         title="Image Viewer"
//         visible={visible}
//         onCancel={() => setVisible(false)}
//         width="80%" // 调整模态框的宽度为80%
//         height="80%" // 设置模态框的高度为80%
//         bodyStyle={{
//           padding: '0',
//           display: 'flex',
//           alignItems: 'center', // 垂直居中
//           justifyContent: 'center', // 水平居中
//           flexDirection: 'column'
//         }}
//         footer={null} // 移除原有的底部按钮
//       >
//         {/* 图片展示区域 */}
//         <div style={{ flex: '1', overflow: 'auto', maxHeight: '100%', textAlign: 'center' }}>
//           <img
//             src={currentImage}
//             alt="Enlarged Image"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '100%',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer'
//             }}
//             onClick={(e) => e.stopPropagation()} // 防止点击图片关闭模态框
//           />
//         </div>
//
//         {/* 模态框底部的按钮组 */}
//         <div style={{
//           padding: '10px',
//           textAlign: 'center',
//           background: '#f5f5f5',
//           borderTop: '1px solid #ddd'
//         }}>
//           <Button shape="circle" icon={<Icon type="zoom-out" />} onClick={handleZoomOut} disabled={imageScale <= 0.1} style={{ marginRight: '8px' }} />
//           <Button shape="circle" icon={<Icon type="zoom-in" />} onClick={handleZoomIn} style={{ marginRight: '8px' }} />
//           <Button type="primary" onClick={() => setVisible(false)}>Close</Button>
//         </div>
//       </Modal>
//     </div>
//   );
// };
//
// export default DataList;


// import React, { useEffect, useState } from 'react';
// import { Table, Modal, Button } from 'antd';
// import dataGet from "@/services/dataGet";
// import Icon from "antd/es/icon";
//
// const DataList = () => {
//   const [data, setData] = useState([]);
//   const [visible, setVisible] = useState(false);
//   const [currentImage, setCurrentImage] = useState('');
//   const [imageScale, setImageScale] = useState(1); // 控制图片的缩放比例
//
//   useEffect(() => {
//     const loadData = async () => {
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     };
//     loadData();
//   }, []);
//
//   const columns = [
//     {
//       title: 'Name',
//       dataIndex: 'name',
//       key: 'name',
//     },
//     {
//       title: 'Address',
//       dataIndex: 'address',
//       key: 'address',
//     },
//     {
//       title: 'Image',
//       key: 'image',
//       render: (text, record) => (
//         <img
//           src={record.image}
//           alt="Image"
//           style={{ width: '50px', height: '50px', cursor: 'pointer' }}
//           onClick={() => {
//             setCurrentImage(record.image);
//             setVisible(true);
//           }}
//         />
//       ),
//     },
//   ];
//
//   const handleZoomIn = () => {
//     setImageScale(imageScale + 0.1);
//   };
//
//   const handleZoomOut = () => {
//     setImageScale(Math.max(imageScale - 0.1, 0.1));
//   };
//
//   // 当模态框取消时重置图片缩放比例
//   const handleCancel = () => {
//     setImageScale(1); // 重置缩放比例为1
//     setVisible(false); // 关闭模态框
//   };
//
//   return (
//     <div>
//       <h1>People List</h1>
//       <Table columns={columns} dataSource={data} />
//       <Modal
//         title="Image Viewer"
//         visible={visible}
//         onCancel={handleCancel} // 使用自定义的取消函数
//         width="80%"
//         height="80%"
//         bodyStyle={{
//           padding: '0',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           flexDirection: 'column'
//         }}
//         footer={null}
//       >
//         <div style={{ flex: '1', overflow: 'auto', maxHeight: '100%', textAlign: 'center' }}>
//           <img
//             src={currentImage}
//             alt="Enlarged Image"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '80vh', // 限制图片高度为视口高度的80%
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer'
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//         <div style={{
//           padding: '10px',
//           textAlign: 'center',
//           background: '#f5f5f5',
//           borderTop: '1px solid #ddd'
//         }}>
//           <Button shape="circle" icon={<Icon type="zoom-out" />} onClick={handleZoomOut} disabled={imageScale <= 1} style={{ marginRight: '8px' }} />
//           <Button shape="circle" icon={<Icon type="zoom-in" />} onClick={handleZoomIn} style={{ marginRight: '8px' }} />
//           <Button type="primary" onClick={handleCancel}>Close</Button>
//         </div>
//       </Modal>
//     </div>
//   );
// };
//
// export default DataList;




// import React, { useEffect, useState } from 'react';
// import { Table, Modal, Button, Icon } from 'antd';
// import dataGet from "@/services/dataGet";
//
// const DataList = () => {
//   const [data, setData] = useState([]);
//   const [visible, setVisible] = useState(false);
//   const [currentImage, setCurrentImage] = useState('');
//   const [imageScale, setImageScale] = useState(1); // 新增状态，用于控制图片的缩放比例
//
//   useEffect(() => {
//     const loadData = async () => {
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     };
//     loadData();
//   }, []);
//
//   const columns = [
//     // ... 其他列保持不变
//     {
//       title: 'Image',
//       key: 'image',
//       render: (text, record) => (
//         <img
//           src={record.image}
//           alt="Image"
//           style={{ width: '50px', height: '50px', cursor: 'pointer' }}
//           onClick={() => {
//             setCurrentImage(record.image);
//             setVisible(true);
//           }}
//         />
//       ),
//     },
//   ];
//
//   const handleZoomIn = () => {
//     setImageScale(imageScale + 0.1); // 放大图片
//   };
//
//   const handleZoomOut = () => {
//     setImageScale(Math.max(imageScale - 0.1, 0.1)); // 缩小图片，但最小缩放比例为0.1
//   };
//
//   return (
//     <div>
//       <h1>People List</h1>
//       <Table columns={columns} dataSource={data} />
//       <Modal
//         visible={visible}
//         footer={null}
//         onCancel={() => setVisible(false)}
//       >
//         <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
//           <img
//             src={currentImage}
//             alt="Enlarged Image"
//             style={{ width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: '80vh', transform: `scale(${imageScale})`, transformOrigin: 'center' }}
//           />
//           <div style={{ position: 'absolute', bottom: 10, right: 10, zIndex: 1 }}>
//             <Button shape="circle" icon="zoom-in" onClick={handleZoomIn} />
//             <Button shape="circle" icon="zoom-out" onClick={handleZoomOut} disabled={imageScale <= 0.1} />
//           </div>
//         </div>
//         <Button type="primary" onClick={() => setVisible(false)} style={{ margin: '0 8px' }}>Close</Button>
//       </Modal>
//     </div>
//   );
// };
//
// export default DataList;


// import React, { useEffect, useState } from 'react';
// import {Table, Modal, Button, Input} from 'antd';
// import dataGet from "@/services/dataGet";
// import {searchData} from "@/services/searchData";
// import styles from './style.less';
// import {float} from "mockjs/src/mock/random/basic"; // 确保路径正确


// const DataList = () => {
//
//   const [data, setData] = useState([]);
//   const [visible, setVisible] = useState(false);
//   const [currentImage, setCurrentImage] = useState('');
//   const [imageScale, setImageScale] = useState(1); // 控制图片的缩放比例
//   const [imageRotation, setImageRotation] = useState(0); // 新增状态，用于控制图片的旋转角度
//   const [searchText, setSearchText] = useState(''); // 新增状态，用于存储搜索输入框的文本
//
//   useEffect(() => {
//     const loadData = async () => {
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     };
//     // 打开页面自动执行
//     loadData();
//   }, []);
//
//   const showAll = async () => {
//     try{
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     }catch (error){
//       console.error('showAll error:', error);
//     }
//   }
//
//   const handleSearch = async () => {
//     try {
//       console.log(searchText)
//       const newData = await searchData(searchText);
//       setData(newData);
//       // 点击搜索之后，input标签里面的内容会消失
//       setSearchText('');
//     } catch (error) {
//       console.error('Search failed:', error);
//     }
//   };
//
//   const columns = [
//     {
//       title: 'Name',
//       dataIndex: 'name',
//       key: 'name',
//     },
//     {
//       title: 'Address',
//       dataIndex: 'address',
//       key: 'address',
//     },
//     {
//       title: 'Image',
//       key: 'image',
//       render: (text, record) => (
//         <img
//           src={record.image}
//           alt="Image"
//           style={{ width: '50px', height: '50px', cursor: 'pointer' }}
//           onClick={() => {
//             setCurrentImage(record.image);
//             setVisible(true);
//           }}
//         />
//       ),
//     },
//   ];
//
//   const handleZoomIn = () => {
//     setImageScale(imageScale + 0.1);
//   };
//
//   const handleZoomOut = () => {
//     setImageScale(Math.max(imageScale - 0.1, 0.1));
//   };
//
//   // 旋转图片
//   const handleRotate = () => {
//     setImageRotation(imageRotation + 90); // 每次旋转90度
//   };
//
//   // 当模态框取消时重置图片缩放比例和旋转角度
//   const handleCancel = () => {
//     setImageScale(1);
//     setImageRotation(0);
//     setVisible(false);
//   };
//
//   return (
//     <div>
//       <h1>Data List</h1>
//       <Button type="primary" onClick={showAll}>
//         全部信息
//       </Button>
//       <div className={styles.search}>
//         <Input
//           placeholder="Search by name"
//           onChange={(e) => setSearchText(e.target.value)}
//           value={searchText}
//           style={{marginRight: '10px', width: 'auto'}} // 设置宽度为自动，并确保有足够的空间
//         />
//         <Button type="primary" onClick={handleSearch}>
//           搜索
//         </Button>
//         <span> &nbsp;</span>
//       </div>
//       <Table columns={columns} dataSource={data}/>
//       <Modal
//         title="Image Viewer"
//         visible={visible}
//         onCancel={handleCancel}
//         width="80%"
//         bodyStyle={{
//           padding: '0',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           flexDirection: 'column'
//         }}
//         footer={null}
//       >
//         <div className={styles.enlargedImage}>
//           <img
//             src={currentImage}
//             alt="Enlarged Image"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '80vh',
//               transform: `scale(${imageScale}) rotate(${imageRotation}deg)`, // 添加旋转效果
//               transformOrigin: 'center',
//               cursor: 'pointer'
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//         <div className={styles.buttonStyle}>
//           <Button shape="circle" icon="-" onClick={handleZoomOut} disabled={imageScale <= 1}
//                   style={{marginRight: '8px'}}/>
//           <Button shape="circle" icon="+" onClick={handleZoomIn} style={{marginRight: '8px'}}/>
//           <Button shape="circle" icon="R" onClick={handleRotate}
//                   style={{marginRight: '8px'}}/> {/* 添加旋转按钮 */}
//           <Button type="primary" onClick={handleCancel}>Close</Button>
//         </div>
//       </Modal>
//     </div>
//   );
// };
// export default DataList;







// import React, { useEffect, useState } from 'react';
// import {Table, Modal, Button, Input} from 'antd';
// import dataGet from "@/services/dataGet";
// import {searchData} from "@/services/searchData";
// import styles from './style.less';
// import {float} from "mockjs/src/mock/random/basic"; // 确保路径正确
//
//
// const DataList = () => {
//
//   const [data, setData] = useState([]);
//   const [visible, setVisible] = useState(false);
//   const [currentImage, setCurrentImage] = useState('');
//   const [imageScale, setImageScale] = useState(1); // 控制图片的缩放比例
//   const [imageRotation, setImageRotation] = useState(0); // 新增状态，用于控制图片的旋转角度
//
//   useEffect(() => {
//     const loadData = async () => {
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     };
//     // 打开页面自动执行
//     loadData();
//   }, []);
//
//
//
//   const columns = [
//     {
//       title: 'Name',
//       dataIndex: 'name',
//       key: 'name',
//     },
//     {
//       title: 'Address',
//       dataIndex: 'address',
//       key: 'address',
//     },
//     {
//       title: 'Image',
//       key: 'image',
//       render: (text, record) => (
//         <img
//           src={record.image}
//           alt="Image"
//           style={{ width: '50px', height: '50px', cursor: 'pointer' }}
//           onClick={() => {
//             setCurrentImage(record.image);
//             setVisible(true);
//           }}
//         />
//       ),
//     },
//   ];
//
//
//   const handleZoomOut = () => {
//     setImageScale(Math.max(imageScale - 0.1, 0.1));
//   };
//
//
//
//   // 当模态框取消时重置图片缩放比例和旋转角度
//   const handleCancel = () => {
//     setImageScale(1);
//     setImageRotation(0);
//     setVisible(false);
//   };
//
//   return (
//     <div>
//       <h1>Data List</h1>
//       <Table columns={columns} dataSource={data}/>
//       <Modal
//         title="Image Viewer"
//         visible={visible}
//         onCancel={handleCancel}
//         width="80%"
//         bodyStyle={{
//           padding: '0',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           flexDirection: 'column'
//         }}
//         footer={null}
//       >
//         <div className={styles.enlargedImage}>
//           <img
//             src={currentImage}
//             alt="Enlarged Image"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '80vh',
//               transform: `scale(${imageScale}) rotate(${imageRotation}deg)`, // 添加旋转效果
//               transformOrigin: 'center',
//               cursor: 'pointer'
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//         <div className={styles.buttonStyle}>
//           <Button shape="circle" icon="-" onClick={handleZoomOut} disabled={imageScale <= 1}
//                   style={{marginRight: '8px'}}/>
//         </div>
//       </Modal>
//     </div>
//   );
// };
// export default DataList;



//----------------------------------------------------------------------------------
//----------------------------------------------------------------------------------
//版本111111111111111111111----------------------------------------------------------
//----------------------------------------------------------------------------------
//----------------------------------------------------------------------------------
// import React, { useEffect, useState } from 'react';
// import { Table, Modal, Button, Input } from 'antd';
// import dataGet from "@/services/dataGet";
// import styles from './style.less';
// import {searchData} from "@/services/searchData";
// import {fetchSharpenImage} from "@/services/RuiPic";
// import AddUserForm from "@/pages/Task/components/AddUserForm";
// import {fetchEnhanceImage} from "@/services/enhancePic";
// import {downloadImage, downloadImageFromServer} from "@/services/downPic";
//
// const DataList = () => {
//   const [data, setData] = useState([]);
//   const [visible, setVisible] = useState(false);
//   const [currentImage, setCurrentImage] = useState('');
//   const [imageScale, setImageScale] = useState(1);
//   const [imageRotation, setImageRotation] = useState(0);
//   const [originalImage, setOriginalImage] = useState(''); // 用于存储原始图片的URL
//   const [searchText, setSearchText] = useState(''); // 新增状态，用于存储搜索输入框的文本
//   const [pagination, setPagination] = useState({ current: 1, pageSize: 5 }); // 当前页码和每页显示条目数
//
//   useEffect(() => {
//     const loadData = async () => {
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     };
//     loadData();
//   }, []);
//
//     // 当表格分页、排序、筛选变化时触发
//   const handleTableChange = (newPagination, filters, sorter) => {
//     setPagination(newPagination);
//   };
//
//   const showAll = async () => {
//     try{
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     }catch (error){
//       console.error('showAll error:', error);
//     }
//   }
//
//   const handleSearch = async () => {
//     try {
//       console.log(searchText)
//       const newData = await searchData(searchText);
//       setData(newData);
//       // 点击搜索之后，input标签里面的内容会消失
//       setSearchText('');
//     } catch (error) {
//       console.error('Search failed:', error);
//     }
//   };
//
//   // 新增一个函数用于下载图片
//   // const downloadImage = (imageUrl) => {
//   //   // 尝试从URL中解析出原始文件名
//   //   const urlParts = imageUrl.split('/');
//   //   const fileName = urlParts[urlParts.length - 1];
//   //   // 创建一个临时的a标签
//   //   const link = document.createElement('a');
//   //   link.href = imageUrl;
//   //   link.download = fileName; // 使用URL最后的段作为文件名
//   //   // 模拟点击a标签，触发下载
//   //   document.body.appendChild(link);
//   //   link.click();
//   //   document.body.removeChild(link);
//   // };
//
//   const handleDownload = async (record) => {
//     // 从图片URL中解析出图片名称（不包含后缀）
//     const imageNameWithoutExtension = record.image.split('/').pop().replace(/\.[^/.]+$/, "");
//     try {
//       const imageUrl = await downloadImageFromServer(imageNameWithoutExtension);
//       console.log(imageUrl)
//       if (imageUrl) {
//         // 使用返回的图片服务器地址创建下载链接
//         window.location.href = imageUrl; // 重定向到图片服务器地址以下载图片
//       }
//     } catch (error) {
//       console.error('Error downloading image:', error);
//       // 可以在这里添加更多的错误处理逻辑
//     }
//   };
//
//
//
//   // 鼠标滚轮事件处理函数
//   const handleWheel = (event) => {
//     event.preventDefault(); // 阻止页面滚动
//     const { deltaY } = event;
//     if (deltaY > 0) {
//       handleZoomIn(); // 向上滚动，放大图片
//     } else {
//       handleZoomOut(); // 向下滚动，缩小图片
//     }
//   };
//   const handleZoomOut = () => {
//     setImageScale(Math.max(imageScale - 0.1, 0.1));
//   };
//
//   const handleZoomIn = () => {
//     setImageScale(imageScale + 0.1);
//   };
//
//   // 旋转图片
//   const handleRotate = () => {
//     setImageRotation(imageRotation + 90); // 每次旋转90度
//   };
//   const handleCancel = () => {
//     setImageScale(1);
//     setImageRotation(0);
//     setVisible(false);
//   };
//
//   // 新增函数，用于触发图片锐化处理
//   const handleSharpenImage = async () => {
//     try {
//       const sharpenedImage = await fetchSharpenImage(originalImage);
//       setCurrentImage(sharpenedImage);
//     } catch (error) {
//       // 这里可以添加更详细的错误处理逻辑
//       console.error('Error handling image sharpening:', error);
//     }
//   };
//
//   // 新增函数，用于触发图片增强处理
//   const handleEnhanceImage = async () => {
//     try {
//       const enhanceImage = await fetchEnhanceImage(originalImage);
//       setCurrentImage(enhanceImage);
//     } catch (error) {
//       // 这里可以添加更详细的错误处理逻辑
//       console.error('Error handling image sharpening:', error);
//     }
//   };
//
//   const handleRestoreOriginal = () => {
//     setCurrentImage(originalImage); // 恢复为原始图片的URL
//   };
//
//   const columns = [
//     {
//       title: '序号',
//         dataIndex: 'index',
//       key: 'index',
//       render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1, // 计算当前项的序号
//     },
//     {
//       title: 'Name',
//       dataIndex: 'name',
//       key: 'name',
//     },
//     {
//       title: 'Address',
//       dataIndex: 'address',
//       key: 'address',
//     },
//     {
//       title: 'Image',
//       key: 'image',
//       render: (text, record) => (
//         <img
//           src={record.image}
//           alt="Image"
//           style={{ width: '50px', height: '50px', cursor: 'pointer' }}
//           onClick={() => {
//             setOriginalImage(record.image); // 保存原始图片的URL
//             setCurrentImage(record.image);
//             setVisible(true);
//           }}
//         />
//       ),
//     },
//     {
//       // title: '操作',
//       // key: 'operation',
//       // render: (text, record) => (
//       //   <Button
//       //     type="primary"
//       //     onClick={() => downloadImage(record.image)}
//       //     className={styles.beautifulTableOperation}
//       //   >
//       //     下载
//       //   </Button>
//       // ),
//       title: '操作',
//       key: 'operation',
//       render: (text, record) => (
//         <Button
//           type="primary"
//           onClick={() => handleDownload(record)}
//           className={styles.beautifulTableOperation}
//         >
//           下载
//         </Button>
//       ),
//     },
//   ];
//
//
//   return (
//     <div>
//       <div style={{float:"right"}}>
//         <AddUserForm onAddUserSuccess={showAll}/>
//       </div>
//       <Button type="primary" onClick={showAll}>
//         全部信息
//       </Button>
//       <div className={styles.search}>
//         <Input
//           placeholder="Search by name"
//           onChange={(e) => setSearchText(e.target.value)}
//           value={searchText} // 点击搜索后input标签内的数据消失
//           style={{marginRight: '10px', width: 'auto'}} // 设置宽度为自动，并确保有足够的空间
//         />
//         <Button type="primary" onClick={handleSearch}>
//           搜索
//         </Button>
//         <span> &nbsp;</span>
//       </div>
//       <Table
//         columns={columns}
//         dataSource={data}
//         className={styles.beautifulTable}
//         rowClassName={styles.beautifulTableRow}
//         // ...其他属性
//         pagination={{
//           pageSize: 5, // 每页显示条目个数
//           total: data.length, // 数据总数
//         }}
//         onChange={handleTableChange} // 表格变化回调
//         rowKey={record => record.key} // 指定rowKey为record.key，确保每行的唯一性
//       />
//       <Modal
//         title="Image Viewer"
//         visible={visible}
//         onCancel={handleCancel}
//         width="80%"
//         bodyStyle={{
//           padding: '0',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           flexDirection: 'column'
//         }}
//         footer={null}
//       >
//         <div className={styles.enlargedImage}>
//           <img
//             src={currentImage}
//             alt="Enlarged Image"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '80vh',
//               transform: `scale(${imageScale}) rotate(${imageRotation}deg)`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//             onWheel={handleWheel} // 添加鼠标滚轮事件监听
//           />
//         </div>
//         <div className={styles.buttonStyle}>
//           <Button shape="circle" icon="-" onClick={handleZoomOut} disabled={imageScale <= 1}
//                   style={{marginRight: '8px'}}/>
//           <Button shape="circle" icon="+" onClick={handleZoomIn} style={{marginRight: '8px'}}/>
//           <Button shape="circle" icon="R" onClick={handleRotate} style={{marginRight: '8px'}}/> {/* 添加旋转按钮 */}
//           <Button type="default" onClick={handleCancel}>Close</Button>
//           <div>
//             <Button type="default" onClick={handleSharpenImage}>
//               锐化
//             </Button>
//             <Button type="default" onClick={handleEnhanceImage}>
//               增强
//             </Button>
//             {/* 新增的原图按钮 */}
//             <Button type="default" onClick={handleRestoreOriginal}>
//               原图
//             </Button>
//           </div>
//         </div>
//       </Modal>
//     </div>
//   );
// };
//
// export default DataList;


//----------------------------------------------------------------------------------
//----------------------------------------------------------------------------------
//版本22222222222222222222----------------------------------------------------------
//----------------------------------------------------------------------------------
//----------------------------------------------------------------------------------
// import React, { useEffect, useState } from 'react';
// import { Table, Modal, Button, Input } from 'antd';
// import dataGet from "@/services/dataGet";
// import styles from './style.less';
// import {searchData} from "@/services/searchData";
// import {fetchSharpenImage} from "@/services/RuiPic";
// import AddUserForm from "@/pages/Task/components/AddUserForm";
// import {fetchEnhanceImage} from "@/services/enhancePic";
// import {downloadImageFromServer} from "@/services/downPic";
// import {diffImg} from "@/services/diffImg";
// import ImageModal from "@/pages/Task/components/ImageModal";
//
// const DataList = () => {
//   const [data, setData] = useState([]);
//   const [visible, setVisible] = useState(false);
//   const [currentImage, setCurrentImage] = useState('');
//   const [imageScale, setImageScale] = useState(1);
//   const [imageRotation, setImageRotation] = useState(0);
//   const [originalImage, setOriginalImage] = useState(''); // 用于存储原始图片的URL
//   const [searchText, setSearchText] = useState(''); // 新增状态，用于存储搜索输入框的文本
//   const [pagination, setPagination] = useState({ current: 1, pageSize: 5 }); // 当前页码和每页显示条目数
//   // 新增比较模态框的状态
//   const [visibleCompare, setVisibleCompare] = useState(false);
//   const [image1, setImage1] = useState(null); // 第一张图片的状态
//   const [image2, setImage2] = useState(null); // 第二张图片的状态
//   const [imageModalVisible, setImageModalVisible] = useState(false); // 新模态框的可见性
//   const [displayImage, setDisplayImage] = useState(''); // 要展示的图片的base64数据
//
//
//   useEffect(() => {
//     const loadData = async () => {
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     };
//     loadData();
//   }, []);
//
//   // 当表格分页、排序、筛选变化时触发
//   const handleTableChange = (newPagination, filters, sorter) => {
//     setPagination(newPagination);
//   };
//
//   // 显示全部信息
//   const showAll = async () => {
//     try{
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     }catch (error){
//       console.error('showAll error:', error);
//     }
//   }
//
//   // 根据名字标签查找
//   const handleSearch = async () => {
//     try {
//       console.log(searchText)
//       const newData = await searchData(searchText);
//       setData(newData);
//       // 点击搜索之后，input标签里面的内容会消失
//       setSearchText('');
//     } catch (error) {
//       console.error('Search failed:', error);
//     }
//   };
//
//   //下载图片
//   const handleDownload = async (record) => {
//     // 从图片URL中解析出图片名称（不包含后缀）
//     const imageNameWithoutExtension = record.image.split('/').pop().replace(/\.[^/.]+$/, "");
//     try {
//       const imageUrl = await downloadImageFromServer(imageNameWithoutExtension);
//       console.log(imageUrl)
//       if (imageUrl) {
//         // 使用返回的图片服务器地址创建下载链接
//         window.location.href = imageUrl; // 重定向到图片服务器地址以下载图片
//       }
//     } catch (error) {
//       console.error('Error downloading image:', error);
//       // 可以在这里添加更多的错误处理逻辑
//     }
//   };
//
//   // 鼠标滚轮事件处理函数
//   const handleWheel = (event) => {
//     event.preventDefault(); // 阻止页面滚动
//     const { deltaY } = event;
//     if (deltaY > 0) {
//       handleZoomIn(); // 向上滚动，放大图片
//     } else {
//       handleZoomOut(); // 向下滚动，缩小图片
//     }
//   };
//   const handleZoomOut = () => {
//     setImageScale(Math.max(imageScale - 0.1, 0.1));
//   };
//
//   const handleZoomIn = () => {
//     setImageScale(imageScale + 0.1);
//   };
//
//   // 旋转图片
//   const handleRotate = () => {
//     setImageRotation(imageRotation + 90); // 每次旋转90度
//   };
//   const handleCancel = () => {
//     setImageScale(1);
//     setImageRotation(0);
//     setVisible(false);
//   };
//
//   // 新增函数，用于触发图片锐化处理
//   const handleSharpenImage = async () => {
//     try {
//       const sharpenedImage = await fetchSharpenImage(originalImage);
//       setCurrentImage(sharpenedImage);
//     } catch (error) {
//       // 这里可以添加更详细的错误处理逻辑
//       console.error('Error handling image sharpening:', error);
//     }
//   };
//
//   // 新增函数，用于触发图片增强处理
//   const handleEnhanceImage = async () => {
//     try {
//       const enhanceImage = await fetchEnhanceImage(originalImage);
//       setCurrentImage(enhanceImage);
//     } catch (error) {
//       // 这里可以添加更详细的错误处理逻辑
//       console.error('Error handling image sharpening:', error);
//     }
//   };
//
//     // 处理比较按钮点击事件
//   const handleCompareClick = () => {
//     setVisibleCompare(true);
//   };
//
//   // diffImg图片差值
//   const handleCompareImages = async () => {
//     if (image1 && image2) {
//       try {
//         const formData = new FormData();
//         formData.append('image1', image1);
//         formData.append('image2', image2);
//
//         const response = await diffImg(formData);
//         // 假设后端返回的是base64编码的图片数据
//         const base64Image = response.data.image;
//
//         // 使用新的状态来控制图片展示模态框
//         setImageModalVisible(true); // 显示图片模态框
//         setDisplayImage(`data:image/jpeg;base64,${base64Image}`); // 设置要展示的图片
//       } catch (error) {
//         console.error('Error comparing images:', error);
//       }
//     }
//     setVisibleCompare(false);
//   };
//
//   const handleRestoreOriginal = () => {
//     setCurrentImage(originalImage); // 恢复为原始图片的URL
//   };
//
//   const columns = [
//     {
//       title: '序号',
//       dataIndex: 'index',
//       key: 'index',
//       render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1, // 计算当前项的序号
//     },
//     {
//       title: 'Name',
//       dataIndex: 'name',
//       key: 'name',
//     },
//     {
//       title: 'Address',
//       dataIndex: 'address',
//       key: 'address',
//     },
//     {
//       title: 'Image',
//       key: 'image',
//       render: (text, record) => (
//         <img
//           src={record.image}
//           alt="Image"
//           style={{ width: '50px', height: '50px', cursor: 'pointer' }}
//           onClick={() => {
//             setOriginalImage(record.image); // 保存原始图片的URL
//             setCurrentImage(record.image);
//             setVisible(true);
//           }}
//         />
//       ),
//     },
//     {
//       title: '操作',
//       key: 'operation',
//       render: (text, record) => (
//         <Button
//           type="primary"
//           onClick={() => handleDownload(record)}
//           className={styles.beautifulTableOperation}
//         >
//           下载
//         </Button>
//       ),
//     },
//   ];
//
//   return (
//     <div>
//       <div style={{float:"right"}}>
//         <AddUserForm onAddUserSuccess={showAll}/>
//       </div>
//       <Button type="primary" onClick={showAll}>
//         全部信息
//       </Button>&nbsp;&nbsp;&nbsp;
//       <Button type="primary" onClick={handleCompareClick}>
//         图片比较
//       </Button>
//       <div className={styles.search}>
//         <Input
//           placeholder="Search by name"
//           onChange={(e) => setSearchText(e.target.value)}
//           value={searchText} // 点击搜索后input标签内的数据消失
//           style={{marginRight: '10px', width: 'auto'}} // 设置宽度为自动，并确保有足够的空间
//         />
//         <Button type="primary" onClick={handleSearch}>
//           搜索
//         </Button>
//         <span> &nbsp;</span>
//       </div>
//       <Table
//         columns={columns}
//         dataSource={data}
//         className={styles.beautifulTable}
//         rowClassName={styles.beautifulTableRow}
//         // ...其他属性
//         pagination={{
//           pageSize: 7, // 每页显示条目个数
//           total: data.length, // 数据总数
//         }}
//         onChange={handleTableChange} // 表格变化回调
//         rowKey={record => record.key} // 指定rowKey为record.key，确保每行的唯一性
//       />
//
//       <Modal
//         title="Compare Images"
//         visible={visibleCompare}
//         onCancel={() => setVisibleCompare(false)}
//         footer={null}
//       >
//         <Input type="file" accept="image/*" onChange={e => setImage1(e.target.files[0])} />
//         <Input type="file" accept="image/*" onChange={e => setImage2(e.target.files[0])} />
//         <Button type="primary" onClick={handleCompareImages} block>
//           确定
//         </Button>
//       </Modal>
//       <ImageModal
//         visible={imageModalVisible}
//         onCancel={() => setImageModalVisible(false)}
//         base64Image={displayImage}
//         setImageScale={setImageScale}
//         imageScale={imageScale}
//       />
//
//       <Modal
//         title="Image Viewer"
//         visible={visible}
//         onCancel={handleCancel}
//         width="80%"
//         bodyStyle={{
//           padding: '0',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           flexDirection: 'column'
//         }}
//         footer={null}
//       >
//         <div className={styles.enlargedImage}>
//           <img
//             src={currentImage}
//             alt="Enlarged Image"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '80vh',
//               transform: `scale(${imageScale}) rotate(${imageRotation}deg)`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//             onWheel={handleWheel} // 添加鼠标滚轮事件监听
//           />
//         </div>
//         <div className={styles.buttonStyle}>
//           <Button shape="circle" icon="-" onClick={handleZoomOut} disabled={imageScale <= 1}
//                   style={{marginRight: '8px'}}/>
//           <Button shape="circle" icon="+" onClick={handleZoomIn} style={{marginRight: '8px'}}/>
//           <Button shape="circle" icon="R" onClick={handleRotate} style={{marginRight: '8px'}}/> {/* 添加旋转按钮 */}
//           <Button type="default" onClick={handleCancel}>Close</Button>
//           <div>
//             <Button type="default" onClick={handleSharpenImage}>
//               锐化
//             </Button>
//             <Button type="default" onClick={handleEnhanceImage}>
//               增强
//             </Button>
//             {/* 新增的原图按钮 */}
//             <Button type="default" onClick={handleRestoreOriginal}>
//               原图
//             </Button>
//           </div>
//         </div>
//       </Modal>
//     </div>
//   );
// };
//
// export default DataList;


// 简洁版
// import React, { useEffect, useState } from 'react';
// import { Table, Modal, Button, Input } from 'antd';
// import dataGet from "@/services/dataGet";
// import styles from './style.less';
// import {diffImg} from "@/services/diffImg";
// import ImageModal from "@/pages/Task/components/ImageModal";
// import {downloadImageFromServer} from "@/services/downPic";
// import axios from "axios";
// import {deletePic} from "@/services/deleInf";
//
//
// const DataList = () => {
//   const [data, setData] = useState([]);
//   const [visible, setVisible] = useState(false);
//   const [currentImage, setCurrentImage] = useState('');
//   const [imageScale, setImageScale] = useState(1);
//   const [imageRotation, setImageRotation] = useState(0);
//   const [pagination, setPagination] = useState({ current: 1, pageSize: 5 }); // 当前页码和每页显示条目数
//   // 新增比较模态框的状态
//   const [visibleCompare, setVisibleCompare] = useState(false);
//   const [image1, setImage1] = useState(null); // 第一张图片的状态
//   const [image2, setImage2] = useState(null); // 第二张图片的状态
//   const [imageModalVisible, setImageModalVisible] = useState(false); // 新模态框的可见性
//   const [displayImage, setDisplayImage] = useState(''); // 要展示的图片的base64数据
//
//   useEffect(() => {
//     const loadData = async () => {
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     };
//     loadData();
//   }, []);
//
//   // 当表格分页、排序、筛选变化时触发
//   const handleTableChange = (newPagination, filters, sorter) => {
//     setPagination(newPagination);
//   };
//
//
//   const handleDownload = async (record) => {
//   // 从图片URL中解析出图片名称（不包含后缀）
//   const imageNameWithoutExtension = record.image.split('/').pop().replace(/\.[^/.]+$/, "");
//   try {
//     const imageUrl = await downloadImageFromServer(imageNameWithoutExtension);
//     console.log(imageUrl)
//     if (imageUrl) {
//       // 使用返回的图片服务器地址创建下载链接
//       window.location.href = imageUrl; // 重定向到图片服务器地址以下载图片
//     }
//   } catch (error) {
//     console.error('Error downloading image:', error);
//     // 可以在这里添加更多的错误处理逻辑
//   }
// };
//
//
// // 添加删除函数
// const handleDelete = async (name) => {
//   // console.log(name)
//   try {
//     const response = await deletePic(name);
//     if (response.data.success) {
//       // 假设后端响应包含 success 字段
//       // 刷新表格数据
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     } else {
//       throw new Error(response.data.message || 'Delete failed');
//     }
//   } catch (error) {
//     console.error('Error deleting record:', error);
//     // 可以在这里添加错误处理逻辑，例如提示用户
//   }
// };
//
//   const columns = [
//     {
//       title: '序号',
//       dataIndex: 'index',
//       key: 'index',
//       render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1, // 计算当前项的序号
//     },
//     {
//       title: 'Name',
//       dataIndex: 'name',
//       key: 'name',
//     },
//     {
//       title: 'Address',
//       dataIndex: 'address',
//       key: 'address',
//     },
//     {
//       title: 'Image',
//       key: 'image',
//       render: (text, record) => (
//         <img
//           src={record.image}
//           alt="Image"
//           style={{ width: '50px', height: '50px', cursor: 'pointer' }}
//           onClick={() => {
//             // setOriginalImage(record.image); // 保存原始图片的URL
//             setCurrentImage(record.image);
//             setVisible(true);
//           }}
//         />
//       ),
//     },
//     {
//       title: '操作',
//       key: 'operation',
//       render: (text, record) => (
//         <div>
//           <Button
//             type="primary"
//             onClick={() => handleDownload(record)}
//             className={styles.beautifulTableOperation}
//           >
//             下载
//           </Button>
//           <Button
//             type="primary"
//             onClick={() => handleDelete(record.name)}
//             className={styles.beautifulTableOperation}
//           >
//             删除
//           </Button>
//         </div>
//       ),
//     },
//   ];
//
//   return (
//     <div>
//       <Table
//         columns={columns}
//         dataSource={data}
//         onChange={handleTableChange} // 表格变化回调
//         className={styles.beautifulTable}
//         rowClassName={styles.beautifulTableRow}
//         // ...其他属性
//         pagination={{
//           pageSize: 5, // 每页显示条目个数
//           total: data.length, // 数据总数
//         }}
//         rowKey={record => record.key} // 指定rowKey为record.key，确保每行的唯一性
//       />
//       <ImageModal
//         visible={imageModalVisible}
//         onCancel={() => setImageModalVisible(false)}
//         base64Image={displayImage}
//         setImageScale={setImageScale}
//         imageScale={imageScale}
//       />
//
//     </div>
//   );
// };
//
// export default DataList;



// 7.10号最后一个版本==========================================
// 7.10号最后一个版本==========================================
// 7.10号最后一个版本==========================================
// import React, { useEffect, useState } from 'react';
// import { Table, Modal, Button, Input } from 'antd';
// import dataGet from "@/services/dataGet";
// import styles from './style.less';
// import {searchData} from "@/services/searchData";
// import {fetchSharpenImage} from "@/services/RuiPic";
// import AddUserForm from "@/pages/Task/components/AddUserForm";
// import {fetchEnhanceImage} from "@/services/enhancePic";
// import {downloadImageFromServer} from "@/services/downPic";
// import {diffImg} from "@/services/diffImg";
// import ImageModal from "@/pages/Task/components/ImageModal";
// import {deletePic, deletePicture} from "@/services/deleInf";
// import axios from "axios";
// import useImage from "@/pages/Task/useImage";
//
// const DataList = () => {
//   const [data, setData] = useState([]);
//   const [visible, setVisible] = useState(false);
//   const [currentImage, setCurrentImage] = useState('');
//   const [imageScale, setImageScale] = useState(1);
//   const [imageRotation, setImageRotation] = useState(0);
//   const [originalImage, setOriginalImage] = useState(''); // 用于存储原始图片的URL
//   const [searchText, setSearchText] = useState(''); // 新增状态，用于存储搜索输入框的文本
//   const [pagination, setPagination] = useState({ current: 1, pageSize: 5 }); // 当前页码和每页显示条目数
//   // 新增比较模态框的状态
//   const [visibleCompare, setVisibleCompare] = useState(false);
//   const [image1, setImage1] = useState(null); // 第一张图片的状态
//   const [image2, setImage2] = useState(null); // 第二张图片的状态
//   const [imageModalVisible, setImageModalVisible] = useState(false); // 新模态框的可见性
//   // const [displayImage, setDisplayImage] = useState(''); // 要展示的图片的base64数据
//   // 在DataList组件中添加新的状态
//   const [originalImage1, setOriginalImage1] = useState(null); // 第一张原图的状态
//   const [originalImage2, setOriginalImage2] = useState(null); // 第二张原图的状态
//
//   const { displayImage, setDisplayImage } = useImage();
//
//
//   useEffect(() => {
//     const loadData = async () => {
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     };
//     loadData();
//   }, []);
//
//   // 当表格分页、排序、筛选变化时触发
//   const handleTableChange = (newPagination, filters, sorter) => {
//     setPagination(newPagination);
//   };
//
//   // 显示全部信息
//   const showAll = async () => {
//     try{
//       const newData = await dataGet.getPicData();
//       setData(newData);
//     }catch (error){
//       console.error('showAll error:', error);
//     }
//   }
//
//   // 根据名字标签查找
//   const handleSearch = async () => {
//     try {
//       console.log(searchText)
//       const newData = await searchData(searchText);
//       setData(newData);
//       // 点击搜索之后，input标签里面的内容会消失
//       setSearchText('');
//     } catch (error) {
//       console.error('Search failed:', error);
//     }
//   };
//
//   //下载图片
//   const handleDownload = async (record) => {
//     // 从图片URL中解析出图片名称（不包含后缀）
//     const imageNameWithoutExtension = record.image.split('/').pop().replace(/\.[^/.]+$/, "");
//     try {
//       const imageUrl = await downloadImageFromServer(imageNameWithoutExtension);
//       console.log(imageUrl)
//       if (imageUrl) {
//         // 使用返回的图片服务器地址创建下载链接
//         window.location.href = imageUrl; // 重定向到图片服务器地址以下载图片
//       }
//     } catch (error) {
//       console.error('Error downloading image:', error);
//       // 可以在这里添加更多的错误处理逻辑
//     }
//   };
//
//   // 鼠标滚轮事件处理函数
//   const handleWheel = (event) => {
//     event.preventDefault(); // 阻止页面滚动
//     const { deltaY } = event;
//     if (deltaY > 0) {
//       handleZoomIn(); // 向上滚动，放大图片
//     } else {
//       handleZoomOut(); // 向下滚动，缩小图片
//     }
//   };
//   const handleZoomOut = () => {
//     setImageScale(Math.max(imageScale - 0.1, 0.1));
//   };
//
//   const handleZoomIn = () => {
//     setImageScale(imageScale + 0.1);
//   };
//
//   // 旋转图片
//   const handleRotate = () => {
//     setImageRotation(imageRotation + 90); // 每次旋转90度
//   };
//   const handleCancel = () => {
//     setImageScale(1);
//     setImageRotation(0);
//     setVisible(false);
//   };
//
//   // 新增函数，用于触发图片锐化处理
//   const handleSharpenImage = async () => {
//     try {
//       const sharpenedImage = await fetchSharpenImage(originalImage);
//       setCurrentImage(sharpenedImage);
//     } catch (error) {
//       // 这里可以添加更详细的错误处理逻辑
//       console.error('Error handling image sharpening:', error);
//     }
//   };
//
//   // 新增函数，用于触发图片增强处理
//   const handleEnhanceImage = async () => {
//     try {
//       const enhanceImage = await fetchEnhanceImage(originalImage);
//       setCurrentImage(enhanceImage);
//     } catch (error) {
//       // 这里可以添加更详细的错误处理逻辑
//       console.error('Error handling image sharpening:', error);
//     }
//   };
//
//   // 处理比较按钮点击事件
//   const handleCompareClick = () => {
//     setVisibleCompare(true);
//   };
//
//   const handleCompareImages = async () => {
//     if (image1 && image2) {
//       try {
//         // 保存原图的base64数据
//         // setOriginalImage1(URL.createObjectURL(image1));
//         // setOriginalImage2(URL.createObjectURL(image2));
//
//         const formData = new FormData();
//         formData.append('image1', image1);
//         formData.append('image2', image2);
//
//         const response = await diffImg(formData);
//         // 假设后端返回的是base64编码的图片数据
//         // const base64Image = response.data.image;
//         const {
//           diff_base64,
//           image1_jpg_base64,
//           image2_jpg_base64,
//           image1_base64,
//           image2_base64
//         } = response.data;
//         // console.log("+++++++++++++++++++++++++",diff_base64.type)
//         // 使用新的状态来控制图片展示模态框
//         setImageModalVisible(true); // 显示图片模态框
//         setDisplayImage(`data:image/jpeg;base64,${diff_base64}`); // 设置要展示的图片
//         // 检查image1和image2是否为tif格式
//         console.log(image1.type)
//         console.log(image2.type)
//         if (image1.type === 'image/tiff' || image1.type === 'image/tif') {
//           setOriginalImage1(`data:image/jpeg;base64,${image1_jpg_base64}`);
//         } else{
//           setOriginalImage1(`data:image/jpeg;base64,${image1_base64}`);
//         }
//         if (image2.type === 'image/tiff' || image2.type === 'image/tif') {
//           setOriginalImage2(`data:image/jpeg;base64,${image2_jpg_base64}`);
//         } else{
//           setOriginalImage2(`data:image/jpeg;base64,${image2_base64}`);
//         }
//       } catch (error) {
//         console.error('Error comparing images:', error);
//       }
//     }
//     setVisibleCompare(false);
//   };
//
//
//
//   const handleRestoreOriginal = () => {
//     setCurrentImage(originalImage); // 恢复为原始图片的URL
//   };
//
// // 添加删除函数
//   const handleDelete = async (id) => {
//     console.log(id)
//     try {
//       const response = await deletePicture(id)
//       if (response) {
//         // 假设后端响应包含 success 字段
//         // 刷新表格数据
//         const newData = await dataGet.getPicData();
//         setData(newData);
//       } else {
//         throw new Error(response.data.message || 'Delete failed');
//       }
//     } catch (error) {
//       console.error('Error deleting record:', error);
//       // 可以在这里添加错误处理逻辑，例如提示用户
//     }
//   };
//
//   const columns = [
//     {
//       title: '序号',
//       dataIndex: 'index',
//       key: 'index',
//       render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1, // 计算当前项的序号
//     },
//     {
//       title: 'Name',
//       dataIndex: 'name',
//       key: 'name',
//     },
//     {
//       title: 'Address',
//       dataIndex: 'address',
//       key: 'address',
//     },
//     {
//       title: 'Image',
//       key: 'image',
//       render: (text, record) => (
//         <img
//           src={record.image}
//           alt="Image"
//           style={{ width: '50px', height: '50px', cursor: 'pointer' }}
//           onClick={() => {
//             setOriginalImage(record.image); // 保存原始图片的URL
//             setCurrentImage(record.image);
//             setVisible(true);
//           }}
//         />
//       ),
//     },
//     {
//       title: '操作',
//       key: 'operation',
//       render: (text, record) => (
//         <div>
//           <Button
//             type="primary"
//             onClick={() => handleDownload(record)}
//             className={styles.beautifulTableOperation}
//           >
//             下载
//           </Button>
//           <Button
//             type="primary"
//             onClick={() => handleDelete(record.id)}
//             className={styles.beautifulTableOperation}
//           >
//             删除
//           </Button>
//         </div>
//       ),
//     },
//   ];
//
//   return (
//     <div>
//       <div style={{float:"right"}}>
//         <AddUserForm onAddUserSuccess={showAll}/>
//       </div>
//       <Button type="primary" onClick={showAll}>
//         全部信息
//       </Button>&nbsp;&nbsp;&nbsp;
//       <Button type="primary" onClick={handleCompareClick}>
//         图片比较
//       </Button>
//       <div className={styles.search}>
//         <Input
//           placeholder="Search by name"
//           onChange={(e) => setSearchText(e.target.value)}
//           value={searchText} // 点击搜索后input标签内的数据消失
//           style={{marginRight: '10px', width: 'auto'}} // 设置宽度为自动，并确保有足够的空间
//         />
//         <Button type="primary" onClick={handleSearch}>
//           搜索
//         </Button>
//         <span> &nbsp;</span>
//       </div>
//       <Table
//         columns={columns}
//         dataSource={data}
//         className={styles.beautifulTable}
//         rowClassName={styles.beautifulTableRow}
//         // ...其他属性
//         pagination={{
//           pageSize: 7, // 每页显示条目个数
//           total: data.length, // 数据总数
//         }}
//         onChange={handleTableChange} // 表格变化回调
//         rowKey={record => record.key} // 指定rowKey为record.key，确保每行的唯一性
//       />
//
//       <Modal
//         title="影像差值"
//         visible={visibleCompare}
//         onCancel={() => setVisibleCompare(false)}
//         footer={null}
//       >
//         <Input type="file" accept="image/*" onChange={e => setImage1(e.target.files[0])} />
//         <Input type="file" accept="image/*" onChange={e => setImage2(e.target.files[0])} />
//         <Button type="primary" onClick={handleCompareImages} block>
//           确定
//         </Button>
//       </Modal>
//       <ImageModal
//         visible={imageModalVisible}
//         onCancel={() => setImageModalVisible(false)}
//         base64Image={displayImage}
//         setImageScale={setImageScale}
//         imageScale={imageScale}
//         originalImage1={originalImage1}
//         originalImage2={originalImage2 }
//       />
//
//       <Modal
//         title="Image Viewer"
//         visible={visible}
//         onCancel={handleCancel}
//         width="80%"
//         bodyStyle={{
//           padding: '0',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           flexDirection: 'column'
//         }}
//         footer={null}
//       >
//         <div className={styles.enlargedImage}>
//           <img
//             src={currentImage}
//             alt="Enlarged Image"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '80vh',
//               transform: `scale(${imageScale}) rotate(${imageRotation}deg)`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//             onWheel={handleWheel} // 添加鼠标滚轮事件监听
//           />
//         </div>
//         <div className={styles.buttonStyle}>
//           <Button shape="circle" icon="-" onClick={handleZoomOut} disabled={imageScale <= 1}
//                   style={{marginRight: '8px'}}/>
//           <Button shape="circle" icon="+" onClick={handleZoomIn} style={{marginRight: '8px'}}/>
//           <Button shape="circle" icon="R" onClick={handleRotate} style={{marginRight: '8px'}}/> {/* 添加旋转按钮 */}
//           <Button type="default" onClick={handleCancel}>Close</Button>
//           <div>
//             <Button type="default" onClick={handleSharpenImage}>
//               锐化
//             </Button>
//             <Button type="default" onClick={handleEnhanceImage}>
//               增强
//             </Button>
//             {/* 新增的原图按钮 */}
//             <Button type="default" onClick={handleRestoreOriginal}>
//               原图
//             </Button>
//           </div>
//         </div>
//       </Modal>
//     </div>
//   );
// };
//
// export default DataList;







// 7.10修改了图片比较过程中的上传逻辑======================================================
// 7.10修改了图片比较过程中的上传逻辑======================================================
// 7.10修改了图片比较过程中的上传逻辑======================================================
import React, { useEffect, useState } from 'react';
import {Table, Modal, Button, Input, Spin} from 'antd';
import dataGet from "@/services/dataGet";
import styles from './style.less';
import {searchData} from "@/services/searchData";
import {fetchSharpenImage} from "@/services/RuiPic";
import AddUserForm from "@/pages/Task/components/AddUserForm";
import {fetchEnhanceImage} from "@/services/enhancePic";
import {downloadImageFromServer} from "@/services/downPic";
import {diffImg} from "@/services/diffImg";
import ImageModal from "@/pages/Task/components/ImageModal";
import {deletePic, deletePicture} from "@/services/deleInf";
import axios from "axios";
import useImage from "@/pages/Task/useImage";


const DataList = () => {
  const [data, setData] = useState([]);
  const [visible, setVisible] = useState(false);
  const [currentImage, setCurrentImage] = useState('');
  const [imageScale, setImageScale] = useState(1);
  const [imageRotation, setImageRotation] = useState(0);
  const [originalImage, setOriginalImage] = useState(''); // 用于存储原始图片的URL
  const [searchText, setSearchText] = useState(''); // 新增状态，用于存储搜索输入框的文本
  const [pagination, setPagination] = useState({ current: 1, pageSize: 5 }); // 当前页码和每页显示条目数
  // 新增比较模态框的状态
  const [visibleCompare, setVisibleCompare] = useState(false);
  const [image1, setImage1] = useState(null); // 第一张图片的状态
  const [image2, setImage2] = useState(null); // 第二张图片的状态
  const [imageModalVisible, setImageModalVisible] = useState(false); // 新模态框的可见性
  // const [displayImage, setDisplayImage] = useState(''); // 要展示的图片的base64数据
  // 在DataList组件中添加新的状态
  const [originalImage1, setOriginalImage1] = useState(null); // 第一张原图的状态
  const [originalImage2, setOriginalImage2] = useState(null); // 第二张原图的状态

  const { displayImage, setDisplayImage } = useImage();

  const [loading, setLoading] = useState(false);

  const [maskVisible, setMaskVisible] = useState(false);


  useEffect(() => {
    const loadData = async () => {
      const newData = await dataGet.getPicData();
      setData(newData);
    };
    loadData();
  }, []);

  // 当表格分页、排序、筛选变化时触发
  const handleTableChange = (newPagination, filters, sorter) => {
    setPagination(newPagination);
  };

  // 显示全部信息
  const showAll = async () => {
    try{
      const newData = await dataGet.getPicData();
      setData(newData);
    }catch (error){
      console.error('showAll error:', error);
    }
  }

  // 根据名字标签查找
  const handleSearch = async () => {
    try {
      console.log(searchText)
      const newData = await searchData(searchText);
      setData(newData);
      // 点击搜索之后，input标签里面的内容会消失
      setSearchText('');
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  //下载图片
  const handleDownload = async (record) => {
    // 从图片URL中解析出图片名称（不包含后缀）
    const imageNameWithoutExtension = record.image.split('/').pop().replace(/\.[^/.]+$/, "");
    try {
      const imageUrl = await downloadImageFromServer(imageNameWithoutExtension);
      console.log(imageUrl)
      if (imageUrl) {
        // 使用返回的图片服务器地址创建下载链接
        window.location.href = imageUrl; // 重定向到图片服务器地址以下载图片
      }
    } catch (error) {
      console.error('Error downloading image:', error);
      // 可以在这里添加更多的错误处理逻辑
    }
  };

  // 鼠标滚轮事件处理函数
  const handleWheel = (event) => {
    event.preventDefault(); // 阻止页面滚动
    const { deltaY } = event;
    if (deltaY > 0) {
      handleZoomIn(); // 向上滚动，放大图片
    } else {
      handleZoomOut(); // 向下滚动，缩小图片
    }
  };
  const handleZoomOut = () => {
    setImageScale(Math.max(imageScale - 0.1, 0.1));
  };

  const handleZoomIn = () => {
    setImageScale(imageScale + 0.1);
  };

  // 旋转图片
  const handleRotate = () => {
    setImageRotation(imageRotation + 90); // 每次旋转90度
  };
  const handleCancel = () => {
    setImageScale(1);
    setImageRotation(0);
    setVisible(false);
  };

  // 新增函数，用于触发图片锐化处理
  const handleSharpenImage = async () => {
    try {
      const sharpenedImage = await fetchSharpenImage(originalImage);
      setCurrentImage(sharpenedImage);
    } catch (error) {
      // 这里可以添加更详细的错误处理逻辑
      console.error('Error handling image sharpening:', error);
    }
  };

  // 新增函数，用于触发图片增强处理
  const handleEnhanceImage = async () => {
    try {
      const enhanceImage = await fetchEnhanceImage(originalImage);
      setCurrentImage(enhanceImage);
    } catch (error) {
      // 这里可以添加更详细的错误处理逻辑
      console.error('Error handling image sharpening:', error);
    }
  };

  // 处理比较按钮点击事件
  const handleCompareClick = () => {
    setVisibleCompare(true);
  };

  const handleCompareImages = async () => {
    setLoading(true); // 开始加载
    setMaskVisible(true); // 显示遮罩层
    setVisibleCompare(false);
    if (image1 && image2) {
      try {
        // 保存原图的base64数据
        // setOriginalImage1(URL.createObjectURL(image1));
        // setOriginalImage2(URL.createObjectURL(image2));

        const formData = new FormData();
        formData.append('image1', image1);
        formData.append('image2', image2);

        const response = await diffImg(formData);
        // 假设后端返回的是base64编码的图片数据
        // const base64Image = response.data.image;
        const {
          diff_base64,
          image1_jpg_base64,
          image2_jpg_base64,
          image1_base64,
          image2_base64
        } = response.data;
        // console.log("+++++++++++++++++++++++++",diff_base64.type)
        // 使用新的状态来控制图片展示模态框
        setImageModalVisible(true); // 显示图片模态框
        setDisplayImage(`data:image/jpeg;base64,${diff_base64}`); // 设置要展示的图片
        // 检查image1和image2是否为tif格式
        console.log(image1.type)
        console.log(image2.type)
        if (image1.type === 'image/tiff' || image1.type === 'image/tif') {
          setOriginalImage1(`data:image/jpeg;base64,${image1_jpg_base64}`);
        } else{
          setOriginalImage1(`data:image/jpeg;base64,${image1_base64}`);
        }
        if (image2.type === 'image/tiff' || image2.type === 'image/tif') {
          setOriginalImage2(`data:image/jpeg;base64,${image2_jpg_base64}`);
        } else{
          setOriginalImage2(`data:image/jpeg;base64,${image2_base64}`);
        }
        setLoading(false); // 结束加载
        setMaskVisible(false); // 加载完成后隐藏遮罩层
      } catch (error) {
        console.error('Error comparing images:', error);
        setLoading(false); // 结束加载
        setMaskVisible(false); // 加载完成后隐藏遮罩层
      }
    }
    setVisibleCompare(false);
  };



  const handleRestoreOriginal = () => {
    setCurrentImage(originalImage); // 恢复为原始图片的URL
  };

// 添加删除函数
  const handleDelete = async (id) => {
    console.log(id)
    try {
      const response = await deletePicture(id)
      if (response) {
        // 假设后端响应包含 success 字段
        // 刷新表格数据
        const newData = await dataGet.getPicData();
        setData(newData);
      } else {
        throw new Error(response.data.message || 'Delete failed');
      }
    } catch (error) {
      console.error('Error deleting record:', error);
      // 可以在这里添加错误处理逻辑，例如提示用户
    }
  };

  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      key: 'index',
      render: (_, __, index) => (pagination.current - 1) * pagination.pageSize + index + 1, // 计算当前项的序号
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Image',
      key: 'image',
      render: (text, record) => (
        <img
          src={record.image}
          alt="Image"
          style={{ width: '50px', height: '50px', cursor: 'pointer' }}
          onClick={() => {
            setOriginalImage(record.image); // 保存原始图片的URL
            setCurrentImage(record.image);
            setVisible(true);
          }}
        />
      ),
    },
    {
      title: '操作',
      key: 'operation',
      render: (text, record) => (
        <div>
          <Button
            type="primary"
            onClick={() => handleDownload(record)}
            className={styles.beautifulTableOperation}
          >
            下载
          </Button>
          <Button
            type="primary"
            onClick={() => handleDelete(record.id)}
            className={styles.beautifulTableOperation}
          >
            删除
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div style={{float: "right"}}>
        <AddUserForm onAddUserSuccess={showAll}/>
      </div>
      <Button type="primary" onClick={showAll}>
        全部信息
      </Button>&nbsp;&nbsp;&nbsp;
      <Button type="primary" onClick={handleCompareClick}>
        影像变化
      </Button>
      <div className={styles.search}>
        <Input
          placeholder="Search by name"
          onChange={(e) => setSearchText(e.target.value)}
          value={searchText} // 点击搜索后input标签内的数据消失
          style={{marginRight: '10px', width: 'auto'}} // 设置宽度为自动，并确保有足够的空间
        />
        <Button type="primary" onClick={handleSearch}>
          搜索
        </Button>
        <span> &nbsp;</span>
      </div>
      <Table
        columns={columns}
        dataSource={data}
        className={styles.beautifulTable}
        rowClassName={styles.beautifulTableRow}
        // ...其他属性
        pagination={{
          pageSize: 7, // 每页显示条目个数
          total: data.length, // 数据总数
        }}
        onChange={handleTableChange} // 表格变化回调
        rowKey={record => record.key} // 指定rowKey为record.key，确保每行的唯一性
      />

      {/*<Modal*/}
      {/*  title="影像变化"*/}
      {/*  visible={visibleCompare}*/}
      {/*  onCancel={() => setVisibleCompare(false)}*/}
      {/*  footer={null}*/}
      {/*>*/}
      {/*  <Input type="file" accept="image/*" onChange={e => setImage1(e.target.files[0])}/>*/}
      {/*  <Input type="file" accept="image/*" onChange={e => setImage2(e.target.files[0])}/>*/}
      {/*  <Button type="primary" onClick={handleCompareImages} block>*/}
      {/*    确定*/}
      {/*  </Button>*/}
      {/*</Modal>*/}
      <Modal
        title="影像变化"
        visible={visibleCompare}
        onCancel={() => setVisibleCompare(false)}
        footer={null}
      >
        <Input type="file" accept="image/*" onChange={e => setImage1(e.target.files[0])} />
        <Input type="file" accept="image/*" onChange={e => setImage2(e.target.files[0])} />
        <Button
          type="primary"
          onClick={handleCompareImages}
          block
          disabled={!image1 || !image2}
        >
          确定
        </Button>
      </Modal>


      {/*<div style={{ position: 'relative' }}>*/}
      {/*    {maskVisible && (*/}
      {/*      <div className={styles.mask} onClick={() => setMaskVisible(false)}>*/}
      {/*        /!* 点击遮罩层不关闭模态框，如果需要禁止操作，可以添加更多的逻辑 *!/*/}
      {/*      </div>*/}
      {/*    )}*/}
      {/*  <Spin*/}
      {/*    spinning={loading}*/}
      {/*    tip="请稍后,图片加载中..."*/}
      {/*    size="large"*/}
      {/*    style={{*/}
      {/*      position: 'absolute',*/}
      {/*      top: '40%', // 调整top的值来改变Spin组件的位置*/}
      {/*      left: '45%',*/}
      {/*      transform: 'translate(-50%, -50%)',*/}
      {/*      zIndex: 1001, // 确保Spin组件在遮罩层之上*/}
      {/*  }}*/}
      {/*  >*/}
      {/*    /!* 这里是ImageModal的展示条件，确保在loading为false时才显示 *!/*/}
      {/*    {!loading && (*/}
      {/*      <ImageModal*/}
      {/*        visible={imageModalVisible}*/}
      {/*        onCancel={() => setImageModalVisible(false)}*/}
      {/*        base64Image={displayImage}*/}
      {/*        setImageScale={setImageScale}*/}
      {/*        imageScale={imageScale}*/}
      {/*        originalImage1={originalImage1}*/}
      {/*        originalImage2={originalImage2}*/}
      {/*        loading={loading}*/}
      {/*      />*/}
      {/*    )}*/}
      {/*  </Spin>*/}
      {/*</div>*/}

      <div style={{position: 'relative', height: '100vh', width: '100vw'}}>
        {(maskVisible || loading) && (
          <div
            className={styles.mask}
            onClick={() => !loading && setMaskVisible(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 1000,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            {loading && (
              <Spin
                spinning={loading}
                tip="请稍后,图片加载中..."
                size="large"
                style={{
                  fontSize: '18px',
                  color: '#fff'
                }}
              />
            )}
          </div>
        )}

        {!loading && (
          <ImageModal
            visible={imageModalVisible}
            onCancel={() => setImageModalVisible(false)}
            base64Image={displayImage}
            setImageScale={setImageScale}
            imageScale={imageScale}
            originalImage1={originalImage1}
            originalImage2={originalImage2}
            loading={loading}
          />
        )}
      </div>

      <Modal
        title="Image Viewer"
        visible={visible}
        onCancel={handleCancel}
        width="80%"
        bodyStyle={{
          padding: '0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column'
        }}
        footer={null}
      >
        <div className={styles.enlargedImage}>
          <img
            src={currentImage}
            alt="Enlarged Image"
            style={{
              maxWidth: '100%',
              maxHeight: '80vh',
              transform: `scale(${imageScale}) rotate(${imageRotation}deg)`,
              transformOrigin: 'center',
              cursor: 'pointer',
            }}
            onClick={(e) => e.stopPropagation()}
            onWheel={handleWheel} // 添加鼠标滚轮事件监听
          />
        </div>
        <div className={styles.buttonStyle}>
          <Button shape="circle" icon="-" onClick={handleZoomOut} disabled={imageScale <= 1}
                  style={{marginRight: '8px'}}/>
          <Button shape="circle" icon="+" onClick={handleZoomIn} style={{marginRight: '8px'}}/>
          <Button shape="circle" icon="R" onClick={handleRotate} style={{marginRight: '8px'}}/> {/* 添加旋转按钮 */}
          <Button type="default" onClick={handleCancel}>Close</Button>
          <div>
            <Button type="default" onClick={handleSharpenImage}>
              锐化
            </Button>
            <Button type="default" onClick={handleEnhanceImage}>
              增强
            </Button>
            {/* 新增的原图按钮 */}
            <Button type="default" onClick={handleRestoreOriginal}>
              原图
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DataList;
