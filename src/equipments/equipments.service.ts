import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { QueryEquipmentDto } from './dto/query-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { Equipment, INITIAL_EQUIPMENTS } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  private equipments: Equipment[] = structuredClone(INITIAL_EQUIPMENTS);
  private nextId =
    this.equipments.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: QueryEquipmentDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    let filtered = this.equipments;

    // กรองด้วย type และ status (ถ้าส่งมาพร้อมกันจะกรองทั้งสองเงื่อนไข)
    if (query.type) {
      filtered = filtered.filter((item) => item.type === query.type);
    }
    if (query.status) {
      filtered = filtered.filter((item) => item.status === query.status);
    }

    const total = filtered.length;
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  search(q?: string): Equipment[] {
    if (!q || !q.trim()) {
      return [];
    }
    const keyword = q.trim().toLowerCase();
    return this.equipments.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Equipment {
    const equipment = this.equipments.find((item) => item.id === id);
    if (!equipment) {
      throw new NotFoundException(`Equipment with ID ${id} not found`);
    }
    return equipment;
  }

 create(input: Omit<Equipment, 'id'>): Equipment {
  const created: Equipment = {
    id: this.nextId++,
    ...input,
  };
  this.equipments.push(created);
  return created;
}

  update(id: number, dto: UpdateEquipmentDto): Equipment {
    const index = this.equipments.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Equipment with ID ${id} not found`);
    }
    this.equipments[index] = {
      ...this.equipments[index],
      ...dto,
    };
    return this.equipments[index];
  }

  remove(id: number): void {
    const index = this.equipments.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Equipment with ID ${id} not found`);
    }
    this.equipments.splice(index, 1);
  }
}