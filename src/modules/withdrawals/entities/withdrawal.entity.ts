import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { WithdrawalStatus } from '../../../common/enums';
import { BankAccount } from '../../bank-accounts/entities/bank-account.entity';
import { Company } from '../../companies/entities/company.entity';
import { Employee } from '../../employees/entities/employee.entity';
import { Transaction } from './transaction.entity';

@Entity('withdrawals')
export class Withdrawal extends BaseEntity {
  @Column({ name: 'employee_id' })
  employeeId!: string;

  @ManyToOne(() => Employee, (employee) => employee.withdrawals, {
    eager: true,
  })
  employee!: Employee;

  @Column({ name: 'company_id' })
  companyId!: string;

  @ManyToOne(() => Company, { eager: true })
  company!: Company;

  @Column({ name: 'bank_account_id' })
  bankAccountId!: string;

  @ManyToOne(() => BankAccount, { eager: true })
  bankAccount!: BankAccount;

  @Column({
    name: 'requested_amount',
    type: 'decimal',
    precision: 12,
    scale: 2,
  })
  requestedAmount!: string;

  @Column({
    name: 'fee_amount',
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
  })
  feeAmount!: string;

  @Column({ type: 'enum', enum: WithdrawalStatus })
  status!: WithdrawalStatus;

  @Column({ name: 'failure_reason', nullable: true })
  failureReason?: string | null;

  @Column({ name: 'provider_reference', nullable: true })
  providerReference?: string | null;

  @Column({ name: 'requested_at', type: 'datetime' })
  requestedAt!: Date;

  @Column({ name: 'processed_at', type: 'datetime', nullable: true })
  processedAt?: Date | null;

  @Column({ name: 'completed_at', type: 'datetime', nullable: true })
  completedAt?: Date | null;

  @OneToMany(() => Transaction, (transaction) => transaction.withdrawal)
  transactions!: Transaction[];
}
