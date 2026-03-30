import { Test, TestingModule } from '@nestjs/testing';
import { AutoecolesController } from './autoecoles.controller';

describe('AutoecolesController', () => {
  let controller: AutoecolesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AutoecolesController],
    }).compile();

    controller = module.get<AutoecolesController>(AutoecolesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
