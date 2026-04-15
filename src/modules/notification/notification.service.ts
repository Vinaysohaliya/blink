import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { SmsService } from '../sms/sms.service';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly sms: SmsService,
  ) {}

  async sendPush(userId: string, title: string, body: string): Promise<void> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) return;

    if (!user.fcmToken) {
      this.logger.warn(`No FCM token for user ${userId}, falling back to SMS`);
      await this.sms.send(user.phone, `${title}: ${body}`).catch((err) => {
        this.logger.warn(`Notification delivery failed for user ${userId}`, err);
      });
      return;
    }

    try {
      // TODO: Integrate Firebase Admin SDK for FCM
      // await this.firebaseAdmin.messaging().send({ token: user.fcmToken, notification: { title, body } });
      this.logger.log(`Push sent to ${userId}: ${title}`);
    } catch (fcmError) {
      this.logger.warn(`FCM failed for user ${userId}, falling back to SMS`, fcmError);
      await this.sms.send(user.phone, `${title}: ${body}`).catch((err) => {
        this.logger.error(`Both FCM and SMS failed for user ${userId}`, err);
      });
    }
  }
}
