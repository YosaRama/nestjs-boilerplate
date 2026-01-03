import { Injectable, Inject } from '@nestjs/common';

import type { UserRepository } from '@/users/domain/repositories/user.repository';
import { PasswordService } from '@/common/services/password/password.service';
import { UserNotFoundException } from '@/users/errors/user-not-found.exception';
import { CreateUserInput } from '@/users/domain/inputs/create-user.input';
import { UpdateUserInput } from '@/users/domain/inputs/update-user.input';

@Injectable()
export class UsersService {
  constructor(
    @Inject('UserRepository')
    private readonly userRepo: UserRepository,
    private readonly passwordService: PasswordService,
  ) {}

  async findAll() {
    const result = await this.userRepo.findAll();
    return result;
  }

  async findOne(id: string) {
    const result = await this.userRepo.findById(id);

    if (!result) {
      throw new UserNotFoundException(id);
    }

    return result;
  }

  async create(dto: CreateUserInput) {
    const hashedPassword = await this.passwordService.hash(dto.password);
    return this.userRepo.create({ ...dto, password: hashedPassword });
  }

  async update(id: string, dto: UpdateUserInput) {
    await this.findOne(id);
    return this.userRepo.update(id, dto);
  }

  async updatePassword(id: string, password: string) {
    const hashedPassword = await this.passwordService.hash(password);
    return this.userRepo.updatePassword(id, { password: hashedPassword });
  }

  delete(id: string) {
    return this.userRepo.delete(id);
  }
}
