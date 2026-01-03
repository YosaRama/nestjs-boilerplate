import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CommonModule } from '@/common/common.module';
import { PrismaModule } from '@/prisma/prisma.module';
import { PrismaUserAdapter } from './adapters/prisma-user.adapter';

@Module({
  imports: [CommonModule, PrismaModule],
  controllers: [UsersController],
  providers: [
    UsersService,
    {
      provide: 'UserRepository',
      useClass: PrismaUserAdapter,
    },
  ],
})
export class UsersModule {}
