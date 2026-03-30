import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AutoecolesService } from './autoecoles.service';
import { AutoecolesController } from './autoecoles.controller';
import { AutoecoleEntity } from './autoecole.entity/autoecole.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AutoecoleEntity])],
  providers: [AutoecolesService],
  controllers: [AutoecolesController],
})
export class AutoecolesModule {}
