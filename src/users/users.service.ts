import { Injectable, Inject } from '@nestjs/common';

import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import type { UserRepository } from './repositories/user.repository';
import { PasswordService } from 'src/common/password/password.service';

@Injectable()
export class UsersService {
  constructor(
    @Inject('UserRepository')
    private readonly userRepo: UserRepository,
    private readonly passwordService: PasswordService,
  ) {}

  findAll() {
    return this.userRepo.findAll();
  }

  findOne(id: string) {
    return this.userRepo.findById(id);
  }

  async create(dto: CreateUserDto) {
    const hashedPassword = await this.passwordService.hash(dto.password);
    return this.userRepo.create({ ...dto, password: hashedPassword });
  }

  update(id: string, dto: UpdateUserDto) {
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
