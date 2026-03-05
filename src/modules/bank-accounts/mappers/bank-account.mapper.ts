import { BankAccount } from '../entities/bank-account.entity';
import { BankAccountResponseDto } from '../dto/bank-account-response.dto';

const maskAccountNumber = (accountNumber: string) => {
  if (accountNumber.length <= 4) return accountNumber;
  return `${'*'.repeat(accountNumber.length - 4)}${accountNumber.slice(-4)}`;
};

export const toBankAccountResponse = (
  account: BankAccount,
): BankAccountResponseDto => ({
  id: account.id,
  employeeId: account.employeeId,
  accountHolderName: account.accountHolderName,
  accountNumberMasked: maskAccountNumber(account.accountNumber),
  ifscCode: account.ifscCode,
  isPrimary: account.isPrimary,
});
