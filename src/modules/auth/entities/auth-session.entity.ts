import { Column, Entity, Index, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Employee } from '../../employees/entities/employee.entity';

@Entity('auth_sessions')
export class AuthSession extends BaseEntity {
  @Column({ name: 'employee_id' })
  @Index()
  employeeId!: string;

  @ManyToOne(() => Employee, (employee) => employee.sessions, {
    eager: true,
  })
  employee!: Employee;

  @Column({ length: 128 })
  @Index({ unique: true })
  token!: string;

  @Column({ name: 'expires_at', type: 'datetime' })
  expiresAt!: Date;

  @Column({ name: 'revoked_at', type: 'datetime', nullable: true })
  revokedAt?: Date | null;

  @Column({ name: 'last_used_at', type: 'datetime', nullable: true })
  lastUsedAt?: Date | null;
}
