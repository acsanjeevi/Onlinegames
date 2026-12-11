import { AppDataSource } from '../config/database';
import { Team } from '../models/Team';
import { TeamMember } from '../models/TeamMember';
import { TeamInvite } from '../models/TeamInvite';
import { User } from '../models/User';
import { AppError } from '../middleware/errorHandler';

export class TeamService {
  private teamRepository = AppDataSource.getRepository(Team);
  private teamMemberRepository = AppDataSource.getRepository(TeamMember);
  private teamInviteRepository = AppDataSource.getRepository(TeamInvite);
  private userRepository = AppDataSource.getRepository(User);

  async createTeam(ownerId: string, name: string, description?: string, avatar_url?: string) {
    // Validate owner exists
    const owner = await this.userRepository.findOne({ where: { id: ownerId } });
    if (!owner) {
      throw new AppError(404, 'User not found');
    }

    // Create team
    const team = this.teamRepository.create({
      name,
      description,
      avatar_url,
      owner_id: ownerId
    });

    const savedTeam = await this.teamRepository.save(team);

    // Add owner as admin member
    const ownerMember = this.teamMemberRepository.create({
      team_id: savedTeam.id,
      user_id: ownerId,
      role: 'admin'
    });

    await this.teamMemberRepository.save(ownerMember);

    return this.getTeamDetails(savedTeam.id);
  }

  async getTeamDetails(teamId: string) {
    const team = await this.teamRepository.findOne({
      where: { id: teamId },
      relations: ['members', 'members.user', 'owner']
    });

    if (!team) {
      throw new AppError(404, 'Team not found');
    }

    return {
      id: team.id,
      name: team.name,
      description: team.description,
      avatar_url: team.avatar_url,
      owner: {
        id: team.owner.id,
        username: team.owner.username,
        avatar_url: team.owner.avatar_url
      },
      members: team.members.map(member => ({
        id: member.id,
        user_id: member.user_id,
        username: member.user.username,
        avatar_url: member.user.avatar_url,
        role: member.role,
        joined_at: member.joined_at
      })),
      member_count: team.members.length,
      created_at: team.created_at,
      updated_at: team.updated_at
    };
  }

  async updateTeam(teamId: string, userId: string, updates: { name?: string; description?: string; avatar_url?: string }) {
    const team = await this.teamRepository.findOne({
      where: { id: teamId },
      relations: ['owner']
    });

    if (!team) {
      throw new AppError(404, 'Team not found');
    }

    // Check if user is owner or admin
    const userMember = await this.teamMemberRepository.findOne({
      where: { team_id: teamId, user_id: userId }
    });

    if (!userMember || (userMember.role !== 'admin' && team.owner_id !== userId)) {
      throw new AppError(403, 'Only team owner/admin can update team');
    }

    // Update team fields
    if (updates.name) team.name = updates.name;
    if (updates.description) team.description = updates.description;
    if (updates.avatar_url) team.avatar_url = updates.avatar_url;

    const updatedTeam = await this.teamRepository.save(team);

    return this.getTeamDetails(updatedTeam.id);
  }

  async deleteTeam(teamId: string, userId: string) {
    const team = await this.teamRepository.findOne({
      where: { id: teamId }
    });

    if (!team) {
      throw new AppError(404, 'Team not found');
    }

    // Only owner can delete
    if (team.owner_id !== userId) {
      throw new AppError(403, 'Only team owner can delete team');
    }

    await this.teamRepository.remove(team);

    return { message: 'Team deleted successfully' };
  }

  async listUserTeams(userId: string, limit: number = 50, offset: number = 0) {
    // Get teams where user is member
    const [teams, total] = await this.teamRepository
      .createQueryBuilder('team')
      .innerJoinAndSelect(
        'team.members',
        'members',
        'members.user_id = :userId',
        { userId }
      )
      .leftJoinAndSelect('team.owner', 'owner')
      .skip(offset)
      .take(limit)
      .getManyAndCount();

    return {
      teams: teams.map(team => ({
        id: team.id,
        name: team.name,
        description: team.description,
        avatar_url: team.avatar_url,
        owner: {
          id: team.owner.id,
          username: team.owner.username
        },
        member_count: team.members.length,
        created_at: team.created_at
      })),
      total,
      limit,
      offset
    };
  }

  async addTeamMember(teamId: string, userId: string, addedById: string, role: 'admin' | 'member' = 'member') {
    const team = await this.teamRepository.findOne({ where: { id: teamId } });
    if (!team) {
      throw new AppError(404, 'Team not found');
    }

    const userToAdd = await this.userRepository.findOne({ where: { id: userId } });
    if (!userToAdd) {
      throw new AppError(404, 'User not found');
    }

    // Check if requester is admin
    const requesterMember = await this.teamMemberRepository.findOne({
      where: { team_id: teamId, user_id: addedById }
    });

    if (!requesterMember || (requesterMember.role !== 'admin' && team.owner_id !== addedById)) {
      throw new AppError(403, 'Only team admin can add members');
    }

    // Check if user already in team
    const existingMember = await this.teamMemberRepository.findOne({
      where: { team_id: teamId, user_id: userId }
    });

    if (existingMember) {
      throw new AppError(409, 'User already in team');
    }

    const member = this.teamMemberRepository.create({
      team_id: teamId,
      user_id: userId,
      role
    });

    await this.teamMemberRepository.save(member);

    return { message: 'Member added successfully' };
  }

  async removeTeamMember(teamId: string, userId: string, removedById: string) {
    const team = await this.teamRepository.findOne({ where: { id: teamId } });
    if (!team) {
      throw new AppError(404, 'Team not found');
    }

    // Check if requester is admin or owner
    const requesterMember = await this.teamMemberRepository.findOne({
      where: { team_id: teamId, user_id: removedById }
    });

    if (!requesterMember || (requesterMember.role !== 'admin' && team.owner_id !== removedById)) {
      throw new AppError(403, 'Only team admin/owner can remove members');
    }

    // Cannot remove owner
    if (team.owner_id === userId) {
      throw new AppError(400, 'Cannot remove team owner');
    }

    const member = await this.teamMemberRepository.findOne({
      where: { team_id: teamId, user_id: userId }
    });

    if (!member) {
      throw new AppError(404, 'Member not in team');
    }

    await this.teamMemberRepository.remove(member);

    return { message: 'Member removed successfully' };
  }

  async updateMemberRole(teamId: string, userId: string, newRole: 'admin' | 'member', updatedById: string) {
    const team = await this.teamRepository.findOne({ where: { id: teamId } });
    if (!team) {
      throw new AppError(404, 'Team not found');
    }

    // Check if requester is owner
    if (team.owner_id !== updatedById) {
      throw new AppError(403, 'Only team owner can change roles');
    }

    const member = await this.teamMemberRepository.findOne({
      where: { team_id: teamId, user_id: userId }
    });

    if (!member) {
      throw new AppError(404, 'Member not in team');
    }

    member.role = newRole;
    await this.teamMemberRepository.save(member);

    return { message: 'Member role updated successfully' };
  }

  async sendTeamInvite(teamId: string, inviteTarget: string, invitedById: string) {
    const team = await this.teamRepository.findOne({ where: { id: teamId } });
    if (!team) {
      throw new AppError(404, 'Team not found');
    }

    // Check if requester is admin
    const requesterMember = await this.teamMemberRepository.findOne({
      where: { team_id: teamId, user_id: invitedById }
    });

    if (!requesterMember || (requesterMember.role !== 'admin' && team.owner_id !== invitedById)) {
      throw new AppError(403, 'Only team admin can send invites');
    }

    // Try to find user by email or username
    let targetUser = await this.userRepository.findOne({
      where: [
        { email: inviteTarget },
        { username: inviteTarget }
      ]
    });

    if (!targetUser) {
      // If not found by email/username and looks like email, treat as email invite
      if (inviteTarget.includes('@')) {
        const invite = this.teamInviteRepository.create({
          team_id: teamId,
          invited_email: inviteTarget,
          invited_by_id: invitedById,
          status: 'pending',
          expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
        });
        const savedInvite = await this.teamInviteRepository.save(invite);
        return {
          id: savedInvite.id,
          team_id: teamId,
          invited_email: inviteTarget,
          status: 'pending',
          created_at: savedInvite.created_at
        };
      }
      throw new AppError(404, 'User not found');
    }

    // Check if already in team
    const existingMember = await this.teamMemberRepository.findOne({
      where: { team_id: teamId, user_id: targetUser.id }
    });

    if (existingMember) {
      throw new AppError(409, 'User already in team');
    }

    // Check for existing pending invite
    const existingInvite = await this.teamInviteRepository.findOne({
      where: { team_id: teamId, invited_user_id: targetUser.id, status: 'pending' }
    });

    if (existingInvite) {
      throw new AppError(409, 'Pending invite already exists for this user');
    }

    const invite = this.teamInviteRepository.create({
      team_id: teamId,
      invited_user_id: targetUser.id,
      invited_by_id: invitedById,
      status: 'pending',
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    const savedInvite = await this.teamInviteRepository.save(invite);

    return {
      id: savedInvite.id,
      team_id: teamId,
      invited_user_id: targetUser.id,
      invited_username: targetUser.username,
      status: 'pending',
      created_at: savedInvite.created_at
    };
  }

  async listTeamInvites(teamId: string, userId: string) {
    const team = await this.teamRepository.findOne({ where: { id: teamId } });
    if (!team) {
      throw new AppError(404, 'Team not found');
    }

    // Check if user is admin
    const userMember = await this.teamMemberRepository.findOne({
      where: { team_id: teamId, user_id: userId }
    });

    if (!userMember || (userMember.role !== 'admin' && team.owner_id !== userId)) {
      throw new AppError(403, 'Only team admin can view invites');
    }

    const invites = await this.teamInviteRepository.find({
      where: { team_id: teamId, status: 'pending' },
      relations: ['invited_by'],
      order: { created_at: 'DESC' }
    });

    return invites.map(invite => ({
      id: invite.id,
      team_id: invite.team_id,
      invited_user_id: invite.invited_user_id,
      invited_email: invite.invited_email,
      invited_username: invite.invited_username,
      invited_by: {
        id: invite.invited_by.id,
        username: invite.invited_by.username
      },
      status: invite.status,
      created_at: invite.created_at,
      expires_at: invite.expires_at
    }));
  }

  async listUserPendingInvites(userId: string) {
    const invites = await this.teamInviteRepository.find({
      where: { invited_user_id: userId, status: 'pending' },
      relations: ['team', 'team.owner', 'invited_by'],
      order: { created_at: 'DESC' }
    });

    return invites.map(invite => ({
      id: invite.id,
      team: {
        id: invite.team.id,
        name: invite.team.name,
        avatar_url: invite.team.avatar_url,
        owner: {
          id: invite.team.owner.id,
          username: invite.team.owner.username
        }
      },
      invited_by: {
        id: invite.invited_by.id,
        username: invite.invited_by.username
      },
      created_at: invite.created_at,
      expires_at: invite.expires_at
    }));
  }

  async acceptTeamInvite(inviteId: string, userId: string) {
    const invite = await this.teamInviteRepository.findOne({
      where: { id: inviteId },
      relations: ['team']
    });

    if (!invite) {
      throw new AppError(404, 'Invite not found');
    }

    if (invite.invited_user_id !== userId) {
      throw new AppError(403, 'This invite is not for you');
    }

    if (invite.status !== 'pending') {
      throw new AppError(400, `Invite is already ${invite.status}`);
    }

    if (invite.expires_at && invite.expires_at < new Date()) {
      throw new AppError(400, 'Invite has expired');
    }

    // Add user to team
    const member = this.teamMemberRepository.create({
      team_id: invite.team_id,
      user_id: userId,
      role: 'member'
    });

    await this.teamMemberRepository.save(member);

    // Update invite status
    invite.status = 'accepted';
    await this.teamInviteRepository.save(invite);

    return {
      message: 'Invite accepted successfully',
      team: await this.getTeamDetails(invite.team_id)
    };
  }

  async declineTeamInvite(inviteId: string, userId: string) {
    const invite = await this.teamInviteRepository.findOne({
      where: { id: inviteId }
    });

    if (!invite) {
      throw new AppError(404, 'Invite not found');
    }

    if (invite.invited_user_id !== userId) {
      throw new AppError(403, 'This invite is not for you');
    }

    if (invite.status !== 'pending') {
      throw new AppError(400, `Invite is already ${invite.status}`);
    }

    invite.status = 'declined';
    await this.teamInviteRepository.save(invite);

    return { message: 'Invite declined successfully' };
  }

  async cancelTeamInvite(inviteId: string, userId: string) {
    const invite = await this.teamInviteRepository.findOne({
      where: { id: inviteId },
      relations: ['team']
    });

    if (!invite) {
      throw new AppError(404, 'Invite not found');
    }

    const team = invite.team;

    // Check if user is admin
    const userMember = await this.teamMemberRepository.findOne({
      where: { team_id: team.id, user_id: userId }
    });

    if (!userMember || (userMember.role !== 'admin' && team.owner_id !== userId)) {
      throw new AppError(403, 'Only team admin can cancel invites');
    }

    if (invite.status !== 'pending') {
      throw new AppError(400, 'Only pending invites can be cancelled');
    }

    await this.teamInviteRepository.remove(invite);

    return { message: 'Invite cancelled successfully' };
  }
}

export const teamService = new TeamService();
