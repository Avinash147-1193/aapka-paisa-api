import { Injectable } from '@nestjs/common';
import { KycStatus } from '../../../common/enums';
import { SubmitKycDto } from '../dto/submit-kyc.dto';

@Injectable()
export class KycManager {
  async submitKyc(_payload: SubmitKycDto) {
    return {
      status: KycStatus.Verified,
      reference: `KYC-${Date.now()}`,
    };
  }
}
