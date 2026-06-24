import { Injectable } from '@nestjs/common';

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Task 1',
      description: 'Task 1 description',
      completed: false,
    },
    {
      id: 2,
      title: 'Task 2',
      description: 'Task 2 description',
      completed: false,
    },
    {
      id: 3,
      title: 'Task 3',
      description: 'Task 3 description',
      completed: false,
    },
  ];

  getAllTasks() {
    return this.tasks;
  }

  getTask(id: number) {
    return this.tasks.find((task) => task.id === id);
  }

  createTask(task: Task) {
    this.tasks.push(task);
    return task;
  }

  updateTask(id: number, task: Task) {
    this.tasks = this.tasks.map((t) => (t.id === id ? task : t));
    return task;
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    return true;
  }
}
