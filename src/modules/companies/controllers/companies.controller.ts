import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { CreateCompanyDto } from '../dto/create-company.dto';
import { UpdateCompanyDto } from '../dto/update-company.dto';
import { CompaniesService } from '../services/companies.service';
import { toCompanyResponse } from '../mappers/company.mapper';

@ApiTags('companies')
@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Post()
  async createCompany(@Body() dto: CreateCompanyDto) {
    const company = await this.companiesService.create(dto);
    return toCompanyResponse(company);
  }

  @ApiQuery({ name: 'query', required: true })
  @Get('search')
  async searchCompanies(@Query('query') query: string) {
    const companies = await this.companiesService.search(query);
    return companies.map(toCompanyResponse);
  }

  @Get(':id')
  async getCompany(@Param('id') id: string) {
    const company = await this.companiesService.getById(id);
    return toCompanyResponse(company);
  }

  @Patch(':id')
  async updateCompany(@Param('id') id: string, @Body() dto: UpdateCompanyDto) {
    const company = await this.companiesService.update(id, dto);
    return toCompanyResponse(company);
  }
}
