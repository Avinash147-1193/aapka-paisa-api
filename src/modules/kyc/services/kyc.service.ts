import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { KycStatus } from '../../../common/enums';
import { Employee } from '../../employees/entities/employee.entity';
import { SubmitKycDto } from '../dto/submit-kyc.dto';
import { KycProfile } from '../entities/kyc-profile.entity';
import { KycManager } from '../managers/kyc.manager';

@Injectable()
export class KycService {
  constructor(
    @InjectRepository(KycProfile)
    private readonly repository: Repository<KycProfile>,
    private readonly kycManager: KycManager,
  ) {}

  async submit(employee: Employee, dto: SubmitKycDto) {
    let profile = await this.repository.findOne({
      where: { employeeId: employee.id },
    });

    if (!profile) {
      profile = this.repository.create({ employeeId: employee.id });
    }

    Object.assign(profile, {
      fullName: dto.fullName,
      dob: dto.dob,
      panNumber: dto.panNumber,
      addressLine1: dto.addressLine1,
      city: dto.city,
      state: dto.state,
      pincode: dto.pincode,
      selfieUrl: dto.selfieUrl,
      ckycNumber: dto.ckycNumber,
      submittedAt: new Date(),
      status: KycStatus.InReview,
    });

    const result = await this.kycManager.submitKyc(dto);
    profile.status = result.status;
    if (result.status === KycStatus.Verified) {
      profile.verifiedAt = new Date();
    }

    return this.repository.save(profile);
  }

  async getByEmployee(employeeId: string) {
    const profile = await this.repository.findOne({ where: { employeeId } });
    if (!profile) {
      throw new NotFoundException('KYC profile not found.');
    }
    return profile;
  }
}
