import { Injectable } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UsersService {
  users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'johndoe@gmail.com',
    },
    {
      id: 2,
      name: 'Jane Doe',
      email: 'janedoe@gmail.com',
    },
    {
      id: 3,
      name: 'John Smith',
      email: 'jhonsmith@aol.com',
    },
  ];

  getAllUsers(): User[] {
    return this.users;
  }

  getUser(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }
}
