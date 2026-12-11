import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn, ManyToOne, ForeignKey, Unique, Index } from 'typeorm';
import { User } from './User';

@Entity('leaderboard')
@Unique(['user_id', 'game_id'])
@Index(['game_id', 'rank'])
@Index(['score'], { order: { score: 'DESC' } })
export class Leaderboard {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ForeignKey(() => User)
  @Column()
  user_id!: string;

  @Column()
  game_id!: string;

  @Column({ type: 'integer', default: 0 })
  score!: number;

  @Column({ type: 'integer', nullable: true })
  rank?: number;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne(() => User, user => user.leaderboard_entries, { onDelete: 'CASCADE' })
  user!: User;
}
