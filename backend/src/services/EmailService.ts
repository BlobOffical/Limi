import nodemailer from 'nodemailer';
import { v4 as uuidv4 } from 'uuid';

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

export class EmailService {
  // Generate 7-digit authorization code
  static generateAuthCode(): string {
    return Math.floor(Math.random() * 10000000)
      .toString()
      .padStart(7, '0');
  }

  // Send uninstall authorization code to parent
  static async sendUninstallCode(
    parentEmail: string,
    parentName: string,
    childName: string,
    deviceName: string,
    authCode: string
  ): Promise<void> {
    const htmlContent = `
      <h2>Uninstall Authorization Required</h2>
      <p>Hello ${parentName},</p>
      <p>Your child has requested to uninstall Limi from <strong>${deviceName}</strong> (${childName}'s device).</p>
      
      <p>To authorize this uninstall, please provide this one-time code to your child:</p>
      <h3 style="background-color: #f0f0f0; padding: 10px; font-family: monospace; letter-spacing: 2px;">
        ${authCode}
      </h3>
      
      <p><strong>This code expires in 15 minutes and can only be used once.</strong></p>
      
      <p>If you did not authorize this request, please ignore this email and the request will be denied.</p>
      
      <p>Best regards,<br/>Limi Security Team</p>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@limi.app',
      to: parentEmail,
      subject: `Limi Uninstall Authorization - ${deviceName}`,
      html: htmlContent
    });
  }

  // Send welcome email to new parent
  static async sendWelcomeEmail(
    email: string,
    name: string,
    verificationLink: string
  ): Promise<void> {
    const htmlContent = `
      <h2>Welcome to Limi</h2>
      <p>Hello ${name},</p>
      <p>Thank you for signing up for Limi. We're excited to help you manage your children's digital wellness.</p>
      
      <p><a href="${verificationLink}">Click here to verify your email</a></p>
      
      <p>Once verified, you'll be able to:</p>
      <ul>
        <li>Add your children's devices</li>
        <li>Set up time limits and app/website blocking</li>
        <li>Monitor device usage</li>
        <li>Manage authorization codes for uninstalls</li>
      </ul>
      
      <p>Need help? Visit our <a href="https://limi.app/docs">documentation</a>.</p>
      <p>Best regards,<br/>The Limi Team</p>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@limi.app',
      to: email,
      subject: 'Welcome to Limi - Verify Your Email',
      html: htmlContent
    });
  }

  // Send password reset email
  static async sendPasswordResetEmail(
    email: string,
    name: string,
    resetLink: string
  ): Promise<void> {
    const htmlContent = `
      <h2>Password Reset Request</h2>
      <p>Hello ${name},</p>
      <p>You requested a password reset for your Limi account.</p>
      
      <p><a href="${resetLink}">Click here to reset your password</a></p>
      
      <p>This link expires in 1 hour.</p>
      <p>If you didn't request this, you can safely ignore this email.</p>
      
      <p>Best regards,<br/>The Limi Team</p>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@limi.app',
      to: email,
      subject: 'Limi Password Reset',
      html: htmlContent
    });
  }
}

export default EmailService;
