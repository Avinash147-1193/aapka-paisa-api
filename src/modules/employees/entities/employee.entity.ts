import { Column, Entity, Index, ManyToOne, OneToMany, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { EmployeeStatus } from '../../../common/enums';
import { Company } from '../../companies/entities/company.entity';
import { AuthSession } from '../../auth/entities/auth-session.entity';
import { BankAccount } from '../../bank-accounts/entities/bank-account.entity';
import { EarningEntry } from '../../wallet/entities/earning-entry.entity';
import { KycProfile } from '../../kyc/entities/kyc-profile.entity';
import { SupportTicket } from '../../support/entities/support-ticket.entity';
import { Withdrawal } from '../../withdrawals/entities/withdrawal.entity';
@Entity('employees')
@Index(['companyId', 'employeeCode'], { unique: true })
export class Employee extends BaseEntity {
  @Column({ name: 'company_id' })
  companyId!: string;

  @ManyToOne(() => Company, (company) => company.employees, { eager: true })
  company!: Company;

  @Column({ name: 'employee_code', length: 64 })
  employeeCode!: string;

  @Column({ name: 'full_name', length: 120 })
  fullName!: string;

  @Column({ length: 160, nullable: true })
  email?: string | null;

  @Column({ length: 20, nullable: true })
  phone?: string | null;

  @Column({ type: 'enum', enum: EmployeeStatus, default: EmployeeStatus.Pending })
  status!: EmployeeStatus;

  @Column({
    name: 'daily_salary',
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
  })
  dailySalary!: string;

  @Column({
    name: 'monthly_salary',
    type: 'decimal',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  monthlySalary?: string | null;

  @Column({ name: 'joined_at', type: 'date', nullable: true })
  joinedAt?: string | null;

  @OneToOne(() => KycProfile, (kyc) => kyc.employee)
  kycProfile?: KycProfile;

  @OneToMany(() => BankAccount, (bank) => bank.employee)
  bankAccounts!: BankAccount[];

  @OneToMany(() => EarningEntry, (entry) => entry.employee)
  earningEntries!: EarningEntry[];

  @OneToMany(() => Withdrawal, (withdrawal) => withdrawal.employee)
  withdrawals!: Withdrawal[];

  @OneToMany(() => AuthSession, (session) => session.employee)
  sessions!: AuthSession[];

  @OneToMany(() => SupportTicket, (ticket) => ticket.employee)
  supportTickets!: SupportTicket[];
}
