import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module.js';
import { CompaniesModule } from '../companies/companies.module.js';
import { Employee } from './entities/employee.entity.js';
import { EmployeesController } from './controllers/employees.controller.js';
import { EmployeeRepository } from './repositories/employee.repository.js';
import { EmployeesService } from './services/employees.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Employee]),
    CompaniesModule,
    forwardRef(() => AuthModule),
  ],
  controllers: [EmployeesController],
  providers: [EmployeesService, EmployeeRepository],
  exports: [EmployeesService, EmployeeRepository],
})
export class EmployeesModule {}
