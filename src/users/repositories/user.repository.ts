import { User } from 'src/prisma/generated/prisma/client';

import { CreateUserData } from './create-user.repository';
import { UpdateUserData } from './update-user.repository';
import { UpdateUserPasswordData } from './update-user-password.repository';

export interface UserRepository {
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: CreateUserData): Promise<User>;
  update(id: string, data: UpdateUserData): Promise<User>;
  updatePassword(id: string, data: UpdateUserPasswordData): Promise<User>;
  delete(id: string): Promise<void>;
}
