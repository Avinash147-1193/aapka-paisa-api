import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { TransactionStatus, TransactionType } from '../../../common/enums';
import { Company } from '../../companies/entities/company.entity';
import { Employee } from '../../employees/entities/employee.entity';
import { Withdrawal } from './withdrawal.entity';

@Entity('transactions')
export class Transaction extends BaseEntity {
  @Column({ name: 'withdrawal_id', nullable: true })
  withdrawalId?: string | null;

  @ManyToOne(() => Withdrawal, (withdrawal) => withdrawal.transactions, {
    eager: true,
  })
  withdrawal?: Withdrawal;

  @Column({ name: 'employee_id' })
  employeeId!: string;

  @ManyToOne(() => Employee, { eager: true })
  employee!: Employee;

  @Column({ name: 'company_id' })
  companyId!: string;

  @ManyToOne(() => Company, { eager: true })
  company!: Company;

  @Column({ type: 'enum', enum: TransactionType })
  type!: TransactionType;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
  })
  amount!: string;

  @Column({ type: 'enum', enum: TransactionStatus })
  status!: TransactionStatus;

  @Column({ name: 'provider_reference', nullable: true })
  providerReference?: string | null;
}
