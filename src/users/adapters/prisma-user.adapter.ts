import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserRepository } from '@/users/repositories/user.repository';

import { CreateUserData } from '@/users/repositories/create-user.repository';
import { UpdateUserData } from '@/users/repositories/update-user.repository';
import { UpdateUserPasswordData } from '@/users/repositories/update-user-password.repository';

@Injectable()
export class PrismaUserAdapter implements UserRepository {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.user.findMany();
  }

  async findById(id: string) {
    return await this.prisma.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string) {
    return await this.prisma.user.findUnique({ where: { email } });
  }

  async create(dto: CreateUserData) {
    return await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        password: dto.password,
      },
    });
  }

  async update(id: string, data: UpdateUserData) {
    return await this.prisma.user.update({ where: { id }, data });
  }

  async updatePassword(id: string, data: UpdateUserPasswordData) {
    return await this.prisma.user.update({
      where: { id },
      data: { password: data.password },
    });
  }

  async delete(id: string) {
    await this.prisma.user.delete({ where: { id } });
  }
}
