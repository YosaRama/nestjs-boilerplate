import { Test, TestingModule } from '@nestjs/testing';

import { UsersService } from './users.service';
import type { UserRepository } from '@/users/domain/repositories/user.repository';
import { PasswordService } from '@/common/services/password/password.service';
import { UserNotFoundException } from '@/users/errors/user-not-found.exception';
import { CreateUserInput } from '@/users/domain/inputs/create-user.input';
import { UpdateUserInput } from '@/users/domain/inputs/update-user.input';

describe('UsersService', () => {
  let service: UsersService;
  let userRepo = {
    findAll: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    updatePassword: jest.fn(),
    delete: jest.fn(),
  } satisfies jest.Mocked<UserRepository>;

  let passwordService = {
    hash: jest.fn(),
  };

  const mockUser = {
    id: 'user-1',
    name: 'John',
    email: 'john@test.com',
    password: 'hashed-password',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: 'UserRepository',
          useValue: {
            findAll: jest.fn(),
            findById: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            updatePassword: jest.fn(),
            delete: jest.fn(),
          },
        },
        {
          provide: PasswordService,
          useValue: {
            hash: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    userRepo = module.get('UserRepository');
    passwordService = module.get(PasswordService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return all users', async () => {
      userRepo.findAll.mockResolvedValue([mockUser]);

      const result = await service.findAll();

      expect(result).toEqual([mockUser]);
      expect(userRepo.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a user if found', async () => {
      userRepo.findById.mockResolvedValue(mockUser);

      const result = await service.findOne('user-1');

      expect(result).toEqual(mockUser);
      expect(userRepo.findById).toHaveBeenCalledWith('user-1');
    });

    it('should throw UserNotFoundException if user not found', async () => {
      userRepo.findById.mockResolvedValue(null);

      await expect(service.findOne('not-exist')).rejects.toThrow(
        UserNotFoundException,
      );
    });
  });

  describe('create', () => {
    it('should hash password and create user', async () => {
      const input: CreateUserInput = {
        name: 'John',
        email: 'john@test.com',
        password: 'plain-password',
      };

      passwordService.hash.mockResolvedValue('hashed-password');
      userRepo.create.mockResolvedValue(mockUser);

      const result = await service.create(input);

      expect(passwordService.hash).toHaveBeenCalledWith('plain-password');
      expect(userRepo.create).toHaveBeenCalledWith({
        ...input,
        password: 'hashed-password',
      });
      expect(result).toEqual(mockUser);
    });
  });

  describe('update', () => {
    it('should update user if exists', async () => {
      const input: UpdateUserInput = {
        name: 'Updated Name',
      };

      userRepo.findById.mockResolvedValue(mockUser);
      userRepo.update.mockResolvedValue({ ...mockUser, ...input });

      const result = await service.update('user-1', input);

      expect(userRepo.findById).toHaveBeenCalledWith('user-1');
      expect(userRepo.update).toHaveBeenCalledWith('user-1', input);
      expect(result.name).toBe('Updated Name');
    });
  });

  describe('updatePassword', () => {
    it('should hash password and update it', async () => {
      passwordService.hash.mockResolvedValue('new-hashed-password');
      userRepo.updatePassword.mockResolvedValue({
        ...mockUser,
        password: 'new-hashed-password',
      });

      const result = await service.updatePassword('user-1', 'new-password');

      expect(passwordService.hash).toHaveBeenCalledWith('new-password');
      expect(userRepo.updatePassword).toHaveBeenCalledWith('user-1', {
        password: 'new-hashed-password',
      });
      expect(result.password).toBe('new-hashed-password');
    });
  });

  describe('delete', () => {
    it('should delete user', async () => {
      userRepo.delete.mockResolvedValue(undefined);

      await service.delete('user-1');

      expect(userRepo.delete).toHaveBeenCalledWith('user-1');
    });
  });
});
