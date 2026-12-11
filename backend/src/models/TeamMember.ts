import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, ForeignKey, Unique } from 'typeorm';
import { Team } from './Team';
import { User } from './User';

@Entity('team_members')
@Unique(['team_id', 'user_id'])
export class TeamMember {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ForeignKey(() => Team)
  @Column()
  team_id!: string;

  @ForeignKey(() => User)
  @Column()
  user_id!: string;

  @Column({ default: 'member' })
  role!: 'admin' | 'member';

  @CreateDateColumn()
  joined_at!: Date;

  // Relations
  @ManyToOne(() => Team, team => team.members, { onDelete: 'CASCADE' })
  team!: Team;

  @ManyToOne(() => User, user => user.team_memberships, { onDelete: 'CASCADE' })
  user!: User;
}
