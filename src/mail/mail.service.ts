import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {

    constructor(
        private readonly mailerService:MailerService,
        private readonly configService:ConfigService
    ){}


    async sendVerificationCode(
    email: string,
    verificationCode: string
    ) {
    await this.mailerService.sendMail({
        to: email,
        from: '<no-reply@my-nestjs-app.com>',
        subject: 'Verify Your Email Address',
        html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px;">
            <h2>Welcome to My NestJS App!</h2>

            <p>Thank you for registering. Use the verification code below to verify your email address.</p>

            <div style="background-color: #f4f4f4; padding: 20px; text-align: center; border-radius: 8px;">
            <h1 style="letter-spacing: 8px; color: #007bff;">
                ${verificationCode}
            </h1>
            </div>

            <p>This code is valid for 10 minutes.</p>

            <p>If you didn't create an account, you can ignore this email.</p>
        </div>
        `,
    });

    return {
        message: 'Verification code sent successfully. Please verify your email.',
    };
    }
}
