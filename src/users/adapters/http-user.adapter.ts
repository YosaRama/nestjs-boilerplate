import { Injectable } from '@nestjs/common';
import { UserRepository } from '@/users/repositories/user.repository';
import { User } from '@/prisma/generated/prisma/client';
import { UpdateUserPasswordData } from '../repositories/update-user-password.repository';
import { CreateUserData } from '../repositories/create-user.repository';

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

  async create(data: CreateUserData): Promise<User> {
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

  async update(id: string, data: any): Promise<User> {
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
    data: UpdateUserPasswordData,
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
