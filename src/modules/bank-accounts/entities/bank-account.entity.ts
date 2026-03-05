import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Employee } from '../../employees/entities/employee.entity';

@Entity('bank_accounts')
export class BankAccount extends BaseEntity {
  @Column({ name: 'employee_id' })
  employeeId!: string;

  @ManyToOne(() => Employee, (employee) => employee.bankAccounts, {
    eager: true,
  })
  employee!: Employee;

  @Column({ name: 'account_holder_name', length: 120 })
  accountHolderName!: string;

  @Column({ name: 'account_number', length: 32 })
  accountNumber!: string;

  @Column({ name: 'ifsc_code', length: 16 })
  ifscCode!: string;

  @Column({ name: 'is_primary', type: 'boolean', default: true })
  isPrimary!: boolean;

  @Column({ name: 'verified_at', type: 'datetime', nullable: true })
  verifiedAt?: Date | null;
}
