import {
  IsIn,
  IsInt,
  IsString,
  Length,
  Matches,
  Max,
  Min,
} from 'class-validator';
import { BOOKING_ROOMS, type BookingRoom } from '../bookings.data.js';

export class CreateBookingDto {
  @IsIn(BOOKING_ROOMS)
  room: BookingRoom;

  @IsString()
  @Length(1, 80)
  bookedBy: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD',
  })
  date: string;

  @IsInt()
  @Min(8)
  @Max(18)
  startHour: number;

  @IsInt()
  @Min(1)
  @Max(4)
  hours: number;
}