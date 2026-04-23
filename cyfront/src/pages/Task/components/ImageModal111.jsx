import {Button, Modal} from "antd";
import React, {useEffect, useState} from 'react';
import styles from "@/pages/Task/style.less";
import useImage from '@/pages/Task/useImage';
import axios from "axios";

const ImageModal = ({ visible, onCancel, base64Image, setImageScale, imageScale,originalImage1,
                      originalImage2 }) => {
  const { displayImage, setDisplayImage } = useImage();

  useEffect(() => {
    if (!visible) {
      setImageScale(1); // 重置为默认值
    }
  }, [visible, setImageScale]);

  const handleZoomIn = () => {
    setImageScale(imageScale + 0.1);
  };

  const handleZoomOut = () => {
    setImageScale(Math.max(imageScale - 0.1, 0.1));
  };

  //---------------------------------------------------------------------------

  const [isSelecting, setIsSelecting] = useState(false);
  const [selectionStart, setSelectionStart] = useState(null);
  const [selectionEnd, setSelectionEnd] = useState(null);

  // const handleMouseDown = (e) => {
  //   setIsSelecting(true);
  //   setSelectionStart({ x: e.clientX, y: e.clientY });
  // };

  // const handleMouseMove = (e) => {
  //   if (isSelecting) {
  //     setSelectionEnd({ x: e.clientX, y: e.clientY });
  //   }
  // };

  const handleMouseDown = (e) => {
    setIsSelecting(true);
    // 计算相对于图片的坐标
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSelectionStart({ x, y });
  };

  const handleMouseMove = (e) => {
    if (isSelecting) {
      // 计算相对于图片的坐标
      const rect = e.target.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setSelectionEnd({ x, y });
    }
  };

  const handleMouseUp = () => {
    if (isSelecting) {
      // 发送框选区域坐标和图片到后端
      sendSelectionToBackend(selectionStart, selectionEnd, base64Image);
      setIsSelecting(false);
      setSelectionEnd(null);
    }
  };

  const sendSelectionToBackend = (start, end, image) => {
    // 将坐标和base64图片数据发送到后端
    const data = new FormData();
    data.append('selectionStart', JSON.stringify(start));
    data.append('selectionEnd', JSON.stringify(end));
    data.append('image', image);

    axios.post('/api/PicSelect/', data)
      .then(response => {
        // 假设后端返回修改后的图片base64编码
        setDisplayImage(response.data.modifiedImage);
      })
      .catch(error => {
        console.error('Error sending selection to backend:', error);
      });
  };






  return (
    <Modal
      title="差值图片"
      visible={visible}
      onCancel={onCancel}
      width="80%"
      bodyStyle={{
        padding: '0',
        display: 'flex',
        // alignItems: 'center',
        // justifyContent: 'space-around', // 修改为space-around以在三张图片之间均匀分配空间
        // flexDirection: 'row' // 修改为row以在同一行展示所有图片
        flexDirection: 'column', // 使用column来垂直排列图片
        height: 'auto', // 高度自适应内容，但可以设置最大高度限制
        minHeight: '600px', // 最大高度限制，根据需要调整
        margin: 'auto', // 模态框在视口中垂直和水平居中
        overflow: 'auto', // 如果内容超出模态框，允许滚动
      }}
      footer={null}
    >
      <div
        className={styles.enlargedImage}
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
          width: '100%',
          marginBottom: '20px'
        }}
      >
        {/* 展示原图1 */}
        {/*<div style={{flex: 1, textAlign: 'center'}}>*/}
        <div style={{flex: 1, textAlign: 'center', marginRight: '10px'}}>
          <img
            src={originalImage1}
            alt="原始图像1"
            style={{
              maxWidth: '50%', // 限制图片宽度为容器的30%
              // maxWidth: '30%', // 限制图片宽度为容器的30%
              maxHeight: '80vh',
              transform: `scale(${imageScale})`,
              transformOrigin: 'center',
              cursor: 'pointer',
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>

        {/*<div style={{flex: 1, textAlign: 'center', marginLeft: '-200px'}}>*/}
        <div style={{flex: 1, textAlign: 'center', marginLeft: '10px'}}>
          <img
            src={originalImage2}
            alt="原始图像2"
            style={{
              maxWidth: '50%',
              // maxWidth: '30%', // 限制图片宽度为容器的30%
              maxHeight: '80vh',
              transform: `scale(${imageScale}`,
              transformOrigin: 'center',
              cursor: 'pointer',
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      </div>
      {/*<div*/}
      {/*  className={styles.enlargedImage}*/}
      {/*  style={{ textAlign: 'center', marginTop: '20px' }}*/}
      {/*>*/}
      {/*  <img*/}
      {/*    src={base64Image}*/}
      {/*    alt="Processed Image"*/}
      {/*    style={{*/}
      {/*      maxWidth: '50%',*/}
      {/*      maxHeight: '80vh',*/}
      {/*      transform: `scale(${imageScale})`,*/}
      {/*      transformOrigin: 'center',*/}
      {/*      cursor: 'pointer',*/}
      {/*    }}*/}
      {/*    onClick={(e) => e.stopPropagation()}*/}
      {/*  />*/}
      {/*</div>*/}


      <div
        className={styles.enlargedImage}
        // onMouseDown={handleMouseDown}
        // onMouseMove={handleMouseMove}
        // onMouseUp={handleMouseUp}
        style={{position: 'relative', cursor: isSelecting ? 'crosshair' : 'default'}}
      >
        <img
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          src={base64Image}
          alt="Processed Image"
          style={{
            maxWidth: '100%',
            maxHeight: '80vh',
            transform: `scale(${imageScale})`,
            transformOrigin: 'center',
            cursor: 'crosshair', // 设置鼠标样式为十字准线
            // position: 'absolute', // 绝对定位
          }}
        />
        {selectionStart && selectionEnd && (
          <div
            className={styles.transparentRedBorder}
            style={{
              position: 'absolute',
              // border: '2px solid #000',
              // cursor: 'crosshair',
              // left: selectionStart.x,
              // top: selectionStart.y,
              // width: selectionEnd.x - selectionStart.x,
              // height: selectionEnd.y - selectionStart.y,
              left: `${selectionStart.x}px`,
              top: `${selectionStart.y}px`,
              width: `${selectionEnd.x - selectionStart.x}px`,
              height: `${selectionEnd.y - selectionStart.y}px`,
              border: '2px solid rgba(255, 0, 0, 0.5)', // 透明红色边框
            }}
          />
        )}
      </div>


      {/*下面是放大缩小的代码*/}
      {/*<div className={styles.buttonStyle}>*/}
      {/*  <Button shape="circle" icon="-" onClick={handleZoomOut} disabled={imageScale <= 1}*/}
      {/*          style={{marginRight: '8px'}}/>*/}
      {/*  <Button shape="circle" icon="+" onClick={handleZoomIn} style={{marginRight: '8px'}}/>*/}
      {/*</div>*/}
    </Modal>

  );
};

export default ImageModal;


// <Modal
//   title="差值图片"
//   visible={visible}
//   onCancel={onCancel}
//   width="80%"
//   bodyStyle={{
//     padding: '0',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     flexDirection: 'column'
// }}
//   footer={null}
// >
//   <div className={styles.enlargedImage}>
//     <img
//       src={base64Image}
//       alt="Processed Image"
//       style={{
//         maxWidth: '100%',
//         maxHeight: '80vh',
//         transform: `scale(${imageScale})`,
//         transformOrigin: 'center',
//         cursor: 'pointer',
//     }}
//       onClick={(e) => e.stopPropagation()}
//     />
//   </div>
//   <div className={styles.buttonStyle}>
//     <Button shape="circle" icon="-" onClick={handleZoomOut} disabled={imageScale <= 1}
//             style={{ marginRight: '8px' }} />
//     <Button shape="circle" icon="+" onClick={handleZoomIn} style={{marginRight: '8px'}}/>
//   </div>
//
// </Modal>




































// import {Button, Modal} from "antd";
// import React, {useEffect, useState} from 'react';
// import styles from "@/pages/Task/style.less";
//
//
// const ImageModal = ({ visible, onCancel, base64Image, setImageScale, imageScale,originalImage1,
//                       originalImage2 }) => {
//
//   useEffect(() => {
//     if (!visible) {
//       setImageScale(1); // 重置为默认值
//     }
//   }, [visible, setImageScale]);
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
//           marginBottom: '20px'}}
//       >
//         <div style={{ flex: 1, textAlign: 'center', marginRight: '10px' }}>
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
//         <div style={{ flex: 1, textAlign: 'center', marginLeft: '10px' }}>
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
//         style={{ textAlign: 'center', marginTop: '20px' }}
//       >
//         <img
//           src={base64Image}
//           alt="Processed Image"
//           style={{
//             maxWidth: '50%',
//             maxHeight: '80vh',
//             transform: `scale(${imageScale})`,
//             transformOrigin: 'center',
//             cursor: 'pointer',
//           }}
//           onClick={(e) => e.stopPropagation()}
//         />
//       </div>
//     </Modal>
