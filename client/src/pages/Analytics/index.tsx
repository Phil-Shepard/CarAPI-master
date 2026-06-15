import { DownloadOutlined } from '@ant-design/icons';
import { Column } from '@ant-design/charts';
import { PageContainer } from '@ant-design/pro-components';
import { Button, Card, Input, Space, message } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import type { Car } from '@/services/cars';
import { getCars } from '@/services/cars';

interface BrandChartItem {
  brand: string;
  count: number;
}

export default function AnalyticsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterBrand, setFilterBrand] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getCars();
        setCars(data);
      } catch {
        message.error('Не удалось загрузить данные для аналитики');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filteredCars = useMemo(() => {
    if (!filterBrand.trim()) {
      return cars;
    }
    const query = filterBrand.trim().toLowerCase();
    return cars.filter((car) => car.carBrandName.toLowerCase().includes(query));
  }, [cars, filterBrand]);

  const chartData = useMemo<BrandChartItem[]>(() => {
    const map = new Map<string, number>();
    filteredCars.forEach((car) => {
      map.set(car.carBrandName, (map.get(car.carBrandName) ?? 0) + car.amount);
    });
    return Array.from(map.entries()).map(([brand, count]) => ({ brand, count }));
  }, [filteredCars]);

  const exportToExcel = () => {
    const rows = filteredCars.map((car) => ({
      Название: car.name,
      Марка: car.carBrandName,
      Комплектация: car.trimLevelName,
      Количество: car.amount,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Автомобили');
    XLSX.writeFile(workbook, 'cars-export.xlsx');
    message.success('Файл Excel сформирован');
  };

  return (
    <PageContainer title="Аналитика">
      <Card style={{ marginBottom: 16 }}>
        <Space wrap>
          <Input
            placeholder="Фильтр по марке (для графика и экспорта)"
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
            allowClear
            style={{ width: 320 }}
          />
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={exportToExcel}
            disabled={filteredCars.length === 0}
          >
            Экспорт в Excel
          </Button>
        </Space>
      </Card>

      <Card title="Количество автомобилей по маркам" loading={loading}>
        {chartData.length > 0 ? (
          <Column
            data={chartData}
            xField="brand"
            yField="count"
            label={{ position: 'top' }}
            height={360}
          />
        ) : (
          <p>Нет данных для построения графика</p>
        )}
      </Card>
    </PageContainer>
  );
}
