import { DingdingOutlined } from '@ant-design/icons';
import { Button, Card, Steps, Result, Descriptions } from 'antd';
import { Fragment } from 'react';
import { GridContent } from '@ant-design/pro-layout';
import styles from './index.less';
const { Step } = Steps;

const extra = (
  <Fragment>
    <Button type="primary">返回列表</Button>
    <Button>查看申请</Button>

  </Fragment>
);
export default () => (
  <GridContent>
    <Card bordered={false}>
      <Result
        status="success"
        title="提交成功"
        extra={extra}
        style={{
          marginBottom: 16,
        }}
      >
      </Result>
    </Card>
  </GridContent>
);
