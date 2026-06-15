import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { history, useModel } from '@umijs/max';
import { Alert, Button, Card, Form, Input, Typography, message } from 'antd';
import { useState } from 'react';
import { login, register, verifyAllUsers } from '@/services/auth';

interface LoginForm {
  login: string;
  password: string;
}

export default function LoginPage() {
  const { setInitialState } = useModel('@@initialState');
  const [form] = Form.useForm<LoginForm>();
  const [loading, setLoading] = useState(false);

  const saveSession = async (token: string, userLogin: string) => {
    localStorage.setItem('token', token);
    localStorage.setItem('login', userLogin);
    await setInitialState((state) => ({
      ...state,
      currentUser: { token, login: userLogin },
    }));
    message.success('Авторизация успешна');
    history.push('/cars');
  };

  const onLogin = async (values: LoginForm) => {
    setLoading(true);
    try {
      const response = await login(values);
      await saveSession(response.token, response.user.login);
    } catch (error: any) {
      const errorText = error?.data || error?.message || '';
      if (String(errorText).includes('верифицирован')) {
        message.warning('Пользователь не верифицирован. Выполняется верификация...');
        try {
          await verifyAllUsers();
          const response = await login(values);
          await saveSession(response.token, response.user.login);
          return;
        } catch {
          message.error('Не удалось выполнить вход после верификации');
        }
      } else {
        message.error('Неверный логин или пароль');
      }
    } finally {
      setLoading(false);
    }
  };

  const onRegister = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      await register(values);
      await verifyAllUsers();
      const response = await login(values);
      await saveSession(response.token, response.user.login);
    } catch {
      message.error('Не удалось зарегистрироваться');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f0f2f5',
      }}
    >
      <Card style={{ width: 400 }}>
        <Typography.Title level={3} style={{ textAlign: 'center' }}>
          Вход в систему
        </Typography.Title>
        <Alert
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
          message="Доступ к разделам «Автомобили» и «Аналитика» только после авторизации."
        />
        <Form form={form} layout="vertical" onFinish={onLogin}>
          <Form.Item
            label="Логин"
            name="login"
            rules={[{ required: true, message: 'Введите логин' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Логин" />
          </Form.Item>
          <Form.Item
            label="Пароль"
            name="password"
            rules={[{ required: true, message: 'Введите пароль' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Пароль" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Войти
            </Button>
          </Form.Item>
          <Form.Item>
            <Button block onClick={onRegister} loading={loading}>
              Зарегистрироваться
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
