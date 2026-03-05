import { KycProfile } from '../entities/kyc-profile.entity';
import { KycResponseDto } from '../dto/kyc-response.dto';

export const toKycResponse = (kyc: KycProfile): KycResponseDto => ({
  id: kyc.id,
  employeeId: kyc.employeeId,
  status: kyc.status,
  fullName: kyc.fullName,
  dob: kyc.dob,
  panNumber: kyc.panNumber,
  addressLine1: kyc.addressLine1,
  city: kyc.city,
  state: kyc.state,
  pincode: kyc.pincode,
  selfieUrl: kyc.selfieUrl ?? null,
  ckycNumber: kyc.ckycNumber ?? null,
});
