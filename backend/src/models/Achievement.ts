import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, ForeignKey, Index } from 'typeorm';
import { User } from './User';

@Entity('achievements')
@Index(['user_id', 'achievement_type'])
export class Achievement {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ForeignKey(() => User)
  @Column()
  user_id!: string;

  @Column()
  achievement_type!: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, any>;

  @CreateDateColumn()
  unlocked_at!: Date;

  // Relations
  @ManyToOne(() => User, user => user.achievements, { onDelete: 'CASCADE' })
  user!: User;
}
