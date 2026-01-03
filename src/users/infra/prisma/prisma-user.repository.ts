import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { UserRepository } from '@/users/domain/repositories/user.repository';

import { CreateUserInput } from '@/users/domain/inputs/create-user.input';
import { UpdateUserInput } from '@/users/domain/inputs/update-user.input';
import { UpdateUserPasswordInput } from '@/users/domain/inputs/update-user-password.input';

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

  async create(dto: CreateUserInput) {
    return await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        password: dto.password,
      },
    });
  }

  async update(id: string, data: UpdateUserInput) {
    return await this.prisma.user.update({ where: { id }, data });
  }

  async updatePassword(id: string, data: UpdateUserPasswordInput) {
    return await this.prisma.user.update({
      where: { id },
      data: { password: data.password },
    });
  }

  async delete(id: string) {
    await this.prisma.user.delete({ where: { id } });
  }
}
