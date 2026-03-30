import { Test, TestingModule } from '@nestjs/testing';
import { AutoecolesService } from './autoecoles.service';

describe('AutoecolesService', () => {
  let service: AutoecolesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AutoecolesService],
    }).compile();

    service = module.get<AutoecolesService>(AutoecolesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
