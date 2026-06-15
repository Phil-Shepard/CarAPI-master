import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { Button, Card, Form, Input, Popconfirm, Space, Table, Typography, message } from 'antd';
import { useEffect, useState } from 'react';

interface Student {
  id: number;
  name: string;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [count, setCount] = useState(0);
  const [form] = Form.useForm<{ name: string }>();

  useEffect(() => {
    setCount(students.length);
    console.log(`Количество студентов в списке: ${students.length}`);
  }, [students]);

  const handleAdd = (values: { name: string }) => {
    const newStudent: Student = {
      id: Date.now(),
      name: values.name.trim(),
    };
    setStudents((prev) => [...prev, newStudent]);
    form.resetFields();
    message.success('Студент добавлен');
  };

  const handleDelete = (id: number) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    message.success('Запись удалена');
  };

  return (
    <PageContainer title="Список студентов">
      <Card style={{ marginBottom: 16 }}>
        <Typography.Paragraph>
          Всего записей в списке: <strong>{count}</strong>
        </Typography.Paragraph>
        <Form form={form} layout="inline" onFinish={handleAdd}>
          <Form.Item
            name="name"
            rules={[{ required: true, message: 'Введите имя студента' }]}
          >
            <Input placeholder="Имя студента" style={{ width: 280 }} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>
              Добавить
            </Button>
          </Form.Item>
        </Form>
      </Card>

      <Card>
        <Table<Student>
          rowKey="id"
          dataSource={students}
          pagination={false}
          locale={{ emptyText: 'Список пуст. Добавьте первого студента.' }}
          columns={[
            { title: 'ID', dataIndex: 'id', width: 120 },
            { title: 'Имя', dataIndex: 'name' },
            {
              title: 'Действия',
              width: 120,
              render: (_, record) => (
                <Space>
                  <Popconfirm
                    title="Удалить запись?"
                    onConfirm={() => handleDelete(record.id)}
                  >
                    <Button danger icon={<DeleteOutlined />} size="small" />
                  </Popconfirm>
                </Space>
              ),
            },
          ]}
        />
      </Card>
    </PageContainer>
  );
}
