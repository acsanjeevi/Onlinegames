import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, ForeignKey, OneToMany, Index } from 'typeorm';
import { User } from './User';
import { ChatMessage } from './ChatMessage';

@Entity('game_sessions')
@Index(['status'])
@Index(['created_at'])
@Index(['game_mode'])
export class GameSession {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  game_type!: string;

  @Column()
  game_mode!: 'solo' | 'coop' | '1v1' | 'team_battle' | 'free_for_all' | 'custom';

  @Column({ type: 'jsonb' })
  player_ids!: string[];

  @Column({ type: 'jsonb', nullable: true })
  team_assignments?: Record<string, string>; // player_id -> team_id mapping

  @Column({ default: 'active' })
  status!: 'waiting' | 'active' | 'completed' | 'cancelled' | 'paused';

  @Column({ type: 'jsonb', nullable: true })
  scores?: Record<string, number>;

  @Column({ type: 'jsonb', nullable: true })
  results?: {
    winner_id?: string;
    winner_team?: string;
    rankings?: Array<{ player_id: string; rank: number; score: number }>;
  };

  @Column({ nullable: true })
  join_code?: string;

  @Column({ type: 'boolean', default: false })
  is_private!: boolean;

  @Column({ type: 'integer', nullable: true })
  max_players?: number;

  @Column({ type: 'integer', nullable: true })
  time_limit_seconds?: number;

  @Column({ type: 'timestamp', nullable: true })
  started_at?: Date;

  @Column({ type: 'timestamp', nullable: true })
  ended_at?: Date;

  @ForeignKey(() => User)
  @Column()
  created_by_id!: string;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne(() => User, user => user.created_sessions, { onDelete: 'CASCADE' })
  created_by!: User;

  @OneToMany(() => ChatMessage, message => message.session, { onDelete: 'CASCADE' })
  messages!: ChatMessage[];
}
