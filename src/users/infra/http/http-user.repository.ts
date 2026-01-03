import { Injectable } from '@nestjs/common';
import { UserRepository } from '@/users/domain/repositories/user.repository';
import { User } from '@/prisma/generated/prisma/client';
import { UpdateUserPasswordInput } from '@/users/domain/inputs/update-user-password.input';
import { CreateUserInput } from '@/users/domain/inputs/create-user.input';
import { UpdateUserInput } from '@/users/domain/inputs/update-user.input';

@Injectable()
export class HttpUserAdapter implements UserRepository {
  async findAll(): Promise<User[]> {
    const response = await fetch('https://api.example.com/users');
    const data = (await response.json()) as User[];
    return data;
  }

  async findById(id: string): Promise<User | null> {
    const response = await fetch(`https://api.example.com/users/${id}`);
    const data = (await response.json()) as User;
    return data;
  }

  async findByEmail(email: string): Promise<User | null> {
    const response = await fetch(
      `https://api.example.com/users?email=${email}`,
    );
    const data = (await response.json()) as User;
    return data;
  }

  async create(data: CreateUserInput): Promise<User> {
    const response = await fetch('https://api.example.com/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    const userData = (await response.json()) as User;
    return userData;
  }

  async update(id: string, data: UpdateUserInput): Promise<User> {
    const response = await fetch(`https://api.example.com/users/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    const userData = (await response.json()) as User;
    return userData;
  }

  async updatePassword(
    id: string,
    data: UpdateUserPasswordInput,
  ): Promise<User> {
    const response = await fetch(
      `https://api.example.com/users/${id}/password`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      },
    );
    const userData = (await response.json()) as User;
    return userData;
  }

  async delete(id: string): Promise<void> {
    await fetch(`https://api.example.com/users/${id}`, {
      method: 'DELETE',
    });
  }
}
