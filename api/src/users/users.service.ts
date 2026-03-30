import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity/user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
	constructor(
		@InjectRepository(UserEntity)
		private readonly userRepository: Repository<UserEntity>,
	) {}

	async createUser(data: Partial<UserEntity>): Promise<UserEntity> {
		const user = new UserEntity();
		user.email = data.email && data.email.trim() !== '' ? data.email : null;
		user.phone = data.phone && data.phone.trim() !== '' ? data.phone : null;
		user.password = await bcrypt.hash(data.password ?? '', 10);
		return this.userRepository.save(user);
	}

	async findByEmail(email: string): Promise<UserEntity | undefined> {
		const found = await this.userRepository.findOne({ where: { email } });
		return found ?? undefined;
	}

	async findByPhone(phone: string): Promise<UserEntity | undefined> {
		const found = await this.userRepository.findOne({ where: { phone } });
		return found ?? undefined;
	}
}
