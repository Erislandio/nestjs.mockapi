import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ProjectModule } from './project/project.module';
import { EndpointModule } from './endpoint/endpoint.module';
import { MockModule } from './mock/mock.module';

@Module({
  imports: [PrismaModule, AuthModule, ProjectModule, EndpointModule, MockModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
