import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import type { User } from './interface/user.interface';

@Controller()
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('/users')
  getAllUsers(): User[] {
    return this.usersService.getAllUsers();
  }

  @Post('/users')
  createUser(@Body() user: CreateUserDto): User {
    return this.usersService.createUser(user);
  }

  @Get('/users/:id')
  getUser(@Param('id', ParseIntPipe) id: number): User | undefined {
    return this.usersService.getUser(id);
  }
}
