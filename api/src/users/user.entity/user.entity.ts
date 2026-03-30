import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class UserEntity {
	@PrimaryGeneratedColumn()
	id!: number;

	@Column({ type: 'varchar', unique: true, nullable: true })
	email!: string | null;

	@Column({ type: 'varchar', unique: true, nullable: true })
	phone!: string | null;

	@Column()
	password!: string;

	@Column({ default: false })
	isEmailVerified!: boolean;

	@Column({ default: false })
	isPhoneVerified!: boolean;

	@CreateDateColumn()
	createdAt!: Date;

	@UpdateDateColumn()
	updatedAt!: Date;
}
