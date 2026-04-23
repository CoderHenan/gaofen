import React, {PureComponent, useEffect, useRef, useState} from "react";
import {
  Button,
  Card,
  Cascader,
  Descriptions,
  Divider,
  Form,
  Input,
  message,
  Modal,
  Result,
  Select,
  Table,
  Tabs,
  Tag,
  Upload,
  Badge, Space
} from "antd";
import styles from "./tparel.less";
import {connect} from "dva";
import {PageContainer} from "@ant-design/pro-layout";
import moment from "moment";
import Icon, {EnvironmentOutlined, UploadOutlined} from "@ant-design/icons";
import { ProFormDigit, ProFormList, ProFormDatePicker, ProFormUploadButton } from "@ant-design/pro-form";
import { PlusOutlined } from '@ant-design/icons'
import {
  ModalForm,
  ProForm,
  ProFormDateRangePicker,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import TabPane from "@ant-design/pro-card/es/components/TabPane";
import {StepsForm} from "@ant-design/pro-form/es/layouts/StepsForm";
import {Scene, PolygonLayer, Zoom, RasterLayer, Scale, Layers, Source, LineLayer, Popup} from '@antv/l7';
import {Map} from '@antv/l7-maps';
import {DrawControl} from '@antv/l7-draw';
import {float, integer} from "mockjs/src/mock/random/basic";
import { tpareladd,tpareldelete,} from '@/services/tparel'


const tailLayout = {
  wrapperCol: {
    offset: 3,
    span: 16,
  },
};
//查询
const Datasearch = (props) => {
  const [form] = Form.useForm();
  const [componentSize, setComponentSize] = useState('default');
  const onFormLayoutChange = ({size}) => {
    setComponentSize(size);
  };

  const handleSearch = values => {
    console.log(values);
    console.log(props);
    const {dispatch} = props;
    dispatch({
      type: 'tparel/searchdate1',
      payload: values,
    });
  };

  return (
    <>
      <Card>
        <Form

          layout={"inline"}
          // initialValues={{
          //   size: componentSize,
          // }}
          onValuesChange={onFormLayoutChange}
          size={componentSize}
          onFinish={handleSearch}
          form={form}
        >
          <Form.Item
            label="请输入查询条件"
            name="search"
          >
            <Input placeholder="请输入权属性质"/>
          </Form.Item>
          {/*<Form.Item label="茶树品种" name="tvariety">*/}
          {/*  <Input placeholder="请输入茶树品种"/>*/}
          {/*</Form.Item>*/}
          <Button type="primary" htmlType="submit">
            查询
          </Button>
        </Form>
      </Card>
    </>
  );
};

//新增数据
const DataAdd = () => {

  let [isModalVisible, setIsModalVisible] = useState(false);
  console.log('youmeiyou')
  const onClick1 = () => {
    console.log("click!")
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };


  const handleForm = async(values) => {
    //检查是否添加成功。

    //console.log(values)
    const res = await tpareladd(values)
    //console.log(res)

    if (res.match('fillidattribute')) {
      //刷新todoList
      message.success("添加成功")//前后不要有空行
    } else {
      message.error("添加失败")
    }
  }

  return (
    <>
      <div>
        <div align="center">
          <Button type="primary" onClick={onClick1}>
            <PlusOutlined /> 添加茶田信息
          </Button>

        </div>
        <Modal title="新增茶田信息" visible={isModalVisible} onCancel={handleCancel} footer={null}>
          <ProForm onFinish={(values) => { handleForm(values) }}>
            <ProFormText
              name="fillid"
              label="填报ID"
              rules={[
                {
                  required: true,
                },
              ]}
              placeholder="请输入填报ID"
            />
            <ProFormSelect
              name="attribute"
              label="权属性质"
              rules={[
                {
                  required: true,
                },
              ]}
              request={async () => [
                {
                  value: 'nowner',
                  label: '农户所有',
                },
                {
                  value: 'gowner',
                  label: '国有',
                },
                {
                  value: 'jowner',
                  label: '集体所有',
                },
              ]}
              />
              <ProFormText
                name="serialnumber"
                label="茶田序号"
              />
              <ProFormText
                name="code"
                label="地块编码"
              />
            <ProFormText
              name="digitalid"
              label="数字资产ID"
              rules={[
                {
                  required: true,
                },
              ]}
            />
            <ProFormText
              name="plan"
              label="调整规划"
              rules={[
                {
                  required: true,
                },
              ]}
              request={async () => [
                {
                  value: 'nowner',
                  label: '添加茶田',
                },
                {
                  value: 'gowner',
                  label: '增加面积',
                },
                {
                  value: 'jowner',
                  label: '减少面积',
                },
                {
                  value: 'cowner',
                  label: '重新种茶',
                },
                {
                  value: 'bowner',
                  label: '不再种茶',
                },
              ]}
              />

            <ProFormText
              name="tvariety"
              label="茶田品种"
              rules={[
                {
                  required: true,
                },
              ]}

            />
            <ProFormDigit
              name="tquantity"
              label="品种数量（珠）"
              rules={[
                {
                  required: true,
                },
              ]}
            />


            <ProFormDigit
              name="tage"
              label="品种树龄（年）"
              rules={[
                {
                  required: true,
                },
              ]}
            />
            <ProFormDigit
              name="tyield"
              label="品种亩产（斤）"
              rules={[
                {
                  required: true,
                },
              ]}

            />

            <ProFormDigit
              name="ttarea"
              label="茶田面积（平方米）"
              rules={[
                {
                  required: true,
                },
              ]}
              />

            <ProFormText
              name="division_code"
              label="社区村委"
              rules={[
                {
                  required: true,
                },
              ]}
              placeholder="请输入字符"
            />
            <ProFormText
              name="taddress"
              label="茶田详细地址"
              rules={[
                {
                  required: true,
                },
              ]}
              placeholder="请输入字符"
            />


            <ProFormText
              name="name"
              label="填报人"

            />
            <ProFormText
              name="idnumber"
              label="身份证号"

              />

            <ProFormDigit
              name="state"
              label="茶田状态"

              />

            <ProFormText
              name="anameone"
              label="种植管理审核人"

            />
            <ProFormText
              name="aremarkone"
              label="种植管理审核意见"

              />

            <ProFormDigit
              name="resultone"
              label="种植管理审核结果"

              />



            <ProFormDigit
              name="ifupload"
              label="是否上传凭证"
            />
            <ProFormUploadButton
              name="avatar"
              label="附件预览"
              max={2}
              fieldProps={{
                name: 'avatar',
              }}
              action="/api/upload_handle/"
              rules={[
                {
                  required: true,
                },
              ]}
            />

            <ProFormUploadButton
              name="avatar1"
              label="Avatar1"
              rules={[
                {
                  required: true,
                },
              ]}
              max={2}
              fieldProps={{
                name: 'avatar',
              }}
              action="/api/upload_handle/"
            />
            <ProFormText
              name="lunkuo"
              label="轮廓"

            />
            <ProFormText
              name="center"
              label="中心点"

            />

          </ProForm>
        </Modal>

      </div>
    </>
  );
};
//删除数据
const deleteId = async (id) => {

  //console.log(id);

  const res = await tpareldelete(id);
  console.log('wentizainline1')
  console.log(res)

  if (res.state === 1) {
    //刷新todoList
    //console.log(props.todo)
    message.success("删除成功")
  } else {
    message.error("删除失败")
  }

}

var scene, tbmj, zxdjd, zxdwd;
/*const FormSizeDemo2 = ({ visible, formCreate, formCancel, row2 }) => {
  console.log(visible);
  const [form2] = Form.useForm();
  form2.setFieldsValue(row2,)
  const [componentSize, setComponentSize] = useState('default');
  const onFormLayoutChange = ({size}) => {
    setComponentSize(size);
  };
  const formUpdate = () => {
    form2
      .validateFields()//验证表单
      .then((values) => {
        formCreate(values);
        form2.resetFields();//重置表单
        message.success('提交成功');
      })
  };
  const key = true;

  return (
    <>
      <Modal
        //getContainer={false}
        visible={visible}
        title="修改茶田信息"
        okText="完成"
        cancelText="取消"
        onCancel={formCancel}
        keyboard={ key }
        onOk={formUpdate}>
        <Form
          labelCol={{
            span: 6,
          }}
          wrapperCol={{
            span: 10,
          }}
          layout="horizontal"
          initialValues={{
            size: componentSize,
            remember: true,

          }}
          onValuesChange={onFormLayoutChange}
          size={componentSize}
          form={form2}
        >

        </Form>
      </Modal>
    </>
  );
};*/
//修改数据
const FormSizeDemo = ({ visible, onCreate, onCancel, row }) => {
  //console.log(visible);
  //console.log(row);
  const [form] = Form.useForm();
  form.setFieldsValue(row)
  const [componentSize, setComponentSize] = useState('default');
  const onFormLayoutChange = ({ size }) => {
    setComponentSize(size);
  };

  const onUpdate = () => {
    form
      .validateFields()//验证表单
      .then((values) => {
        onCreate(values);
        form.resetFields();//重置表单
      })
  };

  return (
    <>
      <Modal
        visible={visible}
        title="修改茶田信息"
        okText="完成"
        cancelText="取消"
        onCancel={onCancel}
        onOk={onUpdate}>
        <Form
          labelCol={{
            span: 8,
          }}
          wrapperCol={{
            span: 14,
          }}
          layout="horizontal"
          initialValues={{
            size: componentSize,
          }}
          onValuesChange={onFormLayoutChange}
          size={componentSize}
          form={form}
        >
          <Form.Item
            rules={[{ required: true, message: '请输入ID！' }]}
            name="fillid"
            label="填报ID"
          >
            <Input disabled={'disabled'} />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="attribute"
            label="权属性质"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="serialnumber"
            label="茶田序号"

          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="code"
            label="地块编码"

          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="digitalid"
            label="数字资产ID"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="plan"
            label="调整规划"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="tvariety"
            label="茶田品种"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="tquantity"
            label="品种数量（珠）"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="tage"
            label="品种树龄（年）"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="tyield"
            label="品种亩产（斤）"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="ttarea"
            label="茶田面积（平方米）"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="division_code"
            label="社区村委"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="state"
            label="茶田状态"
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="taddress"
            label="茶田详细地址"
            rules={[
              {
                required: true,
                message: '请输入详细地址'
              },
              {
                pattern: /^[a-zA-Z0-9_\u4E00-\u9FA5]+$/,
                message: '请输入正确的详细地址'
              }
            ]}
          >
            <Input disabled={'disabled'} />
          </Form.Item>


          <Form.Item
            name="name"
            label="茶田所属人"
            rules={[
              {
                required: true,
                message: '请输入姓名！',
              },
              {
                pattern: /^[\u4E00-\u9FA5]+$/,
                message: '请输入正确的姓名'
              },
              {
                max: 4,
              },

            ]}
          >
            <Input disabled={'disabled'} />
          </Form.Item>

          <Form.Item
            label="身份证号"
            name="idnumber"
            rules={[
              {
                required: true,
                message: '身份证号',
              },

              /*{
                pattern: /(^[1-9]\\d{5}(18|19|([23]\\d))\\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\\d{3}[0-9X]$)/,
                // pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,
                message: '你的身份证格式不正确'
              },*/

              {
                max: 18,
              },
              {
                min: 18,
              }
            ]}
          >
            <Input maxLength='18' disabled={'disabled'} />
          </Form.Item>


          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="anameone"
            label="种植管理审核人"
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="aremarkone"
            label="种植管理审核意见"
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="resultone"
            label="种植管理审核结果"
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="anametwo"
            label="确权管理审核人"
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="aremarktwo"
            label="确权管理审核意见"
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="ifupload"
            label="是否上传凭证"
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="avatar"
            label="附件预览"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="avatar1"
            label="Avatar1"
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="lunkuo"
            label="轮廓"
          >
            <Input />
          </Form.Item>

          <Form.Item
            //rules={[{ required: true, message: '请输入ID！' }]}
            name="center"
            label="中心点"
          >
            <Input />
          </Form.Item>


        </Form>
      </Modal>
    </>
  );
};



@connect(({tparel}) => ({
  ...tparel,
}))

class TableBordered extends PureComponent {

  tparelmap = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        scene = new Scene({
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
          // const newDrawControl = new DrawControl(scene, {
          //   // defaultActiveType:'null',
          //   distanceOptions: {},
          //   areaOptions: {},
          //   drawConfig: {
          //     // 支持设置展示的绘制按钮，并传入绘制类实例化时的 options
          //     point: {
          //       autoActive: false,
          //       editable: false,
          //       style: {
          //         point: {
          //           normal: {
          //             color: '#6F17FF',
          //           },
          //         },
          //       },
          //     },
          //     line: {
          //       distanceOptions: {},
          //     },
          //     polygon: {
          //       distanceOptions: {},
          //       areaOptions: {},
          //     },
          //     rect: {
          //       distanceOptions: {},
          //       areaOptions: {},
          //     },
          //     circle: {
          //       distanceOptions: {},
          //       areaOptions: {},
          //     },
          //     clear: true,
          //   },
          // });
          // scene.addControl(newDrawControl);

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
            zIndex: 11,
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
            zIndex: 10,
            featureId: 'COLOR',
            // sourceLayer: 'ecoregions2'
            sourceLayer: 'suichuan_Output',
            name: 'suichuanvec',
          });
          suichuanveclayer
            .source(
              // 'http://172.31.235.178:8080/geoserver/gwc/service/tms/1.0.0/chaye%3Asuichuan_Output@EPSG%3A4326@pbf',
              'http://47.93.103.54:8080/geoserver/gwc/service/tms/1.0.0/chaye%3Asuichuan_Output@EPSG%3A900913@pbf/{z}/{x}/{-y}.pbf',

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
          suichuanveclayer.on('click', (e) => {
              suichuanveclayer.on('click', (e) => {
                const popup = new Popup({});
                scene.addPopup(popup);
                popup.setLnglat({
                  lng: e.feature.properties.zxdjd,
                  lat: e.feature.properties.zxdwd,
                });
                popup.setHTML(
                  '茶田图斑面积：' +
                  e.feature.properties.tbmj +
                  '平方米。<br>' +
                  '中心点经度坐标：' +
                  e.feature.properties.zxdjd +
                  '<br>' +
                  '中心点纬度坐标：' +
                  e.feature.properties.zxdwd,
                );
              })

            }
          );

          scene.addLayer(suichuanveclayer);
          //  6.茶叶影像服务
          const suichuanimglayer = new RasterLayer({
            zIndex: 5,
          });
          const suichuanimgSource = new Source(
            [
              // 'http://172.31.235.178:8080/geoserver/gwc/service/wmts/rest/chaye:suichuantif/raster/EPSG:900913/EPSG:900913:{z}/{y}/{x}?format=image/png',
              'http://47.93.103.54:8080/geoserver/gwc/service/wmts/rest/chaye:suichuantif/raster/EPSG:900913/EPSG:900913:{z}/{y}/{x}?format=image/png',
            ],
            {
              parser: {
                type: 'rasterTile',
                tileSize: 256,

                zoomOffset: 0,
              },
            },
          );
          suichuanimglayer.source(suichuanimgSource);
          scene.addLayer(suichuanimglayer);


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
            茶叶影像: suichuanimglayer,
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

        });
      }
      ,
      []
    )
    ;

    return (

      //展示底图
      <div id="map" style={{
        height: 400
        ,
        position: 'relative'
      }
      }/>
    )
      ;
  };

  formRef2 = React.createRef();
// formRef1 = React.createRef();
//子组件完成挂载时, 将子组件的方法 this 作为参数传到父组件的函数中

  state = {
    visible1: false,
    row: '',
  }


  componentDidMount() {
    // 在子组件中调用父组件的方法,并把当前的实例传进去
    this.props.onChildEvent(this);
    console.log(this.props);
  }


  onCreate = (values) => {
    console.log("3333333");
    const { dispatch } = this.props;
    dispatch({
      type: 'tparel/update1',
      payload: values,
    }).then(res => {//提交表单后获取改新后的数据
      dispatch({
        type: 'tparel/test2',
      },
      );
      dispatch({//提交表单后获取改新后的数据添加到用户调整日志中
        type: 'tparellogadd/test',
        payload: values,
      },
      );


    }
    );
    this.setState({
      visible1: false
    });
  };

  onClick = (record) => {
    this.setState({
      visible1: true,
      row: record,
    });
  };
  onCancel = () => {
    console.log(this.state.visible1);

    this.setState({
      visible1: false
    });
  };

  formClick = (record2) => {
    console.log("click!");
    console.log(record2);
    console.log(record2.attribute);


    /*if (record.attribute === "gowner" || record.attribute==="G") {
      record.attribute = '国有';
    } else {
      if (record.attribute === "jowner" || record.attribute==="J") {
        record.attribute = '集体所有';
      } else {
        record.attribute = '农户所有';
      }
    }*/

    this.setState({
      visible1: true,
      row: record2,
    });
  };
  /*state = {
    visible2: false,
    row2: '',
  }

  componentDidMount() {
    // 在子组件中调用父组件的方法,并把当前的实例传进去
    this.props.onChildEvent(this);
    console.log(this.props);

  }

  formCreate = () => {
    // const {dispatch} = this.props;
    this.setState({
      visible2: false,
    });
  };

  formClick = (record2) => {
    console.log("click!");
    console.log(record2);

    this.setState({
      visible2: true,
      row2: record2,
    });
  };

  *//*formCancel = () => {
    console.log(this.state.visible2);

    this.setState({
      visible2: false,
    });

  };*//*

  formCancel = () => {
    this.setState({
      visible2: false
    });
  };*/



  render() {

    const initiallycolumns = [

      {
        title: '填报ID',
        dataIndex: 'fillid',
        key: 'fillid',
        fixed: 'left',
        align: 'center',
      },
      {
        title: '茶田所属人',
        dataIndex: 'name',
        key: 'name',
        fixed: 'left',
        align: 'center',
      },
      {
        title: '茶田序号',
        dataIndex: 'serialnumber',
        key: 'serialnumber',
        fixed: 'left',
        align: 'center',
      },
      {
        title: '权属性质',
        dataIndex: 'attribute',
        key: 'attribute',
        filters: [
          {
            text: '农户所有',
            value: 'H',
          },
          {
            text: '国有',
            value: 'G',
          },
          {
            text: '集体所有',
            value: 'J',
          },
        ],
        filterMode: 'tree',
        // filterSearch: true,
        onFilter: (value, record) => record.attribute.startsWith(value),
        // fixed: 'left',
        render: (_, record) => {
          let color = ''
          let content = ''
          if (record.attribute === 'H') {
            content = '农户所有'
            color = 'cyan'
          }
          if (record.attribute === 'G') {
            content = '国有'
            color = 'purple'
          }
          if (record.attribute === 'J') {
            content = '集体所有'
            color = 'gold'
          }
          return (<Tag color={color}>
            {content}</Tag>)
        },
      },


      {
        title: '茶树品种',
        dataIndex: 'tvariety',
        key: 'tvariety',
      },
      {
        title: '品种数量（株）',
        dataIndex: 'tquantity',
        key: 'tquantity',
      },
      {
        title: '品种树龄（年）',
        dataIndex: 'tage',
        key: 'tage',
      },
      {
        title: '品种亩产（斤）',
        dataIndex: 'tyield',
        key: 'tyield',
      },
      // {
      //   title: '种植面积（平方米 ）',
      //   dataIndex: 'tarea',
      //   key: 'tarea',
      // },
      {
        title: '茶田面积（平方米）',
        dataIndex: 'ttarea',
        key: 'ttarea',
      },


      {
        title: '添加时间',
        dataIndex: 'tdate',
        key: 'tdate',
        // fixed: 'right',
        sorter: (a, b) => {
          //将日期转成毫秒数，有利于计算大小
          let atime = new Date(a.tdate.replace(/-/g, '/')).getTime();
          let btime = new Date(b.tdate.replace(/-/g, '/')).getTime();
          return atime - btime
        },
        defaultSortOrder: 'descend',
        render: (val) => {
          return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''

        },
      },
      {
        title: '茶田状态',
        dataIndex: 'state',
        key: 'state',
        fixed: 'right',
        filters: [
          {
            text: '未审查未颁证',
            value: 0,
          },
          {
            text: '已审查未颁证',
            value: 1,
          },
        ],
        filterMode: 'tree',
        onFilter: (value, record) => record.state.toString().startsWith(value),
        render: (_, record) => {
          let color = ''
          let content = ''
          switch (record.state) {
            case 0:
              color = 'gold'
              content = '未审查未颁证'
              break
            case 1:
              color = 'cyan'
              content = '已审查未颁证'
              break
            case 3:
              color = 'green'
              content = '已审查已颁证'
              break
            case 5:
              color = 'purple'
              content = '外业审核通过'
              break
            case 4:
              color = 'red'
              content = '未通过'
              break

            default:
              break
          }
          return (<Tag color={color}>
            {content}</Tag>)
        },

      },

    ];
    const ultimatelycolumns = [

      {
        title: '填报ID',
        dataIndex: 'fillid',
        key: 'fillid',
        fixed: 'left',
        align: 'center',
      },
      {
        title: '茶田所属人',
        dataIndex: 'name',
        key: 'name',
        fixed: 'left',
        align: 'center',
      },
      {
        title: '茶田序号',
        dataIndex: 'serialnumber',
        key: 'serialnumber',
        fixed: 'left',
        align: 'center',
      },
      {
        title: '权属性质',
        dataIndex: 'attribute',
        key: 'attribute',
        filters: [
          {
            text: '农户所有',
            value: 'H',
          },
          {
            text: '国有',
            value: 'G',
          },
          {
            text: '集体所有',
            value: 'J',
          },
        ],
        filterMode: 'tree',
        // filterSearch: true,
        onFilter: (value, record) => record.attribute.startsWith(value),
        // fixed: 'left',
        render: (_, record) => {
          let color = ''
          let content = ''
          if (record.attribute === 'H') {
            content = '农户所有'
            color = 'cyan'
          }
          if (record.attribute === 'G') {
            content = '国有'
            color = 'purple'
          }
          if (record.attribute === 'J') {
            content = '集体所有'
            color = 'gold'
          }
          return (<Tag color={color}>
            {content}</Tag>)
        },
      },

      {
        title: '茶树品种',
        dataIndex: 'tvariety',
        key: 'tvariety',
      },
      {
        title: '品种数量（株）',
        dataIndex: 'tquantity',
        key: 'tquantity',
      },
      {
        title: '品种树龄（年）',
        dataIndex: 'tage',
        key: 'tage',
      },
      {
        title: '品种亩产（斤）',
        dataIndex: 'tyield',
        key: 'tyield',
      },
      // {
      //   title: '种植面积（平方米 ）',
      //   dataIndex: 'tarea',
      //   key: 'tarea',
      // },
      {
        title: '茶田面积（平方米）',
        dataIndex: 'ttarea',
        key: 'ttarea',
      },


      {
        title: '添加时间',
        dataIndex: 'tdate',
        key: 'tdate',
        align: 'center',
        // fixed: 'right',
        sorter: (a, b) => {
          //将日期转成毫秒数，有利于计算大小
          let atime = new Date(a.tdate.replace(/-/g, '/')).getTime();
          let btime = new Date(b.tdate.replace(/-/g, '/')).getTime();
          return atime - btime
        },
        defaultSortOrder: 'descend',
        render: (val) => {
          return val ? moment(val).format('YYYY-MM-DD HH:mm:ss') : ''

        },
      },
      {
        title: '茶田状态',
        dataIndex: 'state',
        key: 'state',
        fixed: 'right',
        align: 'center',
        render: (_, record) => {
          let color = ''
          let content = ''
          switch (record.state) {
            case 0:
              color = 'gold'
              content = '未审查未颁证'
              break
            case 1:
              color = 'cyan'
              content = '已审查未颁证'
              break
            case 3:
              color = 'green'
              content = '已审查已颁证'
              break
            case 5:
              color = 'purple'
              content = '外业审核通过'
              break
            case 4:
              color = 'red'
              content = '未通过'
              break

            default:
              break
          }
          return (<Tag color={color}>
            {content}</Tag>)
        },

      },
      {
        title: '操作',
        dataIndex: 'operation',
        fixed: 'right',
        align: 'center',
        hideInSearch: true,
        //render: (_, record) => status[record.id] //record拿到表单数据id
        render: (_, record) => [
          <div>
            <a key={2} onClick={() => this.formClick(record)}>修改 </a>
            <a key={3} onClick={() => deleteId(record.id)} style={{ color: 'red' }}>  删除 </a>
          </div>
        ]
      },
      {
        title: '定位',
        dataIndex: '',
        key: 'x',
        width: '100',
        fixed: 'right',
        align: 'center',
        render: (row2, record2) => {
          const {state} = record2
          return (
            <Button type="primary" size={"small"} onClick={() => {
              this.formClick(record2);
              const newArr = JSON.parse(record2.lunkuo);
              const data = [
                {
                  type: 'Polygon',
                  zoom: 13,
                  geometryCoord: [
                    newArr
                  ]

                },];


              scene.setZoomAndCenter(16, newArr[0])
              const polygonLayer = new PolygonLayer({
                zIndex: 10
              });
              polygonLayer.source(data, {
                parser: {
                  type: 'json',
                  coordinates: 'geometryCoord'
                }

              }).shape('fill').color('blue ').style({
                opacity: 1.0
              }).render();

              const lineLayer = new LineLayer({
                zIndex: 10
              });
              lineLayer.source(data, {
                parser: {
                  type: 'json',
                  coordinates: 'geometryCoord'
                }

              }).shape('line').color('blue').style({
                opacity: 1.0
              }).render();
              scene.addLayer(polygonLayer);
              scene.addLayer(lineLayer);

            }
            }> <EnvironmentOutlined/> </Button>
          )
        },
      },
    ];



    return (
      <PageContainer>
        <div>
          <div>
            {/*这是查询组件*/}
            <Datasearch {...this.props} />
          </div>

          <Card
          >
            <div>
            {/*这是新增组件*/}
            <DataAdd />
            </div>

            <div className={styles.container}>
              <div>
                <Tabs
                  // defaultActiveKey="1" onChange={callback}
                >
                  <TabPane tab="已颁证茶田" key="2">
                    <Table
                      columns={ultimatelycolumns}
                      //dataSource={this.props.arr.content(data, 1).sort((a, b) => {
                      //  return a.state - b.state;
                      //})}
                      dataSource={this.props.arr.content}
                      style={{whiteSpace: 'pre'}}
                      bordered
                      scroll={{x: 1800, y: 1000}}
                    />
                    <div>
                      <div>
                        {/*<Badge.Ribbon text="地图展示">*/}
                        {/*  <Card size="small">*/}
                        {/*    /!*<tparelmap/>*!/*/}
                        {/*  </Card>*/}
                        {/*</Badge.Ribbon>*/}
                        <div>
                          <this.tparelmap/>
                        </div>
                      </div>

                    </div>
                  </TabPane>
                  <TabPane tab="未颁证茶田" key="1">
                    <Table
                      columns={initiallycolumns}

                      dataSource={this.props.arr1.content}
                      style={{whiteSpace: 'pre'}}
                      bordered
                      scroll={{x: 1800, y: 1000}}
                    />
                  </TabPane>


                </Tabs>
              </div>
              <div>
                {/*<FormSizeDemo2//这是表格显示中修改组件
                  onCreate={this.formCreate}
                  visible={this.state.visible2}
                  onCancel={this.formCancel}
                  removeItem
                  */}{/*ref={this.formRef2}
                  props={this.props}
                  row2={this.state.row2}*/}{/*
                />*/}

              </div>
              <div>
                <FormSizeDemo//这是表格显示中修改组件
                  onCreate={this.onCreate}
                  visible={this.state.visible1}
                  onCancel={this.onCancel}
                  removeItem
                  ref={this.formRef}
                  props={this.props}
                  row={this.state.row}
                />

              </div>

            </div>
          </Card>
        </div>
      </PageContainer>
    )
  }
}

export default TableBordered
