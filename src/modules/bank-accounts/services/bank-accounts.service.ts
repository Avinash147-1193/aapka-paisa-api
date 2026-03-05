import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from '../../employees/entities/employee.entity';
import { UpsertBankAccountDto } from '../dto/upsert-bank-account.dto';
import { BankAccount } from '../entities/bank-account.entity';

@Injectable()
export class BankAccountsService {
  constructor(
    @InjectRepository(BankAccount)
    private readonly repository: Repository<BankAccount>,
  ) {}

  async upsert(employee: Employee, dto: UpsertBankAccountDto) {
    if (dto.accountNumber !== dto.confirmAccountNumber) {
      throw new BadRequestException('Account numbers do not match.');
    }

    const isPrimary = dto.isPrimary ?? true;

    if (isPrimary) {
      await this.repository.update(
        { employeeId: employee.id },
        { isPrimary: false },
      );
    }

    const account = this.repository.create({
      employeeId: employee.id,
      accountHolderName: dto.accountHolderName,
      accountNumber: dto.accountNumber,
      ifscCode: dto.ifscCode,
      isPrimary,
      verifiedAt: new Date(),
    });

    return this.repository.save(account);
  }

  findPrimary(employeeId: string) {
    return this.repository.findOne({
      where: { employeeId, isPrimary: true },
    });
  }

  findAll(employeeId: string) {
    return this.repository.find({ where: { employeeId } });
  }
}
