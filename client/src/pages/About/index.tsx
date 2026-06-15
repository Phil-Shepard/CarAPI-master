import { UserOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { Button, Card, Modal, Typography } from 'antd';
import { useState } from 'react';

const { Paragraph, Title } = Typography;

export default function AboutPage() {
  const [open, setOpen] = useState(false);

  return (
    <PageContainer title="О программе">
      <Card>
        <Title level={4}>Car API Client</Title>
        <Paragraph>
          Клиентское приложение для работы с REST API автомобилей. Разработано с
          использованием React, UmiJS и Ant Design в рамках практических работ.
        </Paragraph>
        <Paragraph>
          Приложение включает страницы обратной связи, локального списка студентов,
          CRUD-операций с автомобилями, авторизацию, визуализацию данных и экспорт в
          Excel.
        </Paragraph>
        <Button type="primary" icon={<UserOutlined />} onClick={() => setOpen(true)}>
          О разработчике
        </Button>
      </Card>

      <Modal
        title="Разработчик"
        open={open}
        onCancel={() => setOpen(false)}
        footer={[
          <Button key="close" onClick={() => setOpen(false)}>
            Закрыть
          </Button>,
        ]}
      >
        <div style={{ textAlign: 'center' }}>
          <img
            src="/developer.svg"
            alt="Разработчик"
            style={{ maxWidth: '100%', borderRadius: 8, marginBottom: 16 }}
          />
          <Paragraph strong>Студент группы ИНМиТ</Paragraph>
          <Paragraph type="secondary">Практическая работа — UmiJS + Ant Design</Paragraph>
        </div>
      </Modal>
    </PageContainer>
  );
}
