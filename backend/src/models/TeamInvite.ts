import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, ForeignKey, Unique } from 'typeorm';
import { Team } from './Team';
import { User } from './User';

@Entity('team_invites')
@Unique(['team_id', 'invited_user_id'])
export class TeamInvite {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ForeignKey(() => Team)
  @Column()
  team_id!: string;

  @ForeignKey(() => User)
  @Column()
  invited_user_id!: string;

  @Column()
  invited_email?: string;

  @Column()
  invited_username?: string;

  @ForeignKey(() => User)
  @Column()
  invited_by_id!: string;

  @Column({ default: 'pending' })
  status!: 'pending' | 'accepted' | 'declined';

  @CreateDateColumn()
  created_at!: Date;

  @Column({ nullable: true })
  expires_at?: Date;

  // Relations
  @ManyToOne(() => Team, { onDelete: 'CASCADE' })
  team!: Team;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  invited_user!: User;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  invited_by!: User;
}
