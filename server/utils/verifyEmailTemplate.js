const verifyEmailTemplate = ({ name, url }) => {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
      <div style="background: linear-gradient(135deg, #e53935 0%, #d32f2f 100%); padding: 40px 30px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700;">⚡ FlashKart</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0; font-size: 14px;">Your Quick Commerce Partner</p>
      </div>
      <div style="padding: 40px 30px;">
        <h2 style="color: #1a1a1a; margin: 0 0 16px; font-size: 22px;">Welcome, ${name}! 🎉</h2>
        <p style="color: #555; font-size: 16px; line-height: 1.6; margin: 0 0 24px;">Thank you for signing up with FlashKart. Please verify your email address to activate your account and start shopping.</p>
        <div style="text-align: center; margin: 32px 0;">
          <a href="${url}" style="background: linear-gradient(135deg, #e53935 0%, #d32f2f 100%); color: #ffffff; padding: 14px 40px; text-decoration: none; border-radius: 8px; font-size: 16px; font-weight: 600; display: inline-block; box-shadow: 0 4px 12px rgba(229,57,53,0.4);">Verify Email</a>
        </div>
        <p style="color: #999; font-size: 13px; line-height: 1.5; margin: 24px 0 0; border-top: 1px solid #eee; padding-top: 20px;">If you did not create an account, you can safely ignore this email.</p>
      </div>
    </div>
  `;
};

export default verifyEmailTemplate;
