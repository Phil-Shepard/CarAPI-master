import { PageContainer } from '@ant-design/pro-components';
import { Button, Card, Form, Input, Modal, Typography, message } from 'antd';
import { useState } from 'react';

const { Paragraph } = Typography;

interface FeedbackForm {
  name: string;
  email: string;
  message: string;
}

export default function FeedbackPage() {
  const [form] = Form.useForm<FeedbackForm>();
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState<FeedbackForm | null>(null);

  const onFinish = (values: FeedbackForm) => {
    setSubmitted(values);
    setModalOpen(true);
    message.success('Форма успешно отправлена');
  };

  return (
    <PageContainer title="Обратная связь">
      <Card style={{ maxWidth: 640 }}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Имя"
            name="name"
            rules={[{ required: true, message: 'Введите имя' }]}
          >
            <Input placeholder="Ваше имя" />
          </Form.Item>

          <Form.Item
            label="Электронная почта"
            name="email"
            rules={[
              { required: true, message: 'Введите email' },
              { type: 'email', message: 'Некорректный формат email' },
            ]}
          >
            <Input placeholder="example@mail.ru" />
          </Form.Item>

          <Form.Item
            label="Сообщение"
            name="message"
            rules={[{ required: true, message: 'Введите сообщение' }]}
          >
            <Input.TextArea rows={4} placeholder="Ваше сообщение" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Отправить
            </Button>
          </Form.Item>
        </Form>
      </Card>

      <Modal
        title="Данные формы"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={[
          <Button key="ok" type="primary" onClick={() => setModalOpen(false)}>
            OK
          </Button>,
        ]}
      >
        {submitted && (
          <>
            <Paragraph>
              <strong>Имя:</strong> {submitted.name}
            </Paragraph>
            <Paragraph>
              <strong>Email:</strong> {submitted.email}
            </Paragraph>
            <Paragraph>
              <strong>Сообщение:</strong> {submitted.message}
            </Paragraph>
          </>
        )}
      </Modal>
    </PageContainer>
  );
}
