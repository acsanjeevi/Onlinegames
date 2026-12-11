import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Team } from './Team';
import { TeamMember } from './TeamMember';
import { GameSession } from './GameSession';
import { Leaderboard } from './Leaderboard';
import { Achievement } from './Achievement';
import { ChatMessage } from './ChatMessage';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column({ unique: true })
  username!: string;

  @Column()
  password_hash!: string;

  @Column({ type: 'jsonb', nullable: true })
  profile_data!: {
    firstName?: string;
    lastName?: string;
    bio?: string;
  };

  @Column({ nullable: true })
  avatar_url?: string;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @OneToMany(() => Team, team => team.owner)
  owned_teams!: Team[];

  @OneToMany(() => TeamMember, member => member.user)
  team_memberships!: TeamMember[];

  @OneToMany(() => GameSession, session => session.created_by)
  created_sessions!: GameSession[];

  @OneToMany(() => Leaderboard, leaderboard => leaderboard.user)
  leaderboard_entries!: Leaderboard[];

  @OneToMany(() => Achievement, achievement => achievement.user)
  achievements!: Achievement[];

  @OneToMany(() => ChatMessage, message => message.user)
  messages!: ChatMessage[];
}
