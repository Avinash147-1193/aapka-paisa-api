import { Column, Entity, Index, OneToMany } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Employee } from '../../employees/entities/employee.entity';

@Entity('companies')
export class Company extends BaseEntity {
  @Column({ length: 160 })
  @Index()
  name!: string;

  @Column({ name: 'email_domain', length: 120, nullable: true })
  emailDomain?: string | null;

  @Column({
    name: 'total_limit_amount',
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
  })
  totalLimitAmount!: string;

  @Column({
    name: 'total_disbursed_amount',
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
  })
  totalDisbursedAmount!: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;

  @OneToMany(() => Employee, (employee) => employee.company)
  employees!: Employee[];
}
