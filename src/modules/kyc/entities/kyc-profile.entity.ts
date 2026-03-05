import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { KycStatus } from '../../../common/enums';
import { Employee } from '../../employees/entities/employee.entity';

@Entity('kyc_profiles')
export class KycProfile extends BaseEntity {
  @Column({ name: 'employee_id' })
  employeeId!: string;

  @OneToOne(() => Employee, (employee) => employee.kycProfile, { eager: true })
  @JoinColumn({ name: 'employee_id' })
  employee!: Employee;

  @Column({ type: 'enum', enum: KycStatus, default: KycStatus.NotStarted })
  status!: KycStatus;

  @Column({ name: 'ckyc_number', length: 32, nullable: true })
  ckycNumber?: string | null;

  @Column({ name: 'full_name', length: 120 })
  fullName!: string;

  @Column({ name: 'dob', type: 'date' })
  dob!: string;

  @Column({ name: 'pan_number', length: 20 })
  panNumber!: string;

  @Column({ name: 'selfie_url', nullable: true })
  selfieUrl?: string | null;

  @Column({ name: 'address_line1', length: 160 })
  addressLine1!: string;

  @Column({ name: 'city', length: 80 })
  city!: string;

  @Column({ name: 'state', length: 80 })
  state!: string;

  @Column({ name: 'pincode', length: 12 })
  pincode!: string;

  @Column({ name: 'submitted_at', type: 'datetime', nullable: true })
  submittedAt?: Date | null;

  @Column({ name: 'verified_at', type: 'datetime', nullable: true })
  verifiedAt?: Date | null;
}
