import { toCompanyResponse } from './company.mapper';

describe('Company mapper', () => {
  it('computes remaining amount', () => {
    const company = {
      id: 'company-1',
      name: 'Acme',
      emailDomain: 'acme.com',
      totalLimitAmount: '1000.00',
      totalDisbursedAmount: '250.50',
      isActive: true,
      createdAt: new Date('2025-01-01T00:00:00Z'),
    };

    const response = toCompanyResponse(company as never);
    expect(response.remainingAmount).toBe(749.5);
  });
});
