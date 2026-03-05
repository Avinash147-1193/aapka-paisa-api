import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentEmployee } from '../../../common/decorators';
import { Employee } from '../entities/employee.entity';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { UpdateEmployeeStatusDto } from '../dto/update-employee-status.dto';
import { VerifyEmployeeDto } from '../dto/verify-employee.dto';
import { toEmployeeResponse } from '../mappers/employee.mapper';
import { EmployeesService } from '../services/employees.service';
import { SessionAuthGuard } from '../../auth/guards/session-auth.guard';

@ApiTags('employees')
@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Post()
  async createEmployee(@Body() dto: CreateEmployeeDto) {
    const employee = await this.employeesService.create(dto);
    return toEmployeeResponse(employee);
  }

  @Post('verify')
  async verifyEmployee(@Body() dto: VerifyEmployeeDto) {
    return this.employeesService.verifyEmployee(dto.companyId, dto.employeeCode);
  }

  @UseGuards(SessionAuthGuard)
  @Get('me/profile')
  async getMyProfile(@CurrentEmployee() employee: Employee) {
    return toEmployeeResponse(employee);
  }

  @Get(':id')
  async getEmployee(@Param('id') id: string) {
    const employee = await this.employeesService.getById(id);
    return toEmployeeResponse(employee);
  }

  @Patch(':id/status')
  async updateStatus(@Param('id') id: string, @Body() dto: UpdateEmployeeStatusDto) {
    const employee = await this.employeesService.updateStatus(id, dto);
    return toEmployeeResponse(employee);
  }
}
