export const BOOKING_ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;
export type BookingRoom = (typeof BOOKING_ROOMS)[number];

export interface Booking {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const INITIAL_BOOKINGS: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Somchai Jaidee', date: '2026-12-15', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Somsri Rakrian', date: '2026-12-15', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'Wichai Tangjai', date: '2026-12-16', startHour: 10, hours: 1 },
  { id: 4, room: 'R402', bookedBy: 'Napa Mankong', date: '2026-12-16', startHour: 14, hours: 2 },
  { id: 5, room: 'R301', bookedBy: 'Kitti Pattana', date: '2026-12-17', startHour: 8, hours: 4 },
  { id: 6, room: 'R302', bookedBy: 'Oranong Sawang', date: '2026-12-17', startHour: 11, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'Thawatchai Charoen', date: '2026-12-18', startHour: 15, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'Pimchanok Kengkaj', date: '2026-12-18', startHour: 9, hours: 3 },
  { id: 9, room: 'R301', bookedBy: 'Phanupong Chanchalad', date: '2026-12-19', startHour: 16, hours: 2 },
  { id: 10, room: 'R401', bookedBy: 'Sudarat Suksan', date: '2026-12-20', startHour: 12, hours: 1 },
];