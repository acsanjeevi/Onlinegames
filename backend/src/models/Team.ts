import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, ForeignKey } from 'typeorm';
import { User } from './User';
import { TeamMember } from './TeamMember';

@Entity('teams')
export class Team {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: true })
  avatar_url?: string;

  @ForeignKey(() => User)
  @Column()
  owner_id!: string;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne(() => User, user => user.owned_teams)
  owner!: User;

  @OneToMany(() => TeamMember, member => member.team, { onDelete: 'CASCADE' })
  members!: TeamMember[];
}
