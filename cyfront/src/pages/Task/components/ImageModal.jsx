
// 版本一，框选区域不叠加---------------------------------------------------------------
// 版本一，框选区域不叠加---------------------------------------------------------------
// 版本一，框选区域不叠加---------------------------------------------------------------

// import {Button, Modal} from "antd";
// import React, {useEffect, useState} from 'react';
// import styles from "@/pages/Task/style.less";
// import useImage from '@/pages/Task/useImage';
// import axios from "axios";
//
// const ImageModal = ({ visible, onCancel, base64Image, setImageScale, imageScale,originalImage1,
//                       originalImage2 }) => {
//   const { displayImage, setDisplayImage } = useImage();
//   const [recentAction, setRecentAction] = useState('compare'); // 初始化为 'compare'
//
//   useEffect(() => {
//     if (!visible) {
//       setImageScale(1); // 重置为默认值
//       setRecentAction('compare'); // 关闭模态框时将 recentAction 重置为 'compare'
//     }
//   }, [visible, setImageScale]);
//
//   //---------------------------------------------------------------------------
//
//   const [isSelecting, setIsSelecting] = useState(false);
//   const [selectionStart, setSelectionStart] = useState(null);
//   const [selectionEnd, setSelectionEnd] = useState(null);
//
//   const handleMouseDown = (e) => {
//     setIsSelecting(true);
//     // 计算相对于图片的坐标
//     const rect = e.target.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;
//     setSelectionStart({ x, y });
//   };
//
//   const handleMouseMove = (e) => {
//     if (isSelecting) {
//       // 计算相对于图片的坐标
//       const rect = e.target.getBoundingClientRect();
//       const x = e.clientX - rect.left;
//       const y = e.clientY - rect.top;
//       setSelectionEnd({ x, y });
//     }
//   };
//
//   const handleMouseUp = () => {
//     if (isSelecting) {
//       // 发送框选区域坐标和图片到后端
//       sendSelectionToBackend(selectionStart, selectionEnd, base64Image);
//       setIsSelecting(false);
//       setSelectionEnd(null);
//     }
//   };
//
//   const sendSelectionToBackend = (start, end, image) => {
//     // 将坐标和base64图片数据发送到后端
//     const data = new FormData();
//     data.append('selectionStart', JSON.stringify(start));
//     data.append('selectionEnd', JSON.stringify(end));
//     data.append('image', image);
//
//     axios.post('/api/PicSelect/', data)
//       .then(response => {
//         // 假设后端返回修改后的图片base64编码
//         // setDisplayImage(response.data.modifiedImage);
//         setDisplayImage('data:image/jpeg;base64,' + response.data.modifiedImage);
//         setRecentAction('selection'); // 更新最近的操作为 'selection'
//       })
//       .catch(error => {
//         console.error('Error sending selection to backend:', error);
//       });
//   };
//
//   return (
//     <Modal
//       title="差值图片"
//       visible={visible}
//       onCancel={onCancel}
//       width="80%"
//       bodyStyle={{
//         padding: '0',
//         display: 'flex',
//         flexDirection: 'column', // 使用column来垂直排列图片
//         height: 'auto', // 高度自适应内容，但可以设置最大高度限制
//         minHeight: '600px', // 最大高度限制，根据需要调整
//         margin: 'auto', // 模态框在视口中垂直和水平居中
//         overflow: 'auto', // 如果内容超出模态框，允许滚动
//       }}
//       footer={null}
//     >
//       <div
//         className={styles.enlargedImage}
//         style={{
//           display: 'flex',
//           justifyContent: 'flex-start',
//           width: '100%',
//           marginBottom: '20px'
//         }}
//       >
//         {/* 展示原图1 */}
//         <div style={{flex: 1, textAlign: 'center', marginRight: '10px'}}>
//           <img
//             src={originalImage1}
//             alt="原始图像1"
//             style={{
//               maxWidth: '50%', // 限制图片宽度为容器的30%
//               // maxWidth: '30%', // 限制图片宽度为容器的30%
//               maxHeight: '80vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//
//         {/*<div style={{flex: 1, textAlign: 'center', marginLeft: '-200px'}}>*/}
//         <div style={{flex: 1, textAlign: 'center', marginLeft: '10px'}}>
//           <img
//             src={originalImage2}
//             alt="原始图像2"
//             style={{
//               maxWidth: '50%',
//               // maxWidth: '30%', // 限制图片宽度为容器的30%
//               maxHeight: '80vh',
//               transform: `scale(${imageScale}`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//       </div>
//       <div
//         className={styles.enlargedImage}
//         style={{position: 'relative', cursor: isSelecting ? 'crosshair' : 'default'}}
//       >
//         <img
//           onMouseDown={handleMouseDown}
//           onMouseMove={handleMouseMove}
//           onMouseUp={handleMouseUp}
//           // src={base64Image}
//           src={recentAction === 'selection' ? displayImage : base64Image} // 根据最近的操作来显示图片
//           alt="Processed Image"
//           style={{
//             maxWidth: '100%',
//             maxHeight: '80vh',
//             transform: `scale(${imageScale})`,
//             transformOrigin: 'center',
//             cursor: 'crosshair', // 设置鼠标样式为十字准线
//           }}
//         />
//         {selectionStart && selectionEnd && (
//           <div
//             className={styles.transparentRedBorder}
//             style={{
//               position: 'absolute',
//               left: `${selectionStart.x}px`,
//               top: `${selectionStart.y}px`,
//               width: `${selectionEnd.x - selectionStart.x}px`,
//               height: `${selectionEnd.y - selectionStart.y}px`,
//               border: '2px solid rgba(255, 0, 0, 0.5)', // 透明红色边框
//             }}
//           />
//         )}
//       </div>
//     </Modal>
//
//   );
// };
//
// export default ImageModal;







// 版本二，框选区域叠加---------------------------------------------------------------
// 版本二，框选区域叠加---------------------------------------------------------------
// 版本二，框选区域叠加---------------------------------------------------------------

// import { Button, Modal } from "antd";
// import React, { useEffect, useState } from 'react';
// import styles from "@/pages/Task/style.less";
// import useImage from '@/pages/Task/useImage';
// import axios from "axios";
//
// const ImageModal = ({ visible, onCancel, base64Image, setImageScale, imageScale, originalImage1, originalImage2 }) => {
//   const { displayImage, setDisplayImage } = useImage();
//   const [recentAction, setRecentAction] = useState('compare'); // 初始化为 'compare'
//
//   useEffect(() => {
//     if (visible) {
//       setDisplayImage(base64Image); // 每次模态框打开时将显示图片重置为新的base64Image
//       setImageScale(1); // 重置为默认值
//       setRecentAction('compare'); // 关闭模态框时将 recentAction 重置为 'compare'
//     }
//   }, [visible, base64Image, setImageScale, setDisplayImage]);
//
//   //---------------------------------------------------------------------------
//   const [isSelecting, setIsSelecting] = useState(false);
//   const [selectionStart, setSelectionStart] = useState(null);
//   const [selectionEnd, setSelectionEnd] = useState(null);
//
//   const handleMouseDown = (e) => {
//     setIsSelecting(true);
//     // 计算相对于图片的坐标
//     const rect = e.target.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;
//     setSelectionStart({ x, y });
//   };
//
//   const handleMouseMove = (e) => {
//     if (isSelecting) {
//       // 计算相对于图片的坐标
//       const rect = e.target.getBoundingClientRect();
//       const x = e.clientX - rect.left;
//       const y = e.clientY - rect.top;
//       setSelectionEnd({ x, y });
//     }
//   };
//
//   const handleMouseUp = () => {
//     if (isSelecting) {
//       // 发送框选区域坐标和图片到后端
//       sendSelectionToBackend(selectionStart, selectionEnd, displayImage);
//       setIsSelecting(false);
//       setSelectionEnd(null);
//     }
//   };
//
//   const sendSelectionToBackend = (start, end, image) => {
//     // 将坐标和base64图片数据发送到后端
//     const data = new FormData();
//     data.append('selectionStart', JSON.stringify(start));
//     data.append('selectionEnd', JSON.stringify(end));
//     data.append('image', image);
//
//     axios.post('/api/PicSelect/', data)
//       .then(response => {
//         // 假设后端返回修改后的图片base64编码
//         setDisplayImage('data:image/jpeg;base64,' + response.data.modifiedImage);
//         setRecentAction('selection'); // 更新最近的操作为 'selection'
//       })
//       .catch(error => {
//         console.error('Error sending selection to backend:', error);
//       });
//   };
//
//   return (
//     <Modal
//       title="差值图片"
//       visible={visible}
//       onCancel={onCancel}
//       width="80%"
//       bodyStyle={{
//         padding: '0',
//         display: 'flex',
//         flexDirection: 'column', // 使用column来垂直排列图片
//         height: 'auto', // 高度自适应内容，但可以设置最大高度限制
//         minHeight: '600px', // 最大高度限制，根据需要调整
//         margin: 'auto', // 模态框在视口中垂直和水平居中
//         overflow: 'auto', // 如果内容超出模态框，允许滚动
//       }}
//       footer={null}
//     >
//       <div
//         className={styles.enlargedImage}
//         style={{
//           display: 'flex',
//           justifyContent: 'flex-start',
//           width: '100%',
//           marginBottom: '20px'
//         }}
//       >
//         {/* 展示原图1 */}
//         <div style={{ flex: 1, textAlign: 'center', marginRight: '10px' }}>
//           <img
//             src={originalImage1}
//             alt="原始图像1"
//             style={{
//               maxWidth: '50%', // 限制图片宽度为容器的30%
//               maxHeight: '80vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//
//         <div style={{ flex: 1, textAlign: 'center', marginLeft: '10px' }}>
//           <img
//             src={originalImage2}
//             alt="原始图像2"
//             style={{
//               maxWidth: '50%',
//               maxHeight: '80vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//       </div>
//       <div
//         className={styles.enlargedImage}
//         style={{ position: 'relative', cursor: isSelecting ? 'crosshair' : 'default' }}
//       >
//         <img
//           onMouseDown={handleMouseDown}
//           onMouseMove={handleMouseMove}
//           onMouseUp={handleMouseUp}
//           src={displayImage} // 使用当前显示的图片
//           alt="Processed Image"
//           style={{
//             maxWidth: '100%',
//             maxHeight: '80vh',
//             transform: `scale(${imageScale})`,
//             transformOrigin: 'center',
//             cursor: 'crosshair', // 设置鼠标样式为十字准线
//           }}
//         />
//         {selectionStart && selectionEnd && (
//           <div
//             className={styles.transparentRedBorder}
//             style={{
//               position: 'absolute',
//               left: `${selectionStart.x}px`,
//               top: `${selectionStart.y}px`,
//               width: `${selectionEnd.x - selectionStart.x}px`,
//               height: `${selectionEnd.y - selectionStart.y}px`,
//               border: '2px solid rgba(255, 0, 0, 0.5)', // 透明红色边框
//             }}
//           />
//         )}
//       </div>
//     </Modal>
//   );
// };
//
// export default ImageModal;






// 版本三，添加开关框选按钮---------------------------------------------------------------
// 版本三，添加开关框选按钮---------------------------------------------------------------
// 版本三，添加开关框选按钮---------------------------------------------------------------

// import { Button, Modal } from "antd";
// import React, { useEffect, useState } from 'react';
// import styles from "@/pages/Task/style.less";
// import useImage from '@/pages/Task/useImage';
// import axios from "axios";
//
// const ImageModal = ({ visible, onCancel, base64Image, setImageScale, imageScale, originalImage1, originalImage2 }) => {
//   const { displayImage, setDisplayImage } = useImage();
//   const [recentAction, setRecentAction] = useState('compare'); // 初始化为 'compare'
//   const [isSelectingMode, setIsSelectingMode] = useState(false); // 初始化为非框选模式
//
//   useEffect(() => {
//     if (visible) {
//       setDisplayImage(base64Image); // 每次模态框打开时将显示图片重置为新的base64Image
//       setImageScale(1); // 重置为默认值
//       setRecentAction('compare'); // 关闭模态框时将 recentAction 重置为 'compare'
//       setIsSelectingMode(false); // 关闭模态框时重置框选模式
//     }
//   }, [visible, base64Image, setImageScale, setDisplayImage]);
//
//   //---------------------------------------------------------------------------
//   const [isSelecting, setIsSelecting] = useState(false);
//   const [selectionStart, setSelectionStart] = useState(null);
//   const [selectionEnd, setSelectionEnd] = useState(null);
//
//   const handleMouseDown = (e) => {
//     if (isSelectingMode) {
//       setIsSelecting(true);
//       // 计算相对于图片的坐标
//       const rect = e.target.getBoundingClientRect();
//       const x = e.clientX - rect.left;
//       const y = e.clientY - rect.top;
//       setSelectionStart({ x, y });
//     }
//   };
//
//   const handleMouseMove = (e) => {
//     if (isSelecting && isSelectingMode) {
//       // 计算相对于图片的坐标
//       const rect = e.target.getBoundingClientRect();
//       const x = e.clientX - rect.left;
//       const y = e.clientY - rect.top;
//       setSelectionEnd({ x, y });
//     }
//   };
//
//   const handleMouseUp = () => {
//     if (isSelecting && isSelectingMode) {
//       // 发送框选区域坐标和图片到后端
//       sendSelectionToBackend(selectionStart, selectionEnd, displayImage);
//       setIsSelecting(false);
//       setSelectionEnd(null);
//     }
//   };
//
//   const sendSelectionToBackend = (start, end, image) => {
//     // 将坐标和base64图片数据发送到后端
//     const data = new FormData();
//     data.append('selectionStart', JSON.stringify(start));
//     data.append('selectionEnd', JSON.stringify(end));
//     data.append('image', image);
//
//     axios.post('/api/PicSelect/', data)
//       .then(response => {
//         // 假设后端返回修改后的图片base64编码
//         setDisplayImage('data:image/jpeg;base64,' + response.data.modifiedImage);
//         setRecentAction('selection'); // 更新最近的操作为 'selection'
//       })
//       .catch(error => {
//         console.error('Error sending selection to backend:', error);
//       });
//   };
//
//   return (
//     <Modal
//       title="差值图片"
//       visible={visible}
//       onCancel={onCancel}
//       width="80%"
//       bodyStyle={{
//         padding: '0',
//         display: 'flex',
//         flexDirection: 'column', // 使用column来垂直排列图片
//         height: 'auto', // 高度自适应内容，但可以设置最大高度限制
//         minHeight: '600px', // 最大高度限制，根据需要调整
//         margin: 'auto', // 模态框在视口中垂直和水平居中
//         overflow: 'auto', // 如果内容超出模态框，允许滚动
//       }}
//       footer={null}
//     >
//       <div
//         style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px' }}
//       >
//         <Button
//           type={isSelectingMode ? "primary" : "default"}
//           onClick={() => setIsSelectingMode(!isSelectingMode)}
//         >
//           {isSelectingMode ? "关闭框选" : "开始框选"}
//         </Button>
//       </div>
//       <div
//         className={styles.enlargedImage}
//         style={{
//           display: 'flex',
//           justifyContent: 'flex-start',
//           width: '100%',
//           marginBottom: '20px'
//         }}
//       >
//         {/* 展示原图1 */}
//         <div style={{ flex: 1, textAlign: 'center', marginRight: '10px' }}>
//           <img
//             src={originalImage1}
//             alt="原始图像1"
//             style={{
//               maxWidth: '50%', // 限制图片宽度为容器的50%
//               maxHeight: '80vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//
//         <div style={{ flex: 1, textAlign: 'center', marginLeft: '10px' }}>
//           <img
//             src={originalImage2}
//             alt="原始图像2"
//             style={{
//               maxWidth: '50%',
//               maxHeight: '80vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//       </div>
//       <div
//         className={styles.enlargedImage}
//         style={{ position: 'relative', cursor: isSelectingMode ? 'crosshair' : 'default' }}
//       >
//         <img
//           onMouseDown={handleMouseDown}
//           onMouseMove={handleMouseMove}
//           onMouseUp={handleMouseUp}
//           src={displayImage} // 使用当前显示的图片
//           alt="Processed Image"
//           style={{
//             maxWidth: '100%',
//             maxHeight: '80vh',
//             transform: `scale(${imageScale})`,
//             transformOrigin: 'center',
//             cursor: isSelectingMode ? 'crosshair' : 'pointer', // 根据框选模式设置鼠标样式
//           }}
//         />
//         {selectionStart && selectionEnd && (
//           <div
//             className={styles.transparentRedBorder}
//             style={{
//               position: 'absolute',
//               left: `${selectionStart.x}px`,
//               top: `${selectionStart.y}px`,
//               width: `${selectionEnd.x - selectionStart.x}px`,
//               height: `${selectionEnd.y - selectionStart.y}px`,
//               border: '2px solid rgba(255, 0, 0, 0.5)', // 透明红色边框
//             }}
//           />
//         )}
//       </div>
//     </Modal>
//   );
// };
//
// export default ImageModal;



// 版本四，改进了图片尺寸带来的影像---------------------------------------------------------------
// 版本四，改进了图片尺寸带来的影像---------------------------------------------------------------
// 版本四，改进了图片尺寸带来的影像---------------------------------------------------------------

// import { Button, Modal } from "antd";
// import React, { useEffect, useState } from 'react';
// import styles from "@/pages/Task/style.less";
// import useImage from '@/pages/Task/useImage';
// import axios from "axios";
//
// const ImageModal = ({ visible, onCancel, base64Image, setImageScale, imageScale, originalImage1, originalImage2 }) => {
//   const { displayImage, setDisplayImage } = useImage();
//   const [recentAction, setRecentAction] = useState('compare'); // 初始化为 'compare'
//   const [isSelectingMode, setIsSelectingMode] = useState(false); // 初始化为非框选模式
//
//   useEffect(() => {
//     if (visible) {
//       setDisplayImage(base64Image); // 每次模态框打开时将显示图片重置为新的base64Image
//       setImageScale(1); // 重置为默认值
//       setRecentAction('compare'); // 关闭模态框时将 recentAction 重置为 'compare'
//       setIsSelectingMode(false); // 关闭模态框时重置框选模式
//     }
//   }, [visible, base64Image, setImageScale, setDisplayImage]);
//
//   //---------------------------------------------------------------------------
//   const [isSelecting, setIsSelecting] = useState(false);
//   const [selectionStart, setSelectionStart] = useState(null);
//   const [selectionEnd, setSelectionEnd] = useState(null);
//
//   const handleMouseDown = (e) => {
//     if (isSelectingMode) {
//       setIsSelecting(true);
//       const { x, y } = getRelativeCoordinates(e);
//       setSelectionStart({ x, y });
//     }
//   };
//
//   const handleMouseMove = (e) => {
//     if (isSelecting && isSelectingMode) {
//       const { x, y } = getRelativeCoordinates(e);
//       setSelectionEnd({ x, y });
//     }
//   };
//
//   const handleMouseUp = (e) => {
//     if (isSelecting && isSelectingMode) {
//       const { x, y } = getRelativeCoordinates(e);
//       setSelectionEnd({ x, y });
//       sendSelectionToBackend(selectionStart, { x, y }, displayImage);
//       setIsSelecting(false);
//       setSelectionEnd(null);
//     }
//   };
//
//   const getRelativeCoordinates = (e) => {
//     const img = e.target;
//     const rect = img.getBoundingClientRect();
//     const x = (e.clientX - rect.left) * (img.naturalWidth / rect.width);
//     const y = (e.clientY - rect.top) * (img.naturalHeight / rect.height);
//     return { x, y };
//   };
//
//   const sendSelectionToBackend = (start, end, image) => {
//     const data = new FormData();
//     data.append('selectionStart', JSON.stringify(start));
//     data.append('selectionEnd', JSON.stringify(end));
//     data.append('image', image);
//
//     axios.post('/api/PicSelect/', data)
//       .then(response => {
//         setDisplayImage('data:image/jpeg;base64,' + response.data.modifiedImage);
//         setRecentAction('selection'); // 更新最近的操作为 'selection'
//       })
//       .catch(error => {
//         console.error('Error sending selection to backend:', error);
//       });
//   };
//
//   return (
//     <Modal
//       title="差值图片"
//       visible={visible}
//       onCancel={onCancel}
//       width="80%"
//       bodyStyle={{
//         padding: '0',
//         display: 'flex',
//         flexDirection: 'row',
//         height: 'auto',
//         minHeight: '600px',
//         margin: 'auto',
//         overflow: 'auto',
//       }}
//       footer={null}
//     >
//       <div style={{ display: 'flex', flexDirection: 'column', width: 'calc(50% - 10px)', marginRight: '20px' }}>
//         <div style={{ flex: 1, textAlign: 'center', marginBottom: '10px' }}>
//           <img
//             src={originalImage1}
//             alt="原始图像1"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '40vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//         <div style={{ flex: 1, textAlign: 'center', marginTop: '10px' }}>
//           <img
//             src={originalImage2}
//             alt="原始图像2"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '40vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//       </div>
//       <div style={{ display: 'flex', flexDirection: 'column', width: 'calc(50% - 10px)' }}>
//         <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px' }}>
//           <Button
//             type={isSelectingMode ? "primary" : "default"}
//             onClick={() => setIsSelectingMode(!isSelectingMode)}
//           >
//             {isSelectingMode ? "关闭框选" : "开始框选"}
//           </Button>
//         </div>
//         <div
//           className={styles.enlargedImage}
//           style={{ position: 'relative', cursor: isSelectingMode ? 'crosshair' : 'default' }}
//         >
//           <img
//             onMouseDown={handleMouseDown}
//             onMouseMove={handleMouseMove}
//             onMouseUp={handleMouseUp}
//             src={displayImage}
//             alt="Processed Image"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '80vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: isSelectingMode ? 'crosshair' : 'pointer',
//             }}
//           />
//           {selectionStart && selectionEnd && (
//             <div
//               className={styles.transparentRedBorder}
//               style={{
//                 position: 'absolute',
//                 left: `${selectionStart.x}px`,
//                 top: `${selectionStart.y}px`,
//                 width: `${selectionEnd.x - selectionStart.x}px`,
//                 height: `${selectionEnd.y - selectionStart.y}px`,
//                 border: '2px solid rgba(255, 0, 0, 0.5)',
//               }}
//             />
//           )}
//         </div>
//       </div>
//     </Modal>
//   );
// };
//
// export default ImageModal;



// 版本5 未解决不同尺寸图像的红框跟随问题------------------------------------------------------
// 版本5 未解决不同尺寸图像的红框跟随问题------------------------------------------------------
// 版本5 未解决不同尺寸图像的红框跟随问题------------------------------------------------------

// import { Button, Modal } from "antd";
// import React, { useEffect, useState } from 'react';
// import styles from "@/pages/Task/style.less";
// import useImage from '@/pages/Task/useImage';
// import axios from "axios";
//
// const ImageModal = ({ visible, onCancel, base64Image, setImageScale, imageScale, originalImage1, originalImage2 }) => {
//   const { displayImage, setDisplayImage } = useImage();
//   const [recentAction, setRecentAction] = useState('compare');
//   const [isSelectingMode, setIsSelectingMode] = useState(false);
//
//   useEffect(() => {
//     if (visible) {
//       setDisplayImage(base64Image);
//       setImageScale(1);
//       setRecentAction('compare');
//       setIsSelectingMode(false);
//     }
//   }, [visible, base64Image, setImageScale, setDisplayImage]);
//
//   //---------------------------------------------------------------------------
//   const [isSelecting, setIsSelecting] = useState(false);
//   const [selectionStart, setSelectionStart] = useState(null);
//   const [selectionEnd, setSelectionEnd] = useState(null);
//
//   const handleMouseDown = (e) => {
//     if (isSelectingMode) {
//       setIsSelecting(true);
//       const { displayCoords, actualCoords } = getRelativeCoordinates(e);
//       setSelectionStart({ displayCoords, actualCoords });
//       setSelectionEnd({ displayCoords, actualCoords });
//     }
//   };
//
//   const handleMouseMove = (e) => {
//     if (isSelecting && isSelectingMode) {
//       const { displayCoords, actualCoords } = getRelativeCoordinates(e);
//       setSelectionEnd({ displayCoords, actualCoords });
//     }
//   };
//
//   const handleMouseUp = () => {
//     if (isSelecting && isSelectingMode) {
//       sendSelectionToBackend(selectionStart.actualCoords, selectionEnd.actualCoords, displayImage);
//       setIsSelecting(false);
//       // Reset selection coordinates to hide the red box
//       setSelectionStart(null);
//       setSelectionEnd(null);
//     }
//   };
//
//   const getRelativeCoordinates = (e) => {
//     const img = e.target;
//     const rect = img.getBoundingClientRect();
//     const xDisplay = e.clientX - rect.left;
//     const yDisplay = e.clientY - rect.top;
//     const xActual = (xDisplay / rect.width) * img.naturalWidth;
//     const yActual = (yDisplay / rect.height) * img.naturalHeight;
//     return { displayCoords: { x: xDisplay, y: yDisplay }, actualCoords: { x: xActual, y: yActual } };
//   };
//
//   const sendSelectionToBackend = (start, end, image) => {
//     const data = new FormData();
//     data.append('selectionStart', JSON.stringify(start));
//     data.append('selectionEnd', JSON.stringify(end));
//     data.append('image', image);
//
//     axios.post('/api/PicSelect/', data)
//       .then(response => {
//         setDisplayImage('data:image/jpeg;base64,' + response.data.modifiedImage);
//         setRecentAction('selection');
//       })
//       .catch(error => {
//         console.error('Error sending selection to backend:', error);
//       });
//   };
//
//   return (
//     <Modal
//       title="差值图片"
//       visible={visible}
//       onCancel={onCancel}
//       width="80%"
//       bodyStyle={{
//         padding: '0',
//         display: 'flex',
//         flexDirection: 'row',
//         height: 'auto',
//         minHeight: '600px',
//         margin: 'auto',
//         overflow: 'auto',
//       }}
//       footer={null}
//     >
//       <div style={{ display: 'flex', flexDirection: 'column', width: 'calc(50% - 10px)', marginRight: '20px' }}>
//         <div style={{ flex: 1, textAlign: 'center', marginBottom: '10px' }}>
//           <img
//             src={originalImage1}
//             alt="原始图像1"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '40vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//         <div style={{ flex: 1, textAlign: 'center', marginTop: '10px' }}>
//           <img
//             src={originalImage2}
//             alt="原始图像2"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '40vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//       </div>
//       <div style={{ display: 'flex', flexDirection: 'column', width: 'calc(50% - 10px)' }}>
//         <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px' }}>
//           <Button
//             type={isSelectingMode ? "primary" : "default"}
//             onClick={() => setIsSelectingMode(!isSelectingMode)}
//           >
//             {isSelectingMode ? "关闭框选" : "开始框选"}
//           </Button>
//         </div>
//         <div
//           className={styles.enlargedImage}
//           style={{ position: 'relative', cursor: isSelectingMode ? 'crosshair' : 'default' }}
//         >
//           <img
//             onMouseDown={handleMouseDown}
//             onMouseMove={handleMouseMove}
//             onMouseUp={handleMouseUp}
//             src={displayImage}
//             alt="Processed Image"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '80vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: isSelectingMode ? 'crosshair' : 'pointer',
//             }}
//           />
//           {selectionStart && selectionEnd && (
//             <div
//               className={styles.transparentRedBorder}
//               style={{
//                 position: 'absolute',
//                 left: `${Math.min(selectionStart.displayCoords.x, selectionEnd.displayCoords.x)}px`,
//                 top: `${Math.min(selectionStart.displayCoords.y, selectionEnd.displayCoords.y)}px`,
//                 width: `${Math.abs(selectionEnd.displayCoords.x - selectionStart.displayCoords.x)}px`,
//                 height: `${Math.abs(selectionEnd.displayCoords.y - selectionStart.displayCoords.y)}px`,
//                 border: '2px solid rgba(255, 0, 0, 0.5)',
//               }}
//             />
//           )}
//         </div>
//       </div>
//     </Modal>
//   );
// };
//
// export default ImageModal;


// 版本6 依旧没有解决不同尺寸的红框跟随问题=======================================================
// 版本6 依旧没有解决不同尺寸的红框跟随问题=======================================================
// 版本6 依旧没有解决不同尺寸的红框跟随问题=======================================================

// import { Button, Modal } from "antd";
// import React, { useEffect, useState } from 'react';
// import styles from "@/pages/Task/style.less";
// import useImage from '@/pages/Task/useImage';
// import axios from "axios";
//
// const ImageModal = ({ visible, onCancel, base64Image, setImageScale, imageScale, originalImage1, originalImage2 }) => {
//   const { displayImage, setDisplayImage } = useImage();
//   const [recentAction, setRecentAction] = useState('compare');
//   const [isSelectingMode, setIsSelectingMode] = useState(false);
//
//   useEffect(() => {
//     if (visible) {
//       setDisplayImage(base64Image);
//       setImageScale(1);
//       setRecentAction('compare');
//       setIsSelectingMode(false);
//     }
//   }, [visible, base64Image, setImageScale, setDisplayImage]);
//
//   //---------------------------------------------------------------------------
//   const [isSelecting, setIsSelecting] = useState(false);
//   const [selectionStart, setSelectionStart] = useState(null);
//   const [selectionEnd, setSelectionEnd] = useState(null);
//
//   const handleMouseDown = (e) => {
//     if (isSelectingMode) {
//       setIsSelecting(true);
//       const coords = getRelativeCoordinates(e);
//       setSelectionStart(coords);
//       setSelectionEnd(coords);
//     }
//   };
//
//   const handleMouseMove = (e) => {
//     if (isSelecting && isSelectingMode) {
//       const coords = getRelativeCoordinates(e);
//       setSelectionEnd(coords);
//     }
//   };
//
//   const handleMouseUp = () => {
//     if (isSelecting && isSelectingMode) {
//       sendSelectionToBackend(selectionStart, selectionEnd, displayImage);
//       setIsSelecting(false);
//       setSelectionStart(null);
//       setSelectionEnd(null);
//     }
//   };
//
//   const getRelativeCoordinates = (e) => {
//     const img = e.target;
//     const rect = img.getBoundingClientRect();
//     const x = ((e.clientX - rect.left) / rect.width) * img.naturalWidth;
//     const y = ((e.clientY - rect.top) / rect.height) * img.naturalHeight;
//     return { x, y, displayX: e.clientX - rect.left, displayY: e.clientY - rect.top };
//   };
//
//   const sendSelectionToBackend = (start, end, image) => {
//     const data = new FormData();
//     data.append('selectionStart', JSON.stringify(start));
//     data.append('selectionEnd', JSON.stringify(end));
//     data.append('image', image);
//
//     axios.post('/api/PicSelect/', data)
//       .then(response => {
//         setDisplayImage('data:image/jpeg;base64,' + response.data.modifiedImage);
//         setRecentAction('selection');
//       })
//       .catch(error => {
//         console.error('Error sending selection to backend:', error);
//       });
//   };
//
//   return (
//     <Modal
//       title="差值图片"
//       visible={visible}
//       onCancel={onCancel}
//       width="80%"
//       bodyStyle={{
//         padding: '0',
//         display: 'flex',
//         flexDirection: 'row',
//         height: 'auto',
//         minHeight: '600px',
//         margin: 'auto',
//         overflow: 'auto',
//       }}
//       footer={null}
//     >
//       <div>
//
//
//       </div>
//       <div style={{ display: 'flex', flexDirection: 'column', width: 'calc(50% - 10px)', marginRight: '20px' }}>
//         <div style={{ flex: 1, textAlign: 'center', marginBottom: '10px' }}>
//           <img
//             src={originalImage1}
//             alt="原始图像1"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '40vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//         <div style={{ flex: 1, textAlign: 'center', marginTop: '10px' }}>
//           <img
//             src={originalImage2}
//             alt="原始图像2"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '40vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: 'pointer',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           />
//         </div>
//       </div>
//       <div style={{ display: 'flex', flexDirection: 'column', width: 'calc(50% - 10px)' }}>
//         <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px' }}>
//           <Button
//             type={isSelectingMode ? "primary" : "default"}
//             onClick={() => setIsSelectingMode(!isSelectingMode)}
//           >
//             {isSelectingMode ? "关闭框选" : "开始框选"}
//           </Button>
//         </div>
//         <div
//           className={styles.enlargedImage}
//           style={{ position: 'relative', cursor: isSelectingMode ? 'crosshair' : 'default' }}
//         >
//           <img
//             onMouseDown={handleMouseDown}
//             onMouseMove={handleMouseMove}
//             onMouseUp={handleMouseUp}
//             src={displayImage}
//             alt="Processed Image"
//             style={{
//               maxWidth: '100%',
//               maxHeight: '80vh',
//               transform: `scale(${imageScale})`,
//               transformOrigin: 'center',
//               cursor: isSelectingMode ? 'crosshair' : 'pointer',
//             }}
//           />
//           {selectionStart && selectionEnd && (
//             <div
//               className={styles.transparentRedBorder}
//               style={{
//                 position: 'absolute',
//                 left: `${Math.min(selectionStart.displayX, selectionEnd.displayX)}px`,
//                 top: `${Math.min(selectionStart.displayY, selectionEnd.displayY)}px`,
//                 width: `${Math.abs(selectionEnd.displayX - selectionStart.displayX)}px`,
//                 height: `${Math.abs(selectionEnd.displayY - selectionStart.displayY)}px`,
//                 border: '2px solid rgba(255, 0, 0, 0.5)',
//               }}
//             />
//           )}
//         </div>
//       </div>
//     </Modal>
//   );
// };
//
// export default ImageModal;



// 版本6加载页面 =======================================================
// 版本6加载页面 =======================================================
// 版本6加载页面 =======================================================

// import {Button, Modal, Spin, Tooltip} from "antd";
// import React, { useEffect, useState } from 'react';
// import styles from "@/pages/Task/style.less";
// import useImage from '@/pages/Task/useImage';
// import axios from "axios";
//
// const ImageModal = ({ visible, onCancel, base64Image, setImageScale, imageScale, originalImage1, originalImage2,loading={loading} }) => {
//   const { displayImage, setDisplayImage } = useImage();
//   const [recentAction, setRecentAction] = useState('compare');
//   const [isSelectingMode, setIsSelectingMode] = useState(false);
//
//   useEffect(() => {
//     if (visible) {
//       setDisplayImage(base64Image);
//       setImageScale(1);
//       setRecentAction('compare');
//       setIsSelectingMode(false);
//     }
//   }, [visible, base64Image, setImageScale, setDisplayImage]);
//
//   //---------------------------------------------------------------------------
//   const [isSelecting, setIsSelecting] = useState(false);
//   const [selectionStart, setSelectionStart] = useState(null);
//   const [selectionEnd, setSelectionEnd] = useState(null);
//
//   const handleMouseDown = (e) => {
//     if (isSelectingMode) {
//       setIsSelecting(true);
//       const coords = getRelativeCoordinates(e);
//       setSelectionStart(coords);
//       setSelectionEnd(coords);
//     }
//   };
//
//   const handleMouseMove = (e) => {
//     if (isSelecting && isSelectingMode) {
//       const coords = getRelativeCoordinates(e);
//       setSelectionEnd(coords);
//     }
//   };
//
//   const handleMouseUp = () => {
//     if (isSelecting && isSelectingMode) {
//       sendSelectionToBackend(selectionStart, selectionEnd, displayImage);
//       setIsSelecting(false);
//       setSelectionStart(null);
//       setSelectionEnd(null);
//     }
//   };
//
//   const getRelativeCoordinates = (e) => {
//     const img = e.target;
//     const rect = img.getBoundingClientRect();
//     const x = ((e.clientX - rect.left) / rect.width) * img.naturalWidth;
//     const y = ((e.clientY - rect.top) / rect.height) * img.naturalHeight;
//     return { x, y, displayX: e.clientX - rect.left, displayY: e.clientY - rect.top };
//   };
//
//   const sendSelectionToBackend = (start, end, image) => {
//     const data = new FormData();
//     data.append('selectionStart', JSON.stringify(start));
//     data.append('selectionEnd', JSON.stringify(end));
//     data.append('image', image);
//
//     axios.post('/api/PicSelect/', data)
//       .then(response => {
//         setDisplayImage('data:image/jpeg;base64,' + response.data.modifiedImage);
//         setRecentAction('selection');
//       })
//       .catch(error => {
//         console.error('Error sending selection to backend:', error);
//       });
//   };
//
//   return (
//     <Modal
//       title="影像变化"
//       visible={visible}
//       onCancel={onCancel}
//       width="80%"
//       bodyStyle={{
//         padding: '0',
//         display: 'flex',
//         flexDirection: 'row',
//         justifyContent: 'center',
//         alignItems: 'center',
//         height: 'auto',
//         minHeight: '600px',
//         margin: 'auto',
//         overflow: 'auto',
//       }}
//       footer={null}
//     >
//       <span>
//       <div style={{ display: 'flex', justifyContent: "center", alignItems: "center", width: '100%' }}>
//         <div style={{ display: 'flex', flexDirection: 'column', width: '33%', marginRight: '20px', justifyContent: 'center', alignItems: 'center' }}>
//           <div style={{ textAlign: 'center', marginBottom: '10px', display: 'flex', justifyContent: 'right', alignItems: 'center' }}>
//             <img
//               src={originalImage1}
//               alt="原始图像1"
//               style={{
//                 maxWidth: '100%',
//                 maxHeight: '40vh',
//                 transform: `scale(${imageScale})`,
//                 transformOrigin: 'center',
//                 cursor: 'pointer',
//               }}
//               onClick={(e) => e.stopPropagation()}
//             />
//           </div>
//           <div style={{ textAlign: 'center', marginTop: '10px', display: 'flex', justifyContent: 'right', alignItems: 'center' }}>
//             <img
//               src={originalImage2}
//               alt="原始图像2"
//               style={{
//                 maxWidth: '100%',
//                 maxHeight: '40vh',
//                 transform: `scale(${imageScale})`,
//                 transformOrigin: 'center',
//                 cursor: 'pointer',
//               }}
//               onClick={(e) => e.stopPropagation()}
//             />
//           </div>
//         </div>
//         <div style={{ display: 'flex', flexDirection: 'column', width: '64%', justifyContent: 'center', alignItems: 'center' }}>
//           <div style={{ display: 'flex', justifyContent: 'center', padding: '10px' }}>
//             <Button
//               type={isSelectingMode ? "primary" : "default"}
//               onClick={() => setIsSelectingMode(!isSelectingMode)}
//             >
//               {/*{isSelectingMode ? "关闭框选" : "开始框选"}*/}
//               <Tooltip title={isSelectingMode ? "关闭框选模式" : "开始框选后，长按鼠标左键可以对变化区域进行框选修改"}>
//                   {isSelectingMode ? "关闭框选" : "开始框选"}
//               </Tooltip>
//             </Button>
//           </div>
//           <div
//             className={styles.enlargedImage}
//             style={{ position: 'relative', cursor: isSelectingMode ? 'crosshair' : 'default', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
//           >
//             <img
//               onMouseDown={handleMouseDown}
//               onMouseMove={handleMouseMove}
//               onMouseUp={handleMouseUp}
//               src={displayImage}
//               alt="Processed Image"
//               style={{
//                 maxWidth: '100%',
//                 maxHeight: '80vh',
//                 transform: `scale(${imageScale})`,
//                 transformOrigin: 'center',
//                 cursor: isSelectingMode ? 'crosshair' : 'pointer',
//               }}
//             />
//             {selectionStart && selectionEnd && (
//               <div
//                 className={styles.transparentRedBorder}
//                 style={{
//                   position: 'absolute',
//                   left: `${Math.min(selectionStart.displayX, selectionEnd.displayX)}px`,
//                   top: `${Math.min(selectionStart.displayY, selectionEnd.displayY)}px`,
//                   width: `${Math.abs(selectionEnd.displayX - selectionStart.displayX)}px`,
//                   height: `${Math.abs(selectionEnd.displayY - selectionStart.displayY)}px`,
//                   border: '2px solid rgba(255, 0, 0, 0.5)',
//                 }}
//               />
//             )}
//           </div>
//         </div>
//       </div>
//       </span>
//
//     </Modal>
//   );
// };
//
// export default ImageModal;



// 版本七 点击按钮自动取消红框=============================================
// 版本七 点击按钮自动取消红框=============================================
// 版本七 点击按钮自动取消红框=============================================

import {Button, Modal, Spin, Tooltip} from "antd";
import React, { useEffect, useState } from 'react';
import styles from "@/pages/Task/style.less";
import useImage from '@/pages/Task/useImage';
import axios from "axios";
import {ExclamationCircleOutlined} from "@ant-design/icons";

const ImageModal = ({ visible, onCancel, base64Image, setImageScale, imageScale, originalImage1, originalImage2, loading }) => {
  const { displayImage, setDisplayImage } = useImage();
  const [recentAction, setRecentAction] = useState('compare');
  const [isSelectingMode, setIsSelectingMode] = useState(false);

  useEffect(() => {
    if (visible) {
      setDisplayImage(base64Image);
      setImageScale(1);
      setRecentAction('compare');
      setIsSelectingMode(false);
    }
  }, [visible, base64Image, setImageScale, setDisplayImage]);

  //---------------------------------------------------------------------------
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectionStart, setSelectionStart] = useState(null);
  const [selectionEnd, setSelectionEnd] = useState(null);

  const handleMouseDown = (e) => {
    if (isSelectingMode) {
      setIsSelecting(true);
      const coords = getRelativeCoordinates(e);
      setSelectionStart(coords);
      setSelectionEnd(coords);
    }
  };

  const handleMouseMove = (e) => {
    if (isSelecting && isSelectingMode) {
      const coords = getRelativeCoordinates(e);
      setSelectionEnd(coords);
    }
  };

  const handleMouseUp = () => {
    if (isSelecting && isSelectingMode) {
      sendSelectionToBackend(selectionStart, selectionEnd, displayImage);
      setIsSelecting(false);
      setSelectionStart(null);
      setSelectionEnd(null);
    }
  };

  const getRelativeCoordinates = (e) => {
    const img = e.target;
    const rect = img.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * img.naturalWidth;
    const y = ((e.clientY - rect.top) / rect.height) * img.naturalHeight;
    return { x, y, displayX: e.clientX - rect.left, displayY: e.clientY - rect.top };
  };

  const sendSelectionToBackend = (start, end, image) => {
    const data = new FormData();
    data.append('selectionStart', JSON.stringify(start));
    data.append('selectionEnd', JSON.stringify(end));
    data.append('image', image);

    axios.post('/api/PicSelect/', data)
      .then(response => {
        setDisplayImage('data:image/jpeg;base64,' + response.data.modifiedImage);
        setRecentAction('selection');
      })
      .catch(error => {
        console.error('Error sending selection to backend:', error);
      });
  };

  const toggleSelectionMode = () => {
    setIsSelectingMode(!isSelectingMode);
    if (isSelectingMode) {
      setSelectionStart(null);
      setSelectionEnd(null);
    }
  };

  return (
    <Modal
      title="影像变化"
      visible={visible}
      onCancel={onCancel}
      width="80%"
      bodyStyle={{
        padding: '0',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        height: 'auto',
        minHeight: '600px',
        margin: 'auto',
        overflow: 'auto',
      }}
      footer={null}
    >
      <span>
      <div style={{ display: 'flex', justifyContent: "center", alignItems: "center", width: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: '33%', marginRight: '20px', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ textAlign: 'center', marginBottom: '10px', display: 'flex', justifyContent: 'right', alignItems: 'center' }}>
            <img
              src={originalImage1}
              alt="原始图像1"
              style={{
                maxWidth: '100%',
                maxHeight: '40vh',
                transform: `scale(${imageScale})`,
                transformOrigin: 'center',
                cursor: 'pointer',
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div style={{ textAlign: 'center', marginTop: '10px', display: 'flex', justifyContent: 'right', alignItems: 'center' }}>
            <img
              src={originalImage2}
              alt="原始图像2"
              style={{
                maxWidth: '100%',
                maxHeight: '40vh',
                transform: `scale(${imageScale})`,
                transformOrigin: 'center',
                cursor: 'pointer',
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', width: '64%', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{display: 'flex', justifyContent: 'center', padding: '10px'}}>
            <Button
              type={isSelectingMode ? "primary" : "default"}
              onClick={toggleSelectionMode}
            >
              <Tooltip title={isSelectingMode ? "关闭框选模式" : "开始框选后，长按鼠标左键可以对变化区域进行框选修改"}>
                  {isSelectingMode ? "关闭框选" : "开始框选"}
              </Tooltip>
            </Button>
          </div>
          <div
            className={styles.enlargedImage}
            style={{
              position: 'relative',
              cursor: isSelectingMode ? 'crosshair' : 'default',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <img
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              src={displayImage}
              alt="Processed Image"
              style={{
                maxWidth: '100%',
                maxHeight: '80vh',
                transform: `scale(${imageScale})`,
                transformOrigin: 'center',
                cursor: isSelectingMode ? 'crosshair' : 'pointer',
              }}
            />
            {selectionStart && selectionEnd && (
              <div
                className={styles.transparentRedBorder}
                style={{
                  position: 'absolute',
                  left: `${Math.min(selectionStart.displayX, selectionEnd.displayX)}px`,
                  top: `${Math.min(selectionStart.displayY, selectionEnd.displayY)}px`,
                  width: `${Math.abs(selectionEnd.displayX - selectionStart.displayX)}px`,
                  height: `${Math.abs(selectionEnd.displayY - selectionStart.displayY)}px`,
                  border: '2px solid rgba(255, 0, 0, 0.5)',
                }}
              />
            )}
          </div>
        </div>
      </div>
      </span>

    </Modal>
  );
};

export default ImageModal;




