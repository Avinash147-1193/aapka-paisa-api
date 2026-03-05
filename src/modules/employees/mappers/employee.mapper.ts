import { Employee } from '../entities/employee.entity';
import { EmployeeResponseDto } from '../dto/employee-response.dto';

export const toEmployeeResponse = (employee: Employee): EmployeeResponseDto => ({
  id: employee.id,
  companyId: employee.companyId,
  employeeCode: employee.employeeCode,
  fullName: employee.fullName,
  email: employee.email ?? null,
  phone: employee.phone ?? null,
  status: employee.status,
  dailySalary: Number(employee.dailySalary ?? 0),
  monthlySalary: employee.monthlySalary ? Number(employee.monthlySalary) : null,
  joinedAt: employee.joinedAt ?? null,
});
