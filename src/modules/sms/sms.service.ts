import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);

  async send(phone: string, message: string): Promise<void> {
    try {
      await this.sendViaMSG91(phone, message);
    } catch (primaryError) {
      this.logger.warn(
        `MSG91 failed for ${phone}: ${(primaryError as Error).message}. Trying Twilio...`,
      );
      try {
        await this.sendViaTwilio(phone, message);
      } catch (fallbackError) {
        this.logger.error(`All SMS providers failed for ${phone}`, {
          primary: (primaryError as Error).message,
          fallback: (fallbackError as Error).message,
        });
        // Intentionally rethrow so callers can translate to user-facing errors,
        // but external SMS failure must never crash the process.
        throw new Error('SMS_DELIVERY_FAILED');
      }
    }
  }

  // TODO: Implement MSG91 HTTP integration
  private async sendViaMSG91(phone: string, message: string): Promise<void> {
    this.logger.debug(`Sending SMS via MSG91 to ${phone}: ${message}`);
    // Placeholder implementation; wire actual HTTP client + API key here.
  }

  // TODO: Implement Twilio HTTP integration
  private async sendViaTwilio(phone: string, message: string): Promise<void> {
    this.logger.debug(`Sending SMS via Twilio to ${phone}: ${message}`);
    // Placeholder implementation; wire actual Twilio client here.
  }
}

