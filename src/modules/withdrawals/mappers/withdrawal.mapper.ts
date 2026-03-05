import { Withdrawal } from '../entities/withdrawal.entity';
import { WithdrawalResponseDto } from '../dto/withdrawal-response.dto';

export const toWithdrawalResponse = (
  withdrawal: Withdrawal,
): WithdrawalResponseDto => ({
  id: withdrawal.id,
  employeeId: withdrawal.employeeId,
  companyId: withdrawal.companyId,
  bankAccountId: withdrawal.bankAccountId,
  requestedAmount: Number(withdrawal.requestedAmount),
  feeAmount: Number(withdrawal.feeAmount ?? 0),
  status: withdrawal.status,
  failureReason: withdrawal.failureReason ?? null,
  requestedAt: withdrawal.requestedAt,
});
