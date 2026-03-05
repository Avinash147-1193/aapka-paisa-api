import { Injectable, Logger } from '@nestjs/common';
import { createHash, randomInt, randomUUID } from 'crypto';
import { OtpChannel } from '../../../common/enums';

@Injectable()
export class OtpManager {
  private readonly logger = new Logger(OtpManager.name);

  generateCode() {
    const code = randomInt(100000, 999999).toString();
    const salt = randomUUID();
    const hash = createHash('sha256').update(`${salt}:${code}`).digest('hex');

    return { code, codeHash: `${salt}:${hash}` };
  }

  verifyCode(code: string, codeHash: string) {
    const [salt, expectedHash] = codeHash.split(':');
    const hash = createHash('sha256').update(`${salt}:${code}`).digest('hex');
    return hash === expectedHash;
  }

  async sendOtp(target: string, channel: OtpChannel, code: string) {
    this.logger.log(
      `OTP dispatched via ${channel} to ${target} (code: ${code})`,
    );
  }
}
