import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { EarningSource } from '../../../common/enums';
import { Company } from '../../companies/entities/company.entity';
import { Employee } from '../../employees/entities/employee.entity';

@Entity('earning_entries')
export class EarningEntry extends BaseEntity {
  @Column({ name: 'employee_id' })
  employeeId!: string;

  @ManyToOne(() => Employee, (employee) => employee.earningEntries, {
    eager: true,
  })
  employee!: Employee;

  @Column({ name: 'company_id' })
  companyId!: string;

  @ManyToOne(() => Company, { eager: true })
  company!: Company;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
  })
  amount!: string;

  @Column({ name: 'entry_date', type: 'date' })
  entryDate!: string;

  @Column({ type: 'enum', enum: EarningSource })
  source!: EarningSource;
}
