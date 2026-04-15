import { Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { SmsModule } from '../sms/sms.module';

@Module({
  imports: [SmsModule],
  providers: [NotificationService],
  exports: [NotificationService],
})
export class NotificationModule {}
