import { CreateTaskDto } from './dto/create-task.dto';
import * as tasksService from './tasks.service';
import type { Task } from './interface/task.interface';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';

@Controller('/tasks')
export class TasksController {
  constructor(private readonly tasksService: tasksService.TasksService) {}

  @Get()
  getTasks(@Query() query: any) {
    console.log(query);
    return this.tasksService.getAllTasks();
  }

  @Get('/:id')
  getTask(@Param('id') id: string) {
    return this.tasksService.getTask(parseInt(id));
  }

  @Post()
  createTask(@Body() task: CreateTaskDto) {
    return this.tasksService.createTask(task);
  }

  @Put('/:id')
  updateTask(@Param('id') id: string, @Body() task: Task) {
    return this.tasksService.updateTask(parseInt(id), task);
  }

  @Patch('/:id')
  updateTaskStatus(@Param('id') id: string) {
    return this.tasksService.updateTaskStatus(parseInt(id));
  }
  @Delete('/:id')
  deleteTask(@Param('id') id: string) {
    return this.tasksService.deleteTask(parseInt(id));
  }
}
