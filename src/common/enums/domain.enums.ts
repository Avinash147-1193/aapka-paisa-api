export enum EmployeeStatus {
  Pending = 'PENDING',
  Active = 'ACTIVE',
  Suspended = 'SUSPENDED',
}

export enum KycStatus {
  NotStarted = 'NOT_STARTED',
  InReview = 'IN_REVIEW',
  Verified = 'VERIFIED',
  Rejected = 'REJECTED',
}

export enum OtpStatus {
  Pending = 'PENDING',
  Verified = 'VERIFIED',
  Expired = 'EXPIRED',
}

export enum OtpChannel {
  Sms = 'SMS',
  Whatsapp = 'WHATSAPP',
  Email = 'EMAIL',
}

export enum OtpPurpose {
  Login = 'LOGIN',
  EmailVerification = 'EMAIL_VERIFICATION',
}

export enum WithdrawalStatus {
  Pending = 'PENDING',
  Processing = 'PROCESSING',
  Completed = 'COMPLETED',
  Failed = 'FAILED',
}

export enum TransactionType {
  Debit = 'DEBIT',
  Credit = 'CREDIT',
}

export enum TransactionStatus {
  Initiated = 'INITIATED',
  Success = 'SUCCESS',
  Failed = 'FAILED',
}

export enum EarningSource {
  DailyAccrual = 'DAILY_ACCRUAL',
  Adjustment = 'ADJUSTMENT',
}

export enum SupportTicketStatus {
  Open = 'OPEN',
  Closed = 'CLOSED',
}

export enum SupportMessageSender {
  User = 'USER',
  Agent = 'AGENT',
}
