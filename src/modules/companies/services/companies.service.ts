import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCompanyDto } from '../dto/create-company.dto';
import { UpdateCompanyDto } from '../dto/update-company.dto';
import { CompanyRepository } from '../repositories/company.repository';

@Injectable()
export class CompaniesService {
  constructor(private readonly companyRepository: CompanyRepository) {}

  async create(dto: CreateCompanyDto) {
    return this.companyRepository.createAndSave({
      name: dto.name,
      emailDomain: dto.emailDomain ?? null,
      totalLimitAmount: dto.totalLimitAmount?.toFixed(2) ?? '0.00',
      totalDisbursedAmount: '0.00',
      isActive: dto.isActive ?? true,
    });
  }

  async getById(id: string) {
    const company = await this.companyRepository.findById(id);
    if (!company) {
      throw new NotFoundException('Company not found.');
    }
    return company;
  }

  search(query: string) {
    return this.companyRepository.searchByName(query);
  }

  async update(id: string, dto: UpdateCompanyDto) {
    const company = await this.getById(id);

    if (dto.name) company.name = dto.name;
    if (dto.emailDomain !== undefined)
      company.emailDomain = dto.emailDomain ?? null;
    if (dto.totalLimitAmount !== undefined) {
      company.totalLimitAmount = dto.totalLimitAmount.toFixed(2);
    }
    if (dto.isActive !== undefined) {
      company.isActive = dto.isActive;
    }

    return this.companyRepository.updateCompany(company);
  }
}
