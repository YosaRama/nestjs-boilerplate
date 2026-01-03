import { Module } from '@nestjs/common';
import { UsersController } from '@/users/users.controller';
import { UsersService } from '@/users/users.service';
import { CommonModule } from '@/common/common.module';
import { PrismaModule } from '@/prisma/prisma.module';
import { PrismaUserAdapter } from '@/users/infra/prisma/prisma-user.repository';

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
