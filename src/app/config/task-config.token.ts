import { InjectionToken } from '@angular/core';
import { TaskConfig } from '../../types';

export const TASK_CONFIG = new InjectionToken<TaskConfig>('TASK_CONFIG', {
  factory: () => ({
    maxTasks: 50,
    minTasks: 1,
    maxSubtasks: 5,
  }),
});
