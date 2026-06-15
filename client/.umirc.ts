import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  hash: true,
  layout: {
    title: 'Car API',
    locale: false,
  },
  routes: [
    { path: '/', redirect: '/about' },
    { path: '/login', layout: false, component: './Login' },
    { path: '/about', name: 'О программе', icon: 'InfoCircleOutlined', component: './About' },
    {
      path: '/feedback',
      name: 'Обратная связь',
      icon: 'MailOutlined',
      component: './Feedback',
    },
    {
      path: '/students',
      name: 'Список студентов',
      icon: 'TeamOutlined',
      component: './Students',
    },
    {
      path: '/cars',
      name: 'Автомобили',
      icon: 'CarOutlined',
      access: 'canAccessCars',
      component: './Cars',
    },
    {
      path: '/analytics',
      name: 'Аналитика',
      icon: 'BarChartOutlined',
      access: 'canAccessCars',
      component: './Analytics',
    },
  ],
  proxy: {
    '/api': {
      target: 'http://localhost:5212',
      changeOrigin: true,
    },
  },
  npmClient: 'npm',
});
