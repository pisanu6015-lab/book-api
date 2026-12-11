import { Injectable, NotFoundException } from '@nestjs/common';
import { INITIAL_MENUS } from './menus.data.js';
import type { Menu } from './menus.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { QueryMenuDto } from './dto/query-menu.dto.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...INITIAL_MENUS];
  private nextId = Math.max(0, ...this.items.map((m) => m.id)) + 1;

  // กรอง shop และ maxPrice พร้อมกันได้ (ถ้าส่งมา ต้องตรงทั้งคู่)
  findAll(query: QueryMenuDto) {
    const { shop, maxPrice, page = 1, limit = 10 } = query;
    const filtered = this.items.filter(
      (m) =>
        (shop === undefined || m.shop.toLowerCase() === shop.toLowerCase()) &&
        (maxPrice === undefined || m.price <= maxPrice),
    );
    const total = filtered.length;
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  // ค้นจากชื่ออาหารและชื่อร้าน ไม่แยกตัวพิมพ์ใหญ่เล็ก
  search(q?: string): Menu[] {
    const keyword = (q ?? '').trim().toLowerCase();
    if (!keyword) return this.items;
    return this.items.filter(
      (m) =>
        m.name.toLowerCase().includes(keyword) ||
        m.shop.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Menu {
    const item = this.items.find((m) => m.id === id);
    if (!item) throw new NotFoundException(`Menu ${id} not found`);
    return item;
  }

  create(dto: CreateMenuDto): { id: number } {
    const item: Menu = { id: this.nextId++, ...dto };
    this.items.push(item);
    return { id: item.id };
  }

  update(id: number, dto: UpdateMenuDto): Menu {
    const item = this.findOne(id);
    Object.assign(item, dto);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items = this.items.filter((m) => m.id !== item.id);
  }
}