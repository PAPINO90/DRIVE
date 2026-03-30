// ...existing code...
import { Controller, Get, Post, Body, Param, Patch, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { AutoecolesService } from './autoecoles.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('autoecoles')
export class AutoecolesController {
	constructor(private readonly autoecolesService: AutoecolesService) {}

		@UseGuards(AuthGuard('jwt'))
		@Post('region')
		async findByRegion(@Body() body: { region: string }) {
			return this.autoecolesService.findByRegion(body.region);
		}

	@Post()
	create(@Body() body) {
		return this.autoecolesService.create(body);
	}

	@Get()
	findAll() {
		return this.autoecolesService.findAll();
	}

	@Get(':id')
	findOne(@Param('id', ParseIntPipe) id: number) {
		return this.autoecolesService.findOne(id);
	}

	@Patch(':id')
	update(@Param('id', ParseIntPipe) id: number, @Body() body) {
		return this.autoecolesService.update(id, body);
	}

	@Delete(':id')
	remove(@Param('id', ParseIntPipe) id: number) {
		return this.autoecolesService.remove(id);
	}

	@UseGuards(AuthGuard('jwt'))
	@Post('nearby')
	async findNearby(@Body() body: { lat: number; lng: number; radiusKm?: number; commune?: string; region?: string }) {
		return this.autoecolesService.findNearby(body.lat, body.lng, body.radiusKm, body.commune, body.region);
	}
}
