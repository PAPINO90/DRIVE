// ...existing code...
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AutoecoleEntity } from './autoecole.entity/autoecole.entity';

@Injectable()
export class AutoecolesService {
	constructor(
		@InjectRepository(AutoecoleEntity)
		private readonly autoecoleRepository: Repository<AutoecoleEntity>,
	) {}

	async findByRegion(region: string) {
		if (!region || region.trim() === "") return [];
		return this.autoecoleRepository.find({ where: { region } });
	}

	create(data: Partial<AutoecoleEntity>) {
		const autoecole = this.autoecoleRepository.create(data);
		return this.autoecoleRepository.save(autoecole);
	}

	findAll() {
		return this.autoecoleRepository.find();
	}

	findOne(id: number) {
		return this.autoecoleRepository.findOne({ where: { id } });
	}

	async update(id: number, data: Partial<AutoecoleEntity>) {
		await this.autoecoleRepository.update(id, data);
		const updated = await this.findOne(id);
		if (!updated) throw new NotFoundException('Auto-école non trouvée');
		return updated;
	}

	async remove(id: number) {
		const result = await this.autoecoleRepository.delete(id);
		if (result.affected === 0) throw new NotFoundException('Auto-école non trouvée');
		return { deleted: true };
	}

	/**
	 * Recherche les auto-écoles proches d'une position (rayon en km)
	 */
	async findNearby(lat: number, lng: number, radiusKm: number = 10, commune?: string, region?: string) {
		// 1. Recherche géolocalisée (Haversine)
		let results = await this.autoecoleRepository
			.createQueryBuilder('autoecole')
			.where(`ST_Distance_Sphere(
				point(autoecole.longitude, autoecole.latitude),
				point(:lng, :lat)
			) <= :distance`, {
				lng,
				lat,
				distance: radiusKm * 1000, // en mètres
			})
			.getMany();

		if (results.length > 0) return results;

		// 2. Recherche par commune (priorité à la commune détectée)
		if (commune) {
			results = await this.autoecoleRepository.find({ where: { commune } });
			if (results.length > 0) return results;
		}

		// Sinon, fallback sur la commune la plus proche en base
		const closest = await this.autoecoleRepository
			.createQueryBuilder('autoecole')
			.orderBy(`ST_Distance_Sphere(point(autoecole.longitude, autoecole.latitude), point(:lng, :lat))`, 'ASC')
			.setParameters({ lng, lat })
			.getOne();

		if (closest && closest.commune) {
			results = await this.autoecoleRepository.find({ where: { commune: closest.commune } });
			if (results.length > 0) return results;
		}

		// 3. Recherche par région (priorité à la région détectée)
		if (region) {
			results = await this.autoecoleRepository.find({ where: { region } });
			if (results.length > 0) return results;
		}

		// Sinon, fallback sur la région la plus proche en base
		if (closest && closest.region) {
			results = await this.autoecoleRepository.find({ where: { region: closest.region } });
			if (results.length > 0) return results;
		}

		// Aucun résultat
		return [];
	}
}
