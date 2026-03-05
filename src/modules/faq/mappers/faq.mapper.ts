import { Faq } from '../entities/faq.entity';
import { FaqResponseDto } from '../dto/faq-response.dto';

export const toFaqResponse = (faq: Faq): FaqResponseDto => ({
  id: faq.id,
  question: faq.question,
  answer: faq.answer,
  displayOrder: faq.displayOrder,
});
