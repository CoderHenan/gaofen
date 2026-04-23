import React, { useEffect } from 'react';
import { connect } from 'umi';
import { Table, Spin, Alert, Card, Row, Col, Progress, Statistic } from 'antd';
import { PageContainer } from '@ant-design/pro-layout';
import { Column } from '@ant-design/charts';

const SurveyStatistics = ({ dispatch, surveyStatistics }) => {
  const { data, basicSituationData, loading } = surveyStatistics;

  useEffect(() => {
    dispatch({
      type: 'surveyStatistics/fetchSurveyStatistics',
    });
    dispatch({
      type: 'surveyStatistics/fetchBasicSituationStatistics',
    });
  }, [dispatch]);

 const finalResultColumns = [
    {
      title: '总数据条数',
      dataIndex: 'total_count',
      key: 'total_count',
    },
    {
      title: '类型数量',
      dataIndex: 'type_count',
      key: 'type_count',
    },
    {
      title: '已调查数量',
      dataIndex: 'surveyed_count',
      key: 'surveyed_count',
    },
    {
      title: '未调查数量',
      dataIndex: 'not_surveyed_count',
      key: 'not_surveyed_count',
    },
  ];

  const finalResultData = [
    {
      key: '1',
      total_count: data.total_count,
      surveyed_count: data.surveyed_count,
      not_surveyed_count: data.not_surveyed_count,
      type_count: data.type_count,
    },
  ];

  const basicSituationColumns = [
    {
      title: '种类名称',
      dataIndex: 'sur_type',
      key: 'sur_type',
    },
    {
      title: '种类数量',
      dataIndex: 'vquantity',
      key: 'vquantity',
      defaultSortOrder: 'descend',
      sorter: (a, b) => a.vquantity - b.vquantity,
    },
    {
      title: '已调查数量',
      dataIndex: 'vyield',
      key: 'vyield',
    },
    {
      title: '未调查数量',
      dataIndex: 'varea',
      key: 'varea',
    },
  ];

  const prepareColumnData = () => {
    const result = [];
    // 使用 slice() 创建一个数组副本，然后反转顺序
    basicSituationData.slice().reverse().forEach(item => {
      result.push({
        type: item.sur_type,
        category: '种类数量',
        value: item.vquantity
      });
      result.push({
        type: item.sur_type,
        category: '已调查数量',
        value: item.vyield
      });
      result.push({
        type: item.sur_type,
        category: '未调查数量',
        value: item.varea
      });
    });
    return result;
  };


  // 柱状图配置
  const columnConfig = {
    data: prepareColumnData(),
    isGroup: true,
    xField: 'type',
    yField: 'value',
    seriesField: 'category',
    label: {
      position: 'top',
      style: {
        fontSize: 12,
      },
    },
    legend: {
      position: 'top',
    },
    columnStyle: {
      radius: [4, 4, 0, 0],
    },
    height: 300,
    columnWidthRatio: 0.5, // 调整柱子宽度，值范围 0-1
    // 调整组内柱子之间的间距
    groupField: 'category',
    dodgePadding: 2,
    // 调整组之间的间距
    marginRatio: 0.1,
    };

  // 计算已调查的百分比
  const surveyedPercentage = data.total_count > 0
    ? Math.round((data.surveyed_count / data.total_count) * 100)
    : 0;

  return (
    <PageContainer>
      <Spin spinning={loading}>
        <Card title="最终成果统计" style={{ marginBottom: 24 }}>
          <Row justify="center">
            <Col span={23}>
              <Progress
                percent={surveyedPercentage}
                status="active"
                strokeWidth={20}
                format={(percent) => `${percent}% 已调查`}
              />
            </Col>
          </Row>
          <Row gutter={16} style={{ marginTop: 24, paddingLeft: '33px' }}>
            <Col span={6}>
              <Statistic title="总数据条数" value={data.total_count} />
            </Col>
            <Col span={6}>
              <Statistic title="类型数量" value={data.type_count} />
            </Col>
            <Col span={6}>
              <Statistic title="已调查数量" value={data.surveyed_count} valueStyle={{ color: '#3f8600' }} />
            </Col>
            <Col span={6}>
              <Statistic title="未调查数量" value={data.not_surveyed_count} valueStyle={{ color: '#cf2913' }} />
            </Col>

          </Row>
        </Card>

        <Card title="各类基本情况" style={{ marginTop: 24 }}>
          <Column {...columnConfig} />
          <Table
            columns={basicSituationColumns}
            dataSource={basicSituationData}
            pagination={false}
            style={{ marginTop: 16 }}
          />
          {!loading && basicSituationData.length === 0 && (
            <Alert
              message="没有数据"
              description="当前没有可用的基本情况数据。"
              type="info"
              showIcon
            />
          )}
        </Card>
      </Spin>
    </PageContainer>
  );
};

export default connect(({ surveyStatistics }) => ({
  surveyStatistics,
}))(SurveyStatistics);
