import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Space,
  Table,
  message,
} from 'antd';
import { useEffect, useMemo, useState } from 'react';
import type { Car, CreateCarDto, EntityDto } from '@/services/cars';
import {
  createCar,
  deleteCar,
  getCarBrands,
  getCars,
  getTrimLevels,
  updateCar,
} from '@/services/cars';

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [brands, setBrands] = useState<EntityDto[]>([]);
  const [trimLevels, setTrimLevels] = useState<EntityDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterBrand, setFilterBrand] = useState<string>('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [form] = Form.useForm<CreateCarDto>();

  const loadData = async () => {
    setLoading(true);
    try {
      const [carsData, brandsData, trimData] = await Promise.all([
        getCars(),
        getCarBrands(),
        getTrimLevels(),
      ]);
      setCars(carsData);
      setBrands(brandsData);
      setTrimLevels(trimData);
    } catch {
      message.error('Не удалось загрузить данные с сервера');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredCars = useMemo(() => {
    if (!filterBrand.trim()) {
      return cars;
    }
    const query = filterBrand.trim().toLowerCase();
    return cars.filter((car) => car.carBrandName.toLowerCase().includes(query));
  }, [cars, filterBrand]);

  const openCreateModal = () => {
    setEditingCar(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEditModal = (car: Car) => {
    setEditingCar(car);
    form.setFieldsValue({
      name: car.name,
      carBrandId: car.carBrandId,
      trimLevelId: car.trimLevelId,
      amount: car.amount,
    });
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editingCar) {
        await updateCar(editingCar.id, values);
        message.success('Автомобиль обновлён');
      } else {
        await createCar(values);
        message.success('Автомобиль добавлен');
      }
      setModalOpen(false);
      await loadData();
    } catch {
      message.error('Ошибка при сохранении');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteCar(id);
      message.success('Автомобиль удалён');
      await loadData();
    } catch {
      message.error('Ошибка при удалении');
    }
  };

  return (
    <PageContainer title="Автомобили">
      <Card style={{ marginBottom: 16 }}>
        <Space wrap>
          <Input
            placeholder="Фильтр по марке"
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
            allowClear
            style={{ width: 240 }}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>
            Добавить автомобиль
          </Button>
        </Space>
      </Card>

      <Card>
        <Table<Car>
          rowKey="id"
          loading={loading}
          dataSource={filteredCars}
          columns={[
            { title: 'ID', dataIndex: 'id', width: 70 },
            { title: 'Название', dataIndex: 'name' },
            { title: 'Марка', dataIndex: 'carBrandName' },
            { title: 'Комплектация', dataIndex: 'trimLevelName' },
            { title: 'Количество', dataIndex: 'amount', width: 120 },
            {
              title: 'Действия',
              width: 140,
              render: (_, record) => (
                <Space>
                  <Button
                    icon={<EditOutlined />}
                    size="small"
                    onClick={() => openEditModal(record)}
                  />
                  <Popconfirm
                    title="Удалить автомобиль?"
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

      <Modal
        title={editingCar ? 'Редактирование автомобиля' : 'Новый автомобиль'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleSubmit}
        okText="Сохранить"
        cancelText="Отмена"
        destroyOnClose
      >
        <Form form={form} layout="vertical" preserve={false}>
          <Form.Item
            label="Название"
            name="name"
            rules={[{ required: true, message: 'Введите название' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Марка"
            name="carBrandId"
            rules={[{ required: true, message: 'Выберите марку' }]}
          >
            <Select
              options={brands.map((b) => ({ label: b.name, value: b.id }))}
              placeholder="Выберите марку"
            />
          </Form.Item>
          <Form.Item
            label="Комплектация"
            name="trimLevelId"
            rules={[{ required: true, message: 'Выберите комплектацию' }]}
          >
            <Select
              options={trimLevels.map((t) => ({ label: t.name, value: t.id }))}
              placeholder="Выберите комплектацию"
            />
          </Form.Item>
          <Form.Item
            label="Количество"
            name="amount"
            rules={[{ required: true, message: 'Укажите количество' }]}
            initialValue={0}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
}
