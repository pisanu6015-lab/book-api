import { Injectable, NotFoundException } from '@nestjs/common';
import { type Booking, INITIAL_BOOKINGS } from './bookings.data.js';
import type { CreateBookingDto } from './dto/create-booking.dto.js';
import type { QueryBookingDto } from './dto/query-booking.dto.js';
import type { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
  private bookings: Booking[] = structuredClone(INITIAL_BOOKINGS);
  private nextId =
    this.bookings.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: QueryBookingDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    let filtered = this.bookings;
    if (query.room) {
      filtered = filtered.filter((item) => item.room === query.room);
    }
    if (query.date) {
      filtered = filtered.filter((item) => item.date === query.date);
    }

    const total = filtered.length;
    const start = (page - 1) * limit;

    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  search(q?: string): Booking[] {
    if (!q || !q.trim()) {
      return [];
    }
    const keyword = q.trim().toLowerCase();
    return this.bookings.filter((item) =>
      item.bookedBy.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Booking {
    const booking = this.bookings.find((item) => item.id === id);
    if (!booking) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return booking;
  }

  create(dto: CreateBookingDto): Booking {
    const created: Booking = {
      id: this.nextId++,
      ...dto,
    };
    this.bookings.push(created);
    return created;
  }

  update(id: number, dto: UpdateBookingDto): Booking {
    const booking = this.findOne(id);
    Object.assign(booking, dto);
    return booking;
  }

  remove(id: number): void {
    const index = this.bookings.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    this.bookings.splice(index, 1);
  }
}