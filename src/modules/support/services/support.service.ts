import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  SupportMessageSender,
  SupportTicketStatus,
} from '../../../common/enums';
import { Employee } from '../../employees/entities/employee.entity';
import { AddMessageDto } from '../dto/add-message.dto';
import { CreateTicketDto } from '../dto/create-ticket.dto';
import { SupportMessage } from '../entities/support-message.entity';
import { SupportTicket } from '../entities/support-ticket.entity';

@Injectable()
export class SupportService {
  constructor(
    @InjectRepository(SupportTicket)
    private readonly ticketRepository: Repository<SupportTicket>,
    @InjectRepository(SupportMessage)
    private readonly messageRepository: Repository<SupportMessage>,
  ) {}

  async createTicket(employee: Employee, dto: CreateTicketDto) {
    const ticket = this.ticketRepository.create({
      employeeId: employee.id,
      subject: dto.subject,
      status: SupportTicketStatus.Open,
    });
    const savedTicket = await this.ticketRepository.save(ticket);

    const message = this.messageRepository.create({
      ticketId: savedTicket.id,
      sender: SupportMessageSender.User,
      message: dto.message,
    });
    await this.messageRepository.save(message);

    return savedTicket;
  }

  async addMessage(employee: Employee, ticketId: string, dto: AddMessageDto) {
    const ticket = await this.ticketRepository.findOne({
      where: { id: ticketId, employeeId: employee.id },
    });
    if (!ticket) {
      throw new NotFoundException('Support ticket not found.');
    }

    const message = this.messageRepository.create({
      ticketId: ticket.id,
      sender: dto.sender ?? SupportMessageSender.User,
      message: dto.message,
    });
    await this.messageRepository.save(message);

    return ticket;
  }

  listTickets(employeeId: string) {
    return this.ticketRepository.find({
      where: { employeeId },
      order: { createdAt: 'DESC' },
    });
  }

  async getTicket(employeeId: string, ticketId: string) {
    const ticket = await this.ticketRepository.findOne({
      where: { id: ticketId, employeeId },
      relations: ['messages'],
    });
    if (!ticket) {
      throw new NotFoundException('Support ticket not found.');
    }
    return ticket;
  }
}
