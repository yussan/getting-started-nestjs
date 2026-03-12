import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true, // Makes the module global, no need to import in other modules
  }), PrismaModule],
  controllers: [AppController],
  // register PrismaService as a Provider in your main module.
  providers: [AppService, PrismaService],
})
export class AppModule {}
