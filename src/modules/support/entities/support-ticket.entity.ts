import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { SupportTicketStatus } from '../../../common/enums';
import { Employee } from '../../employees/entities/employee.entity';
import { SupportMessage } from './support-message.entity.js';

@Entity('support_tickets')
export class SupportTicket extends BaseEntity {
  @Column({ name: 'employee_id' })
  employeeId!: string;

  @ManyToOne(() => Employee, (employee) => employee.supportTickets, {
    eager: true,
  })
  employee!: Employee;

  @Column({ length: 120 })
  subject!: string;

  @Column({ type: 'enum', enum: SupportTicketStatus })
  status!: SupportTicketStatus;

  @Column({ name: 'closed_at', type: 'datetime', nullable: true })
  closedAt?: Date | null;

  @OneToMany(() => SupportMessage, (message) => message.ticket)
  messages!: SupportMessage[];
}
