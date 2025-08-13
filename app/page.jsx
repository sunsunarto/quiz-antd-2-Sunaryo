"use client";
import React from 'react';
import { Typography, Divider, Button, Space } from 'antd';
import "./page.css";

const { Title, Paragraph } = Typography;

function Home() {
  return (
    <div className="Homecontainer">
    <Title level={2}>Emergency Contacts</Title>
    <div className="contactCon1 text-center bg-blue-100 max-w-sm mx-auto">
      <Paragraph><strong>Name:</strong><br/>
        Sunaryo <br/>
        <strong>Phone:</strong><br/>
        +621234567890</Paragraph>
      <Space>
        <Button type="primary" href="tel:+621234567890">Call</Button>
        <Button danger>Delete</Button>
      </Space>
    </div>
      <Divider />
    <div className="contactCon2 text-center bg-red-100 max-w-sm mx-auto">
      <Paragraph><strong>Name:</strong><br/>
      Sunaryo<br/>
      <strong>Phone:</strong><br/>
      +621234567890</Paragraph>
      <Space>
        <Button type="primary" href="tel:+621234567890">Call</Button>
        <Button danger>Delete</Button>
      </Space>
      <Divider />
    </div>
    <div className="backButton text-center mx-auto max-w-sm">
      <Button type="ghost">Back</Button>
    </div>
    </div>
  );
};

export default Home;
