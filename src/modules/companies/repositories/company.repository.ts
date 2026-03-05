import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Company } from '../entities/company.entity';

@Injectable()
export class CompanyRepository {
  constructor(
    @InjectRepository(Company)
    private readonly repository: Repository<Company>,
  ) {}

  createAndSave(payload: Partial<Company>) {
    const company = this.repository.create(payload);
    return this.repository.save(company);
  }

  findById(id: string) {
    return this.repository.findOne({ where: { id } });
  }

  searchByName(query: string, limit = 5) {
    return this.repository.find({
      where: { name: Like(`%${query}%`) },
      order: { name: 'ASC' },
      take: limit,
    });
  }

  updateCompany(company: Company) {
    return this.repository.save(company);
  }
}
