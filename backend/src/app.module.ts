import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { PrismaModule } from './modules/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { ParentModule } from './modules/parent/parent.module';
import { ChildModule } from './modules/child/child.module';
import { TeacherModule } from './modules/teacher/teacher.module';
import { CaregiverModule } from './modules/caregiver/caregiver.module';
import { PsychologistModule } from './modules/psychologist/psychologist.module';
import { AdvertiserModule } from './modules/advertiser/advertiser.module';
import { SosModule } from './modules/sos/sos.module';
import { SafeZoneModule } from './modules/safezone/safezone.module';
import { RewardsModule } from './modules/rewards/rewards.module';
import { VocabularyModule } from './modules/vocabulary/vocabulary.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { ChatModule } from './modules/chat/chat.module';
import { LoggerMiddleware } from './common/middleware/logger.middleware';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UserModule,
    ParentModule,
    ChildModule,
    TeacherModule,
    CaregiverModule,
    PsychologistModule,
    AdvertiserModule,
    SosModule,
    SafeZoneModule,
    RewardsModule,
    VocabularyModule,
    NotificationsModule,
    ChatModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
