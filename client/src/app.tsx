import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import type { RequestConfig, RunTimeLayoutConfig } from '@umijs/max';
import { history } from '@umijs/max';
import { Avatar, Button, Dropdown, Result, Space } from 'antd';
import ruRU from 'antd/locale/ru_RU';

const TOKEN_KEY = 'token';
const LOGIN_KEY = 'login';
const PROTECTED_PATHS = ['/cars', '/analytics'];

export interface CurrentUser {
  login: string;
  token: string;
}

export async function getInitialState(): Promise<{ currentUser?: CurrentUser }> {
  const token = localStorage.getItem(TOKEN_KEY);
  const login = localStorage.getItem(LOGIN_KEY);

  if (token && login) {
    return { currentUser: { login, token } };
  }

  return {};
}

export const antd = () => ({
  locale: ruRU,
});

export const layout: RunTimeLayoutConfig = ({ initialState, setInitialState }) => ({
  logo: '/logo.svg',
  menu: {
    locale: false,
  },
  menuDataRender: (menuData) => {
    if (initialState?.currentUser) {
      return menuData;
    }

    return menuData.filter((item) => !PROTECTED_PATHS.includes(item.path || ''));
  },
  onPageChange: () => {
    const { pathname } = history.location;

    if (!initialState?.currentUser && PROTECTED_PATHS.includes(pathname)) {
      history.push('/login');
    }
  },
  unAccessible: (
    <Result
      status="403"
      title="Нет доступа"
      subTitle="Раздел доступен только после входа в систему."
      extra={
        <Button type="primary" onClick={() => history.push('/login')}>
          Войти
        </Button>
      }
    />
  ),
  rightContentRender: () => {
    const user = initialState?.currentUser;

    if (!user) {
      return (
        <a onClick={() => history.push('/login')} style={{ cursor: 'pointer' }}>
          Войти
        </a>
      );
    }

    return (
      <Dropdown
        menu={{
          items: [
            {
              key: 'logout',
              icon: <LogoutOutlined />,
              label: 'Выйти',
              onClick: () => {
                localStorage.removeItem(TOKEN_KEY);
                localStorage.removeItem(LOGIN_KEY);
                setInitialState({ ...initialState, currentUser: undefined });
                history.push('/login');
              },
            },
          ],
        }}
      >
        <Space style={{ cursor: 'pointer' }}>
          <Avatar icon={<UserOutlined />} size="small" />
          {user.login}
        </Space>
      </Dropdown>
    );
  },
});

export const request: RequestConfig = {
  timeout: 10000,
  requestInterceptors: [
    (url, options) => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        return { url, options };
      }

      return {
        url,
        options: {
          ...options,
          headers: {
            ...options.headers,
            Authorization: `Bearer ${token}`,
          },
        },
      };
    },
  ],
};
