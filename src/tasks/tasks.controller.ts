import { TasksService } from './tasks.service';
import { Controller, Delete, Get, Patch, Post, Put } from '@nestjs/common';

@Controller({})
export class TasksController {
  constructor(private tasksService: TasksService) {
    this.tasksService = tasksService;
  }
  @Get('/tasks')
  getTasks() {
    return this.tasksService.getAllTasks();
  }

  @Post('/tasks')
  createTask() {
    return 'Creando Tareas';
  }

  @Put('/tasks/:id')
  updateTask() {
    return 'Actualizando Tareas';
  }

  @Patch('/tasks/:id')
  updateTaskStatus() {
    return 'Actualizando el Status de una Tarea';
  }
  @Delete('/tasks/:id')
  deleteTask() {
    return 'Eliminando una Tarea';
  }
}
