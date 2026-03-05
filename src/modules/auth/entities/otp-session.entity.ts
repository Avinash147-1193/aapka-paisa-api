import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { OtpChannel, OtpPurpose, OtpStatus } from '../../../common/enums';

@Entity('otp_sessions')
export class OtpSession extends BaseEntity {
  @Column({ length: 120 })
  @Index()
  target!: string;

  @Column({ type: 'enum', enum: OtpChannel })
  channel!: OtpChannel;

  @Column({ type: 'enum', enum: OtpPurpose })
  purpose!: OtpPurpose;

  @Column({ name: 'code_hash', length: 128 })
  codeHash!: string;

  @Column({ name: 'expires_at', type: 'datetime' })
  expiresAt!: Date;

  @Column({ name: 'verified_at', type: 'datetime', nullable: true })
  verifiedAt?: Date | null;

  @Column({ type: 'enum', enum: OtpStatus, default: OtpStatus.Pending })
  status!: OtpStatus;

  @Column({ type: 'int', default: 0 })
  attempts!: number;
}
