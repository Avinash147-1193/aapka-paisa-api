import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentEmployee } from '../../../common/decorators';
import { Employee } from '../../employees/entities/employee.entity';
import { SessionAuthGuard } from '../../auth/guards/session-auth.guard';
import { AddMessageDto } from '../dto/add-message.dto';
import { CreateTicketDto } from '../dto/create-ticket.dto';
import { toTicketResponse } from '../mappers/support.mapper';
import { SupportService } from '../services/support.service';

@ApiTags('support')
@Controller('support')
@UseGuards(SessionAuthGuard)
export class SupportController {
  constructor(private readonly supportService: SupportService) {}

  @Post('tickets')
  async createTicket(
    @CurrentEmployee() employee: Employee,
    @Body() dto: CreateTicketDto,
  ) {
    const ticket = await this.supportService.createTicket(employee, dto);
    return toTicketResponse(ticket);
  }

  @Post('tickets/:id/messages')
  async addMessage(
    @CurrentEmployee() employee: Employee,
    @Param('id') id: string,
    @Body() dto: AddMessageDto,
  ) {
    const ticket = await this.supportService.addMessage(employee, id, dto);
    return toTicketResponse(ticket);
  }

  @Get('tickets')
  async listTickets(@CurrentEmployee() employee: Employee) {
    const tickets = await this.supportService.listTickets(employee.id);
    return tickets.map(toTicketResponse);
  }

  @Get('tickets/:id')
  async getTicket(
    @CurrentEmployee() employee: Employee,
    @Param('id') id: string,
  ) {
    const ticket = await this.supportService.getTicket(employee.id, id);
    return {
      ...toTicketResponse(ticket),
      messages: ticket.messages.map((message) => ({
        id: message.id,
        sender: message.sender,
        message: message.message,
        createdAt: message.createdAt,
      })),
    };
  }
}
