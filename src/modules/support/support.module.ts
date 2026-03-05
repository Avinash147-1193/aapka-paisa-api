import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { SupportController } from './controllers/support.controller';
import { SupportMessage } from './entities/support-message.entity';
import { SupportTicket } from './entities/support-ticket.entity';
import { SupportService } from './services/support.service';

@Module({
  imports: [TypeOrmModule.forFeature([SupportTicket, SupportMessage]), AuthModule],
  controllers: [SupportController],
  providers: [SupportService],
})
export class SupportModule {}
