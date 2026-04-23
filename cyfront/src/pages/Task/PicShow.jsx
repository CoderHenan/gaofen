
import React, { useEffect, useState } from 'react';
import {Table, Modal, Button, Input, Spin} from 'antd';
import dataGet from "@/services/service1/dataGet";
import styles from './style.less';
import {searchData} from "@/services/service1/searchData";
import {fetchSharpenImage} from "@/services/service1/RuiPic";
import AddUserForm from "@/pages/Task/components/AddUserForm";
import {fetchEnhanceImage} from "@/services/service1/enhancePic";
import {downloadImageFromServer} from "@/services/service1/downPic";
import {diffImg} from "@/services/service1/diffImg";
import ImageModal from "@/pages/Task/components/ImageModal";
import {deletePic, deletePicture} from "@/services/service1/deleInf";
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

      <Modal
        title="影像变化"
        visible={visibleCompare}
        onCancel={() => setVisibleCompare(false)}
        footer={null}
      >
        <Input type="file" accept="image/*" onChange={e => setImage1(e.target.files[0])}/>
        <Input type="file" accept="image/*" onChange={e => setImage2(e.target.files[0])}/>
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

      <div style={{position: 'relative'}}>
        {loading && (
          <div className={styles.overlay1}>
            <Spin
              spinning={loading}
              tip="影像加载中..."
              size="large"
              className={styles.spin1}
              style={{ fontSize: '50px' }} /* 调整这个值来改变 Spin 的大小 */
            >
              <div style={{width:"100px"}}></div>
              {/*<div></div>*/}
            </Spin>
          </div>
        )}
        {maskVisible && (
          <div className={styles.mask1} onClick={() => setMaskVisible(false)}>
            {/* 点击遮罩层不关闭模态框，如果需要禁止操作，可以添加更多的逻辑 */}
          </div>
        )}
        {/* 这里是 ImageModal 的展示条件，确保在 loading 为 false 时才显示 */}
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
