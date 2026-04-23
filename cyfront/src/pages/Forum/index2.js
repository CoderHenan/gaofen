import React, { useEffect, useState } from 'react';
import { connect } from 'umi';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, List, Form, Input, Button, Avatar, message, Pagination, Modal, Row, Col } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import moment from 'moment';

const Forum = ({ dispatch, forum, token }) => {
  const [form] = Form.useForm();
  const { posts } = forum;
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const pageSize = 5;

  useEffect(() => {
    dispatch({
      type: 'forum/fetchPosts',
    });
  }, [dispatch]);

  const handleFinish = (values) => {
    dispatch({
      type: 'forum/createPost',
      payload: values,
    });
    form.resetFields();
    setIsModalVisible(false);
    message.success('帖子已成功发布');
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleSearch = (value) => {
    setSearchValue(value.toLowerCase());
  };

  const currentPosts = posts
    .filter((post) => {
      const lowerSearchValue = searchValue.toLowerCase();
      return (
        post.title.toLowerCase().includes(lowerSearchValue) ||
        post.content.toLowerCase().includes(lowerSearchValue) ||
        (post.username || '匿名用户').toLowerCase().includes(lowerSearchValue)
      );
    })
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <PageContainer
      style={{
        backgroundColor: '#f7f7f7',
        paddingTop: 16,
        paddingBottom: 16,
        minHeight: '100vh',
      }}
    >
      <Card
        bordered={false}
        style={{
          background: '#fff',
          borderRadius: 10,
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.1)',
          marginBottom: 24,
        }}
      >
        <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
          <Col>
            <Input.Search
              placeholder="搜索帖子标题、内容或用户"
              enterButton="搜索"
              onSearch={handleSearch}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value.toLowerCase())}
              style={{
                width: 300,
                borderRadius: 20,
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              }}
            />
          </Col>
          <Col>
            <Button
              type="primary"
              onClick={() => setIsModalVisible(true)}
              style={{
                borderRadius: 20,
                backgroundImage: 'linear-gradient(45deg, #4CAF50, #2d6a4f)',
                borderColor: '#2d6a4f',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              }}
            >
              发布帖子
            </Button>
          </Col>
        </Row>
      </Card>

      <List
        itemLayout="vertical"
        dataSource={currentPosts}
        renderItem={(post) => (
          <List.Item
            key={post.id}
            style={{
              backgroundColor: '#fff',
              borderRadius: 8,
              padding: '16px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              marginBottom: '16px',
              minHeight: '180px',
            }}
          >
            <List.Item.Meta
              avatar={<Avatar icon={<UserOutlined />} />}
              title={<span style={{ fontSize: '16px', fontWeight: 'bold' }}>{post.title}</span>}
              description={
                <div>
                  <span style={{ color: '#666' }}>{post.username || '匿名用户'}</span>
                  <span style={{ float: 'right', color: '#999' }}>
                    {moment(post.created_at).format('YYYY-MM-DD HH:mm:ss')}
                  </span>
                </div>
              }
            />
            <div style={{ color: '#333', lineHeight: '1.5' }}>{post.content}</div>
            {/* 删除按钮已移除 */}
          </List.Item>
        )}
      />
      <Pagination
        current={currentPage}
        pageSize={pageSize}
        total={posts.length}
        onChange={handlePageChange}
        style={{
          textAlign: 'center',
          marginTop: '16px',
          borderTop: '1px solid #f0f0f0',
          paddingTop: '16px',
        }}
      />

      {/* 弹框 */}
      <Modal
        title="发布帖子"
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={600}
        style={{
          borderRadius: '10px',
          padding: '24px',
        }}
      >
        <Form form={form} onFinish={handleFinish} layout="vertical">
          <Form.Item
            name="title"
            label="帖子标题"
            rules={[{ required: true, message: '请输入帖子标题' }]}
          >
            <Input
              placeholder="请输入帖子标题"
              style={{
                borderRadius: 8,
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                marginBottom: 16,
              }}
            />
          </Form.Item>
          <Form.Item
            name="content"
            label="帖子内容"
            rules={[{ required: true, message: '请输入帖子内容' }]}
          >
            <Input.TextArea
              rows={4}
              placeholder="请输入帖子内容"
              style={{
                borderRadius: 8,
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                marginBottom: 16,
              }}
            />
          </Form.Item>
          <Form.Item>
            <Button
              onClick={() => setIsModalVisible(false)}
              style={{
                marginRight: 8,
                borderRadius: 8,
                backgroundColor: '#f0f0f0',
                borderColor: '#f0f0f0',
              }}
            >
              取消
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              style={{
                borderRadius: 8,
                backgroundColor: '#2d6a4f',
                borderColor: '#2d6a4f',
              }}
            >
              确定
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default connect(({ forum }) => ({
  forum,
}))(Forum);
