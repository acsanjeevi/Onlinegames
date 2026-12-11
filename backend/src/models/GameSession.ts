import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, ForeignKey, OneToMany, Index } from 'typeorm';
import { User } from './User';
import { ChatMessage } from './ChatMessage';

@Entity('game_sessions')
@Index(['status'])
@Index(['created_at'])
export class GameSession {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  game_type!: string;

  @Column({ type: 'jsonb' })
  player_ids!: string[];

  @Column({ default: 'active' })
  status!: 'active' | 'completed' | 'cancelled' | 'paused';

  @Column({ type: 'jsonb', nullable: true })
  scores?: Record<string, number>;

  @Column({ nullable: true })
  join_code?: string;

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
