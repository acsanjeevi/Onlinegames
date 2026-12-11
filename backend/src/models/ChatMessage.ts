import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, ForeignKey, Index } from 'typeorm';
import { GameSession } from './GameSession';
import { User } from './User';

@Entity('chat_messages')
@Index(['session_id', 'created_at'])
@Index(['user_id'])
export class ChatMessage {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ForeignKey(() => GameSession)
  @Column()
  session_id!: string;

  @ForeignKey(() => User)
  @Column()
  user_id!: string;

  @Column({ type: 'text' })
  message!: string;

  @CreateDateColumn()
  created_at!: Date;

  // Relations
  @ManyToOne(() => GameSession, session => session.messages, { onDelete: 'CASCADE' })
  session!: GameSession;

  @ManyToOne(() => User, user => user.messages, { onDelete: 'CASCADE' })
  user!: User;
}
