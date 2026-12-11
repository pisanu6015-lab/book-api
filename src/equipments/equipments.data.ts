export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;

export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];

export interface Equipment {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}

export const INITIAL_EQUIPMENTS: Equipment[] = [
  { id: 1, name: 'Canon EOS R6', type: 'camera', status: 'available', pricePerDay: 800, year: 2565 },
  { id: 2, name: 'MacBook Pro 14', type: 'laptop', status: 'borrowed', pricePerDay: 600, year: 2566 },
  { id: 3, name: 'DHT22 Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 50, year: 2564 },
  { id: 4, name: 'Epson Projector X1', type: 'projector', status: 'repair', pricePerDay: 400, year: 2560 },
  { id: 5, name: 'Sony A7 III', type: 'camera', status: 'borrowed', pricePerDay: 900, year: 2563 },
];