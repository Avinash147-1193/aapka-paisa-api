import type { Request } from 'express';
import type { Employee } from '../../modules/employees/entities/employee.entity';

export interface RequestWithEmployee extends Request {
  employee?: Employee;
}
