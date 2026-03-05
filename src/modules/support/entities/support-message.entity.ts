import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { SupportMessageSender } from '../../../common/enums';
import { SupportTicket } from './support-ticket.entity.js';

@Entity('support_messages')
export class SupportMessage extends BaseEntity {
  @Column({ name: 'ticket_id' })
  ticketId!: string;

  @ManyToOne(() => SupportTicket, (ticket) => ticket.messages)
  ticket!: SupportTicket;

  @Column({ type: 'enum', enum: SupportMessageSender })
  sender!: SupportMessageSender;

  @Column({ type: 'text' })
  message!: string;
}
