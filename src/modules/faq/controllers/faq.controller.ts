import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { toFaqResponse } from '../mappers/faq.mapper';
import { FaqService } from '../services/faq.service';

@ApiTags('faq')
@Controller('faqs')
export class FaqController {
  constructor(private readonly faqService: FaqService) {}

  @Get()
  async listFaqs() {
    const faqs = await this.faqService.listActive();
    return faqs.map(toFaqResponse);
  }
}
