import { Scene, PolygonLayer, Zoom, RasterLayer, Scale, Layers, Source } from '@antv/l7';
import { Map } from '@antv/l7-maps';
import { DrawControl } from '@antv/l7-draw';
import React, { useEffect } from 'react';

const Demo: React.FC = () => {
  useEffect(() => {
    const scene = new Scene({
      logoVisible: false,
      id: 'map',
      stencil: true,
      map: new Map({
         center: [114.5, 26.3], //经度纬度调整
        zoom: 9,
      }),
    });

    scene.on('loaded', () => {
      //0.1  实例化 DrawControl
      const newDrawControl = new DrawControl(scene, {
        // defaultActiveType:'null',
        distanceOptions: {},
        areaOptions: {},
        drawConfig: {
          // 支持设置展示的绘制按钮，并传入绘制类实例化时的 options
          point: {
            autoActive: false,
            editable: false,
            style: {
              point: {
                normal: {
                  color: '#6F17FF',
                },
              },
            },
          },
          line: {
            distanceOptions: {},
          },
          polygon: {
            distanceOptions: {},
            areaOptions: {},
          },
          rect: {
            distanceOptions: {},
            areaOptions: {},
          },
          circle: {
            distanceOptions: {},
            areaOptions: {},
          },
          clear: true,
        },
      });
      scene.addControl(newDrawControl);

      // 0.2 scaleControl
      const scaleControl = new Scale({
        position: 'bottomright',
      });

      scene.addControl(scaleControl);

      // //1. 天地图矢量底图
      // //矢量底图服务

      // const vecbaseLayer = new RasterLayer({
      //   zIndex: 3,
      //   mask: true,
      // });
      // vecbaseLayer.source(
      //   [
      //     'https://t1.tianditu.gov.cn/DataServer?T=vec_w&X={x}&Y={y}&L={z}&tk=1a813e4c30be37bbc1033e4b030a9447',
      //     'https://t2.tianditu.gov.cn/DataServer?T=vec_w&X={x}&Y={y}&L={z}&tk=1a813e4c30be37bbc1033e4b030a9447',
      //   ],
      //   {
      //     parser: {
      //       type: 'rasterTile',
      //       tileSize: 256,
      //       //minZoom: 6,
      //       //maxZoom: 15,
      //       zoomOffset: 0,
      //     },
      //   },
      // );
      // scene.addLayer(vecbaseLayer);

      // 2.天地图矢量注记服务
      //天地图 注记服务
      const annotionvecLayer = new RasterLayer({
        zIndex: 2,
        name: 'annotion',
      });
      annotionvecLayer.source(
        'https://t1.tianditu.gov.cn/DataServer?T=cva_c&X={x}&Y={y}&L={z}&tk=1a813e4c30be37bbc1033e4b030a9447',
        {
          parser: {
            type: 'rasterTile',
            tileSize: 256,
            // minZoom: 0,
            // maxZoom: 24,
            zoomOffset: 0,
          },
        },
      );

      scene.addLayer(annotionvecLayer);

      //   3.天地图影像服务
      const tiandituImgLayer = new RasterLayer({
        zIndex: 3,
      });
      const RasterTileSource = new Source(
        [
          'https://t1.tianditu.gov.cn/DataServer?T=img_w&X={x}&Y={y}&L={z}&tk=ac5c1d6d148fa25c9e4819008ef6d335',
          'https://t2.tianditu.gov.cn/DataServer?T=img_w&X={x}&Y={y}&L={z}&tk=ac5c1d6d148fa25c9e4819008ef6d335',
        ],
        {
          parser: {
            type: 'rasterTile',
            tileSize: 256,

            zoomOffset: 0,
          },
        },
      );
      tiandituImgLayer.source(RasterTileSource);
      scene.addLayer(tiandituImgLayer);

      //4.天地图影像注记服务

      //天地图 注记服务
      const annotionImgLayer = new RasterLayer({
        zIndex: 4,
        name: 'annotion',
      });
      annotionImgLayer.source(
        'https://t1.tianditu.gov.cn/DataServer?T=cia_w&X={x}&Y={y}&L={z}&tk=ac5c1d6d148fa25c9e4819008ef6d335',
        {
          parser: {
            type: 'rasterTile',
            tileSize: 256,
            // minZoom: 0,
            // maxZoom: 24,
            zoomOffset: 0,
          },
        },
      );
      scene.addLayer(annotionImgLayer);

      // 5.  遂川矢量图层服务
      const suichuanveclayer = new PolygonLayer({
        zIndex: 5,
        featureId: 'COLOR',
        // sourceLayer: 'ecoregions2'
        sourceLayer: 'suichuan_Output',
        name: 'suichuanvec',
      });
      suichuanveclayer
        .source(
          'http://47.93.103.54:8080/geoserver/gwc/service/tms/1.0.0/chaye%3Asuichuan_Output@EPSG%3A900913@pbf/{z}/{x}/{-y}.pbf',
          //'http://39.108.176.125:8088/geoserver/gwc/service/tms/1.0.0/chaye1%3Asuichuan_Output@EPSG%3A900913@pbf/{z}/{x}/{-y}.pbf',
          {
            parser: {
              type: 'mvt',
              tileSize: 256,
              zoomOffset: 0,
              maxZoom: 24,
            },
          },
        )
        .shape('line')
        .color('red')
        .active(true)
        .style({
          stroke: '#00f',
          strokeWidth: 1,
          textAllowOverlap: false,
          opacity: 1,
        });

      scene.addLayer(suichuanveclayer);

      // 0.3 ZoomControl
      const zoomControl = new Zoom({
        position: 'rightcenter',
      });
      //  0.4 图层控制
      const overlayers = {
        影像地图: tiandituImgLayer,
        影像注记: annotionImgLayer,
        // 矢量地图: vecbaseLayer,
        矢量注记: annotionvecLayer,

        茶叶矢量: suichuanveclayer,
      };

      const layersControl = new Layers({
        overlayers,
        position: 'rightcenter',
      });
      scene.addControl(layersControl);
      scene.addControl(zoomControl);

      suichuanveclayer.on('click', (e) => {
        console.log(e.feature.properties);
      });
      // scene.on('zoomchange', (e) => {
      //   console.log(scene.getZoom());
      //   console.log(scene.getLayerByName('suichuanvec'));
      // });
    });
  }, []);

  return (
    //展示底图
    <div id="map" style={{ height: 400, position: 'relative' }} />
  );
};

export default Demo;
