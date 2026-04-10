const forgotPasswordTemplate = ({ name, otp }) => {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
      <div style="background: linear-gradient(135deg, #e53935 0%, #d32f2f 100%); padding: 40px 30px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700;">⚡ FlashKart</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0; font-size: 14px;">Password Reset Request</p>
      </div>
      <div style="padding: 40px 30px;">
        <h2 style="color: #1a1a1a; margin: 0 0 16px; font-size: 22px;">Hi ${name},</h2>
        <p style="color: #555; font-size: 16px; line-height: 1.6; margin: 0 0 24px;">We received a request to reset your password. Use the OTP below to proceed:</p>
        <div style="text-align: center; margin: 32px 0;">
          <div style="background: #f8f9fa; border: 2px dashed #e53935; border-radius: 12px; padding: 20px; display: inline-block;">
            <span style="font-size: 36px; font-weight: 700; letter-spacing: 8px; color: #e53935;">${otp}</span>
          </div>
        </div>
        <p style="color: #555; font-size: 14px; line-height: 1.5; margin: 0 0 8px;">⏰ This OTP is valid for <strong>1 hour</strong>.</p>
        <p style="color: #999; font-size: 13px; line-height: 1.5; margin: 24px 0 0; border-top: 1px solid #eee; padding-top: 20px;">If you did not request a password reset, please ignore this email or contact support.</p>
      </div>
    </div>
  `;
};

export default forgotPasswordTemplate;
