import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';
import * as bcrypt from 'bcryptjs';

@Controller('auth')
export class AuthController {
	constructor(
		private readonly usersService: UsersService,
		private readonly authService: AuthService,
	) {}

	@Post('register')
	async register(@Body() body: { email?: string; phone?: string; password: string }) {
		if (!body.email && !body.phone) {
			throw new BadRequestException('Email ou téléphone requis');
		}
		if (!body.password) {
			throw new BadRequestException('Mot de passe requis');
		}
		// Vérifie unicité
		if (body.email && await this.usersService.findByEmail(body.email)) {
			throw new BadRequestException('Email déjà utilisé');
		}
		if (body.phone && await this.usersService.findByPhone(body.phone)) {
			throw new BadRequestException('Téléphone déjà utilisé');
		}
		const user = await this.usersService.createUser(body);
		return { id: user.id, email: user.email, phone: user.phone };
	}

	@Post('login')
	async login(@Body() body: { email?: string; phone?: string; password: string }) {
		let user;
		if (body.email) {
			user = await this.usersService.findByEmail(body.email);
		} else if (body.phone) {
			user = await this.usersService.findByPhone(body.phone);
		} else {
			throw new BadRequestException('Email ou téléphone requis');
		}
		if (!user) {
			throw new BadRequestException('Utilisateur non trouvé');
		}
		const isMatch = await bcrypt.compare(body.password, user.password);
		if (!isMatch) {
			throw new BadRequestException('Mot de passe incorrect');
		}
		const token = this.authService.generateJwt({
			sub: user.id,
			email: user.email,
			phone: user.phone,
		});
		return { token, user: { id: user.id, email: user.email, phone: user.phone } };
	}
}
