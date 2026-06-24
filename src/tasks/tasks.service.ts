import { CreateTaskDto } from './dto/create-task.dto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './interface/task.interface';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  getAllTasks() {
    return this.tasks;
  }

  getTask(id: number) {
    console.log(id);
    const taskFound = this.tasks.find((task) => task.id === id);

    if (!taskFound) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return taskFound;
  }

  createTask(task: CreateTaskDto) {
    const newId =
      this.tasks.length > 0 ? Math.max(...this.tasks.map((t) => t.id)) + 1 : 1;
    const newTask: Task = {
      title: task.title,
      description: task.description,
      completed: task.completed ?? false,
      id: newId,
    };
    this.tasks.push(newTask);
    return newTask;
  }

  updateTask(id: number, task: Task) {
    this.tasks = this.tasks.map((t) => (t.id === id ? task : t));
    return task;
  }

  updateTaskStatus(id: number) {
    const task = this.getTask(id);
    task.completed = !task.completed;
    return task;
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    return true;
  }
}
