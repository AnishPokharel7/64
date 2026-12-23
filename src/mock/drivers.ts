import { User } from '@models/user';

export type DriverWithProfile = User & {
  vehicleType: string;
  vehicleNumber: string;
  isOnline: boolean;
  totalDeliveries: number;
  rating: number;
  status: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'SUSPENDED';
  todayEarnings: number;
  codCollectedToday: number;
  activeOrderId?: string;
};

export const mockDrivers: DriverWithProfile[] = [
  {
    id: '6d9e180c-bab6-4eb1-9535-03375ae0271d',
    fullName: 'Sunil Chaudhary',
    email: 'driver@64delivery.com',
    phone: '9812345680',
    role: 'DRIVER',
    status: 'ONLINE',
    isSuspended: false,
    createdAt: '2024-01-10T08:00:00Z',
    vehicleType: 'Motorcycle (Bajaj Pulsar 150)',
    vehicleNumber: 'Ko 29 Pa 4512',
    isOnline: true,
    totalDeliveries: 142,
    rating: 4.9,
    todayEarnings: 1250,
    codCollectedToday: 3450,
    activeOrderId: 'o-101',
  },
  {
    id: 'd-02',
    fullName: 'Bikash Rai',
    email: 'bikash.rai@64delivery.com',
    phone: '9812345681',
    role: 'DRIVER',
    status: 'ONLINE',
    isSuspended: false,
    createdAt: '2024-02-15T09:30:00Z',
    vehicleType: 'Scooter (Honda Dio)',
    vehicleNumber: 'Pradesh 1-02-044 Pa 8921',
    isOnline: true,
    totalDeliveries: 98,
    rating: 4.8,
    todayEarnings: 820,
    codCollectedToday: 2100,
    activeOrderId: 'o-106',
  },
  {
    id: 'd-03',
    fullName: 'Karan Shrestha',
    email: 'karan.s@64delivery.com',
    phone: '9812345682',
    role: 'DRIVER',
    status: 'ONLINE',
    isSuspended: false,
    createdAt: '2023-11-20T10:00:00Z',
    vehicleType: 'Motorcycle (Hero Splendor)',
    vehicleNumber: 'Ko 32 Pa 1104',
    isOnline: true,
    totalDeliveries: 215,
    rating: 4.9,
    todayEarnings: 1450,
    codCollectedToday: 4200,
  },
  {
    id: 'd-04',
    fullName: 'Dipen Tamang',
    email: 'dipen.t@64delivery.com',
    phone: '9812345683',
    role: 'DRIVER',
    status: 'BUSY',
    isSuspended: false,
    createdAt: '2024-03-01T11:00:00Z',
    vehicleType: 'Motorcycle (Yamaha FZ)',
    vehicleNumber: 'Ko 18 Pa 6632',
    isOnline: true,
    totalDeliveries: 84,
    rating: 4.7,
    todayEarnings: 650,
    codCollectedToday: 1800,
  },
  {
    id: 'd-05',
    fullName: 'Roshan Dahal',
    email: 'roshan.d@64delivery.com',
    phone: '9812345684',
    role: 'DRIVER',
    status: 'OFFLINE',
    isSuspended: false,
    createdAt: '2024-01-25T12:00:00Z',
    vehicleType: 'Electric Scooter (Yadea)',
    vehicleNumber: 'Me 1 Pa 3390',
    isOnline: false,
    totalDeliveries: 160,
    rating: 4.9,
    todayEarnings: 0,
    codCollectedToday: 0,
  },
];
