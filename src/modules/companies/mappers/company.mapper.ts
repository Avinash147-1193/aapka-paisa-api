import { Company } from '../entities/company.entity';
import { CompanyResponseDto } from '../dto/company-response.dto';

export const toCompanyResponse = (company: Company): CompanyResponseDto => {
  const totalLimit = Number(company.totalLimitAmount ?? 0);
  const totalDisbursed = Number(company.totalDisbursedAmount ?? 0);

  return {
    id: company.id,
    name: company.name,
    emailDomain: company.emailDomain ?? null,
    totalLimitAmount: totalLimit,
    totalDisbursedAmount: totalDisbursed,
    remainingAmount: Math.max(totalLimit - totalDisbursed, 0),
    isActive: company.isActive,
    createdAt: company.createdAt,
  };
};
