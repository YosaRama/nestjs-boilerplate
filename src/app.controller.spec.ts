import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let controller: AppController;
  const service = {
    getHealth: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [{ provide: AppService, useValue: service }],
    }).compile();

    controller = module.get<AppController>(AppController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('health', () => {
    it('should return health', () => {
      const mockHealth = { status: 'OK', timestamp: new Date().toISOString() };
      service.getHealth.mockReturnValue(mockHealth);

      const result = controller.health();
      expect(result).toBe(mockHealth);
      expect(service.getHealth).toHaveBeenCalled();
    });
  });
});
