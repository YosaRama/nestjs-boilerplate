import { User } from 'src/prisma/generated/prisma/client';

import { CreateUserInput } from '@/users/domain/inputs/create-user.input';
import { UpdateUserInput } from '@/users/domain/inputs/update-user.input';
import { UpdateUserPasswordInput } from '@/users/domain/inputs/update-user-password.input';

export interface UserRepository {
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  create(data: CreateUserInput): Promise<User>;
  update(id: string, data: UpdateUserInput): Promise<User>;
  updatePassword(id: string, data: UpdateUserPasswordInput): Promise<User>;
  delete(id: string): Promise<void>;
}
