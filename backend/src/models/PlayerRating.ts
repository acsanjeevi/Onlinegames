import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, ForeignKey, Index } from 'typeorm';
import { User } from './User';

@Entity('player_ratings')
@Index(['user_id'])
@Index(['rating'])
export class PlayerRating {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ForeignKey(() => User)
  @Column()
  user_id!: string;

  @Column({ type: 'integer', default: 1200 })
  rating!: number;

  @Column({ type: 'integer', default: 0 })
  wins!: number;

  @Column({ type: 'integer', default: 0 })
  losses!: number;

  @Column({ type: 'integer', default: 0 })
  games_played!: number;

  @Column({ type: 'float', default: 0 })
  win_rate!: number;

  @Column({ default: 'Bronze' })
  tier!: 'Bronze' | 'Silver' | 'Gold' | 'Diamond' | 'Master';

  @Column({ type: 'timestamp', nullable: true })
  last_match_at?: Date;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user!: User;
}
