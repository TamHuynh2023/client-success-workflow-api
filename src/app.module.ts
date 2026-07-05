import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { BusinessExceptionFilter } from './common/filters/business-exception.filter';
import { HealthModule } from './health/health.module';
import { ClientRequestsModule } from './modules/client-requests/client-requests.module';

@Module({
  imports: [HealthModule, ClientRequestsModule],
  providers: [
    {
      provide: APP_FILTER,
      useClass: BusinessExceptionFilter,
    },
  ],
})
export class AppModule {}
