import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from '../entities/employee.entity';

@Injectable()
export class EmployeeRepository {
  constructor(
    @InjectRepository(Employee)
    private readonly repository: Repository<Employee>,
  ) {}

  createAndSave(payload: Partial<Employee>) {
    const employee = this.repository.create(payload);
    return this.repository.save(employee);
  }

  findById(id: string) {
    return this.repository.findOne({ where: { id } });
  }

  findByPhone(phone: string) {
    return this.repository.findOne({ where: { phone } });
  }

  findByEmail(email: string) {
    return this.repository.findOne({ where: { email } });
  }

  findByCompanyAndCode(companyId: string, employeeCode: string) {
    return this.repository.findOne({ where: { companyId, employeeCode } });
  }

  save(employee: Employee) {
    return this.repository.save(employee);
  }
}
