import { request } from '@umijs/max';

export interface Car {
  id: number;
  name: string;
  carBrandId: number;
  carBrandName: string;
  trimLevelId: number;
  trimLevelName: string;
  amount: number;
}

export interface CreateCarDto {
  name: string;
  carBrandId: number;
  trimLevelId: number;
  amount: number;
}

export interface EntityDto {
  id: number;
  name: string;
}

export async function getCars(): Promise<Car[]> {
  return request<Car[]>('/api/Cars');
}

export async function createCar(data: CreateCarDto): Promise<Car> {
  return request<Car>('/api/Cars', {
    method: 'POST',
    data,
  });
}

export async function updateCar(id: number, data: CreateCarDto): Promise<Car> {
  return request<Car>(`/api/Cars/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteCar(id: number): Promise<void> {
  await request(`/api/Cars/${id}`, { method: 'DELETE' });
}

export async function getCarBrands(): Promise<EntityDto[]> {
  return request<EntityDto[]>('/api/CarBrands');
}

export async function getTrimLevels(): Promise<EntityDto[]> {
  return request<EntityDto[]>('/api/TrimLevels');
}
