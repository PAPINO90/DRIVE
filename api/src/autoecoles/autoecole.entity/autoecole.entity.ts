import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('autoecoles')
export class AutoecoleEntity {
	@PrimaryGeneratedColumn()
	id!: number;

	@Column()
	nom!: string;

	@Column()
	adresse!: string;

	@Column({ nullable: true })
	commune!: string;

	@Column({ nullable: true })
	region!: string;

	@Column('decimal', { precision: 10, scale: 7 })
	latitude!: number;

	@Column('decimal', { precision: 10, scale: 7 })
	longitude!: number;

	@Column({ nullable: true })
	telephone!: string;

	@Column({ nullable: true })
	email!: string;

	@CreateDateColumn()
	createdAt!: Date;

	@UpdateDateColumn()
	updatedAt!: Date;
}
