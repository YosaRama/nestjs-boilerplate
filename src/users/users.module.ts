import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { PrismaUserAdapter } from './adapters/prisma-user.adapter';
import { PasswordService } from '@/common/password/password.service';

@Module({
  imports: [PasswordService],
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
