import { SupportTicket } from '../entities/support-ticket.entity';
import { TicketResponseDto } from '../dto/ticket-response.dto';

export const toTicketResponse = (ticket: SupportTicket): TicketResponseDto => ({
  id: ticket.id,
  employeeId: ticket.employeeId,
  subject: ticket.subject,
  status: ticket.status,
  createdAt: ticket.createdAt,
});
