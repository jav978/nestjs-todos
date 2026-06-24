import { Injectable } from '@nestjs/common';

interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  role: string;
  isActive: boolean;
}

@Injectable()
export class AuthService {
  private users: User[] = [
    {
      id: 1,
      email: 'juan@email.com',
      password: 'password',
      name: 'Juan',
      role: 'admin',
      isActive: true,
    },
    {
      id: 2,
      email: 'maria@email.com',
      password: 'password',
      name: 'Maria',
      role: 'user',
      isActive: true,
    },
    {
      id: 3,
      email: 'pedro@email.com',
      password: 'password',
      name: 'Pedro',
      role: 'user',
      isActive: true,
    },
    {
      id: 4,
      email: 'juan2@email.com',
      password: 'password',
      name: 'Juan2',
      role: 'user',
      isActive: false,
    },
    {
      id: 5,
      email: 'maria2@email.com',
      password: 'password',
      name: 'Maria2',
      role: 'user',
      isActive: false,
    },
  ];

}
