import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

@Entity('faqs')
export class Faq extends BaseEntity {
  @Column({ length: 200 })
  question!: string;

  @Column({ type: 'text' })
  answer!: string;

  @Column({ name: 'display_order', type: 'int', default: 0 })
  displayOrder!: number;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;
}
