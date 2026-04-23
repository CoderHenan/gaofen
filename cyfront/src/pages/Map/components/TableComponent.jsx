import { Button } from 'antd';
import { connect } from 'dva';
import { useEffect, useState, useRef } from 'react';
import { useDispatch } from 'umi';
import { getMapImage } from "@/services/relics";
import { ProTable } from '@ant-design/pro-components';

const batchMap = {
  1: '第一批',
  2: '第二批',
  3: '第三批',
  4: '第四批',
  5: '第五批',
  6: '第六批',
  7: '第七批',
  8: '第八批',
  9: '第九批',
  10: '第十批',
  99: '特批',
};

const TableComponent = ({ locate, showmarker, relics_list, searchResults, loading }) => {
  console.log('后端返回的数据:', relics_list, searchResults);

  const actionRef = useRef();
  // const tableListDataSource = [];
  const [searchValue, setSearchValue] = useState('');
  const [tableListDataSource, setTableListDataSource] = useState([]); // 使用 state 来管理数据源
  const dispatch = useDispatch(); // 获取 dispatch 函数

  useEffect(() => {
    if (searchValue) {
      dispatch({
        type: 'relics/searchRelics',
        payload: { keyword: searchValue },
      });
    } else {
      dispatch({
        type: 'relics/fetchRelics',
      });
    }
  }, [searchValue, dispatch]);

  useEffect(() => {
    const list = searchValue ? searchResults : relics_list;
    setTableListDataSource(list);
    actionRef.current?.reload();
  }, [searchValue, relics_list, searchResults]);

  const columns = [
    {
      title: '名称',
      width: '20%',
      dataIndex: 'name',
      render: (_) => <a>{_}</a>,
    },
    {
      title: '时代',
      width: '10%',
      dataIndex: 'epoch',
    },
    {
      title: '地址',
      width: '20%',
      dataIndex: 'address',
    },
    {
      title: '公布批次',
      width: '10%',
      dataIndex: 'batch',
      initialValue: 0,
      filters: true,
      onFilter: true,
      valueType: 'text',
      valueEnum: {
        0: { text: '-' },
        1: { text: '第一批' },
        2: { text: '第二批' },
        3: { text: '第三批' },
        4: { text: '第四批' },
        5: { text: '第五批' },
        6: { text: '第六批' },
        7: { text: '第七批' },
        8: { text: '第八批' },
        9: { text: '第九批' },
        10: { text: '第十批' },
        99: { text: '特批' },
      },
    },
    {
      title: '公布时间',
      width: '10%',
      dataIndex: 'date',
      valueType: 'date',
      align: 'left',
    },
    {
      title: '经度',
      width: '10%',
      dataIndex: 'latitude',
    },
    {
      title: '纬度',
      width: '10%',
      dataIndex: 'longitude',
    },
    {
      title: '操作',
      width: '10%',
      key: 'option',
      valueType: 'option',
      render: (_, record) => [
        <a
          onClick={async () => {
            const data = await getMapImage(record.name);
            if (data) {
              locate([record.latitude, record.longitude], record.polygon, data.title, record.address, data.thumbnail_url);
            }
          }}
        >
          定位
        </a>,
      ],
    },
  ];

  const [buttontext, setButtontext] = useState('显示点标记');
  const [markerstate, setMarkerstate] = useState(0);
  const marker_list = [];

  const showhandle = () => {
    relics_list.forEach((relic) => {
      marker_list.push([relic.latitude, relic.longitude, relic.name]);
    });
    showmarker(marker_list, markerstate);
    setMarkerstate(markerstate === 0 ? 1 : 0);
    setButtontext(markerstate === 1 ? '显示点标记' : '隐藏点标记');
  };

  return (
    <ProTable
      actionRef={actionRef}
      columns={columns}
      pagination={{
        pageSize: 5, // 每页显示条目数
        showSizeChanger: true, // 显示页码选择器
        showQuickJumper: true, // 显示快速跳转
        pageSizeOptions: ['5', '10', '50', '100'],
      }}
      request={(params, sorter, filter) => {
        return Promise.resolve({
          data: tableListDataSource,
          success: true,
        });
      }}
      options={{ reload: false }}
      toolbar={{
        search: {
          onSearch: (value) => {
            setSearchValue(value);
          },
        },
        actions: [
          <Button onClick={showhandle}>{buttontext}</Button>,
          <Button
            key="primary"
            type="primary"
            onClick={() => {
              setSearchValue('');
            }}
          >
            显示所有
          </Button>,
        ],
      }}
      rowKey="id"
      search={false}
    />
  );
};

export default connect(({ relics }) => ({
  searchResults: relics.searchResults,
  relics_list: relics.relics_list,
  loading: relics.loading,
}))(TableComponent);
