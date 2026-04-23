import { useEffect, useState } from 'react';
import AMapLoader from '@amap/amap-jsapi-loader';
import {connect} from 'dva'
import './index.less';
import TableComponent from './components/TableComponent';
import { API_BASE_URL } from '../config';
import { Modal } from 'antd';

// 在组件外部定义一个变量来存储 Modal 实例
let imageModal = null;
// showFullImage()用于展示大图
window.showFullImage = function(imageUrl) {
  if (imageModal) {
    // 如果 Modal 已经存在，关闭它
    imageModal.destroy();
    imageModal = null;
  } else {
    // 将“/thumbnails”去掉以生成原图url
    const fullImageUrl = imageUrl.replace('/thumbnails', '');
    // 如果 Modal 不存在，创建并显示它
    imageModal = Modal.info({
      title: null,
      icon: null,
      content: (
        <div className="image-container">
          <img
            src={`${API_BASE_URL}${fullImageUrl}`}
            alt="Full size"
            onClick={() => imageModal.destroy()}
          />
        </div>
      ),
      width: '80%',
      className: 'custom-modal',
      maskClosable: true,
      okButtonProps: { style: { display: 'none' } },
      onCancel: () => {
        imageModal.destroy();
        imageModal = null;
      }
    });
  }
};

const Map = () => {
  const [map, setMap] = useState(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  useEffect(() => {
    if(!isMapLoaded){
      AMapLoader.load({
        key: '8b0d327db0d41e2721f7a909420a7088',
        version: '2.0',
        plugins: ['AMap.Geolocation'],
      }).then((AMap) => {
        const map = new AMap.Map('mapContainer', {
          viewMode: '2D',
          zoom: 10,
          layers: [new AMap.TileLayer.Satellite()],
        });
        console.log("testsetstset")
        setMap(map);
        setIsMapLoaded(true);
        console.log(map);

        // map.setCenter([117, 39]);
        // 在地图上添加其他功能或覆盖物
        // map.set(['hide'], ['ruler', 'zoom']);
        AMap.plugin(
          [
            "AMap.ToolBar",
            "AMap.Scale",
            "AMap.MapType",
            "AMap.PolygonEditor"
            // "AMap.Geolocation",
            // "AMap.ControlBar",
          ],
          function () {
            //添加工具条控件，工具条控件集成了缩放、平移、定位等功能按钮在内的组合控件
            map.addControl(new AMap.ToolBar());
            //添加比例尺控件，展示地图在当前层级和纬度下的比例尺
            map.addControl(new AMap.Scale());
            //添加类别切换控件，实现默认图层与卫星图、实施交通图层之间切换的控制
            // map.addControl(new AMap.MapType());
            //添加定位控件，用来获取和展示用户主机所在的经纬度位置
            //map.addControl(new AMap.Geolocation());
            //添加控制罗盘控件，用来控制地图的旋转和倾斜
            //map.addControl(new AMap.ControlBar());
          }
        );
      });
    }
  }, [isMapLoaded]);

  let infoWindow ;
  const locateToPosition = (point, path, title, address, imageUrl) => {
    const content = [
      "<div class='infowindow'>",
        "<div class='content'>",
          `<div class='title'><span>${title}</span></div>`,
          `<div class='address'><span>地址：${address}</span></div>`,
          `<div class='image'><img src='${API_BASE_URL}${imageUrl}' onclick='window.showFullImage("${imageUrl}")' style='cursor: pointer;' ></div>`,
        "</div>",
        "<img id='infoimg' src='https://webapi.amap.com/images/sharp.png'>",
      "</div>",
    ].join("");
    if (!infoWindow) {
      infoWindow = new AMap.InfoWindow({
        isCustom: true, //使用自定义窗体
        content: content,
        anchor: 'middle-left',
        offset: new AMap.Pixel(70, -50) // 设置信息窗口相对于标记的偏移量
      });
    } else {
      infoWindow.setContent(content);
    }

    const polygon = new AMap.Polygon({
      path: path.features[0].geometry.coordinates,
      strokeColor: "#1791fc",   // 线颜色
      strokeOpacity: 1,       // 线透明度
      strokeWeight: 3,        // 线宽
      fillColor: "#fff",   // 填充色
      fillOpacity: 0.15,      // 填充透明度
    });
    polygon.on("mouseover", () => {
      polygon.setOptions({
        // 修改多边形属性的方法
        fillOpacity: 0.3, // 多边形填充透明度
        fillColor: "#000",
      });
    });
    // 鼠标移出事件
    polygon.on("mouseout", () => {
      polygon.setOptions({
        fillOpacity: 0.35,
        fillColor: "#1791fc",
      });
    });

    if (map) {

      map.clearMap();
      map.setZoom(10);
      // map.setZoom(16);
      // 在地图上添加标记点
      // map.add(point);
      console.log('oooooooooo', path.features[0].geometry.coordinates);
      // marker.on("mouseover", function () {
      infoWindow.open(map, point);

      //   // alert("你点击了Marker");
      // });
      // marker.on('mouseout', function() {
      //   // 关闭信息窗口
      //   infoWindow.close();
      // });
      // setTimeout(() => {
      // }, 800);

      polygon.setMap(map);
      map.setCenter(point);
      map.setZoom(16.5);
      //map.setFitView([polygon]);
      // 显示点point
      // map.add(AMap.Marker(point));

    }
  };

  const showMarker = (marker, state) => {
    map.clearMap();
    if(state === 0){
      marker.forEach(markerData => {
        const marker = new AMap.Marker({
          position: new AMap.LngLat(markerData[0], markerData[1]),
          title: markerData[2],
        });
        map.add(marker);
      });
    }
  }
  // const locateToPosition = (point) => {
  //   if (map) {
  //     map.clearMap();
  //     const infoWindow = new AMap.InfoWindow({
  //       isCustom: true, //使用自定义窗体
  //       content: content.join("<br>"),
  //       anchor: 'middle-left',
  //       offset: new AMap.Pixel(80, -30) // 设置信息窗口相对于标记的偏移量
  //     });
  //
  //     // // 在地图上添加标记点
  //     map.add(point);
  //     // marker.on("mouseover", function () {
  //     infoWindow.open(map, point);
  //     //   //alert("你点击了Marker");
  //     // });
  //     // marker.on('mouseout', function() {
  //     //   // 关闭信息窗口
  //     //   infoWindow.close();
  //     // });
  //
  //
  //     map.setCenter(point);
  //     map.setZoom(14);
  //   }
  // };
  return (
    <div>
      {/* {loading ? (
        <p>Loading...</p>
      ) : ( */}
        <div>
          <div id="mapContainer" />
          <TableComponent locate={locateToPosition} showmarker={showMarker}/>
        </div>
      {/* )} */}
    </div>
  );
};

export default Map;
