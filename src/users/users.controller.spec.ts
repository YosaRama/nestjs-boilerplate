import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CreateUserDto } from '@/users/dtos/create-user.dto';
import { UpdateUserDto } from '@/users/dtos/update-user.dto';

describe('UsersController', () => {
  let controller: UsersController;
  const service = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    updatePassword: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: service }],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all users', async () => {
      const mockUsers = [
        { id: '1', name: 'John', email: 'a@b.com', password: 'hash' },
      ];
      service.findAll.mockResolvedValue(mockUsers);

      const result = await controller.findAll();
      expect(result).toBe(mockUsers);
      expect(service.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a user by id', async () => {
      const mockUser = {
        id: '1',
        name: 'John',
        email: 'a@b.com',
        password: 'hash',
      };
      service.findOne.mockResolvedValue(mockUser);

      const result = await controller.findOne('1');
      expect(result).toBe(mockUser);
      expect(service.findOne).toHaveBeenCalledWith('1');
    });
  });

  describe('create', () => {
    it('should create a user', async () => {
      const dto: CreateUserDto = {
        name: 'John',
        email: 'a@b.com',
        password: '123Abc!',
      };
      const mockUser = { ...dto, id: '1' };
      service.create.mockResolvedValue(mockUser);

      const result = await controller.create(dto);
      expect(result).toBe(mockUser);
      expect(service.create).toHaveBeenCalledWith(dto);
    });
  });

  describe('updatePassword', () => {
    it('should update user password', async () => {
      const mockUser = {
        id: '1',
        name: 'John',
        email: 'a@b.com',
        password: 'newHash',
      };
      service.updatePassword.mockResolvedValue(mockUser);

      const result = await controller.updatePassword('1', 'NewPassword123!');
      expect(result).toBe(mockUser);
      expect(service.updatePassword).toHaveBeenCalledWith(
        '1',
        'NewPassword123!',
      );
    });
  });

  describe('update', () => {
    it('should update user details', async () => {
      const dto: UpdateUserDto = { name: 'Johnny', email: 'new@a.com' };
      const mockUser = { id: '1', ...dto, password: 'hash' };
      service.update.mockResolvedValue(mockUser);

      const result = await controller.update('1', dto);
      expect(result).toBe(mockUser);
      expect(service.update).toHaveBeenCalledWith('1', dto);
    });
  });

  describe('delete', () => {
    it('should delete user', async () => {
      service.delete.mockResolvedValue(undefined);

      const result = await controller.delete('1');
      expect(result).toBeUndefined();
      expect(service.delete).toHaveBeenCalledWith('1');
    });
  });
});
