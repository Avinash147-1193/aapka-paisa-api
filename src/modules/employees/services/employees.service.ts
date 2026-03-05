import { Injectable, NotFoundException } from '@nestjs/common';
import { EmployeeStatus } from '../../../common/enums';
import { CompaniesService } from '../../companies/services/companies.service';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { UpdateEmployeeStatusDto } from '../dto/update-employee-status.dto';
import { EmployeeRepository } from '../repositories/employee.repository';

@Injectable()
export class EmployeesService {
  constructor(
    private readonly employeeRepository: EmployeeRepository,
    private readonly companiesService: CompaniesService,
  ) {}

  async create(dto: CreateEmployeeDto) {
    await this.companiesService.getById(dto.companyId);

    return this.employeeRepository.createAndSave({
      companyId: dto.companyId,
      employeeCode: dto.employeeCode,
      fullName: dto.fullName,
      email: dto.email ?? null,
      phone: dto.phone ?? null,
      status: EmployeeStatus.Pending,
      dailySalary: dto.dailySalary?.toFixed(2) ?? '0.00',
      monthlySalary: dto.monthlySalary?.toFixed(2) ?? null,
      joinedAt: dto.joinedAt ?? null,
    });
  }

  async getById(id: string) {
    const employee = await this.employeeRepository.findById(id);
    if (!employee) {
      throw new NotFoundException('Employee not found.');
    }
    return employee;
  }

  async verifyEmployee(companyId: string, employeeCode: string) {
    const employee = await this.employeeRepository.findByCompanyAndCode(
      companyId,
      employeeCode,
    );
    return { exists: Boolean(employee), employeeId: employee?.id ?? null };
  }

  findByPhone(phone: string) {
    return this.employeeRepository.findByPhone(phone);
  }

  findByEmail(email: string) {
    return this.employeeRepository.findByEmail(email);
  }

  async updateStatus(id: string, dto: UpdateEmployeeStatusDto) {
    const employee = await this.getById(id);
    employee.status = dto.status;
    return this.employeeRepository.save(employee);
  }
}
