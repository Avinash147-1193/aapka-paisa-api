import { OtpManager } from './otp.manager';

describe('OtpManager', () => {
  it('generates and verifies codes', () => {
    const manager = new OtpManager();
    const { code, codeHash } = manager.generateCode();

    expect(manager.verifyCode(code, codeHash)).toBe(true);
    expect(manager.verifyCode('000000', codeHash)).toBe(false);
  });
});
