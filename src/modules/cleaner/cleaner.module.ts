import { Module } from '@nestjs/common';
import { CleanerResolver } from './cleaner.resolver';
import { CleanerService } from './cleaner.service';
import { UserModule } from '../user/user.module';

@Module({
  imports: [UserModule],
  providers: [CleanerResolver, CleanerService],
  exports: [CleanerService],
})
export class CleanerModule {}
