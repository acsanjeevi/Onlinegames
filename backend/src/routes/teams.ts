import { Router, Request, Response } from 'express';
import { teamService } from '../services/TeamService';
import { asyncHandler, AppError } from '../middleware/errorHandler';
import { validateRequest } from '../middleware/validation';
import { authenticateToken } from '../middleware/auth';
import Joi from 'joi';

const router = Router();

// All team routes require authentication
router.use(authenticateToken);

// CREATE TEAM
router.post(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const schema = Joi.object({
      name: Joi.string().required().min(3).max(100),
      description: Joi.string().optional().max(500),
      avatar_url: Joi.string().optional().uri()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      throw new AppError(400, error.details[0].message);
    }

    const userId = (req as any).user.id;
    const team = await teamService.createTeam(
      userId,
      value.name,
      value.description,
      value.avatar_url
    );

    res.status(201).json({
      success: true,
      data: team
    });
  })
);

// GET TEAM DETAILS
router.get(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const team = await teamService.getTeamDetails(id);

    res.json({
      success: true,
      data: team
    });
  })
);

// UPDATE TEAM
router.put(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const schema = Joi.object({
      name: Joi.string().optional().min(3).max(100),
      description: Joi.string().optional().max(500),
      avatar_url: Joi.string().optional().uri()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      throw new AppError(400, error.details[0].message);
    }

    const { id } = req.params;
    const userId = (req as any).user.id;

    const team = await teamService.updateTeam(id, userId, value);

    res.json({
      success: true,
      data: team
    });
  })
);

// DELETE TEAM
router.delete(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = (req as any).user.id;

    const result = await teamService.deleteTeam(id, userId);

    res.json({
      success: true,
      data: result
    });
  })
);

// GET USER TEAMS
router.get(
  '',
  asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);
    const offset = parseInt(req.query.offset as string) || 0;

    const result = await teamService.listUserTeams(userId, limit, offset);

    res.json({
      success: true,
      data: result.teams,
      pagination: {
        total: result.total,
        limit: result.limit,
        offset: result.offset
      }
    });
  })
);

// ADD TEAM MEMBER (by admin/owner)
router.post(
  '/:teamId/members',
  asyncHandler(async (req: Request, res: Response) => {
    const schema = Joi.object({
      user_id: Joi.string().uuid().required(),
      role: Joi.string().valid('admin', 'member').optional().default('member')
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      throw new AppError(400, error.details[0].message);
    }

    const { teamId } = req.params;
    const userId = (req as any).user.id;

    const result = await teamService.addTeamMember(teamId, value.user_id, userId, value.role);

    res.status(201).json({
      success: true,
      data: result
    });
  })
);

// REMOVE TEAM MEMBER
router.delete(
  '/:teamId/members/:userId',
  asyncHandler(async (req: Request, res: Response) => {
    const { teamId, userId } = req.params;
    const requesterId = (req as any).user.id;

    const result = await teamService.removeTeamMember(teamId, userId, requesterId);

    res.json({
      success: true,
      data: result
    });
  })
);

// UPDATE MEMBER ROLE
router.patch(
  '/:teamId/members/:userId',
  asyncHandler(async (req: Request, res: Response) => {
    const schema = Joi.object({
      role: Joi.string().valid('admin', 'member').required()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      throw new AppError(400, error.details[0].message);
    }

    const { teamId, userId } = req.params;
    const requesterId = (req as any).user.id;

    const result = await teamService.updateMemberRole(teamId, userId, value.role, requesterId);

    res.json({
      success: true,
      data: result
    });
  })
);

// SEND TEAM INVITE
router.post(
  '/:teamId/invites',
  asyncHandler(async (req: Request, res: Response) => {
    const schema = Joi.object({
      target: Joi.string().required() // Can be email or username
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      throw new AppError(400, error.details[0].message);
    }

    const { teamId } = req.params;
    const userId = (req as any).user.id;

    const result = await teamService.sendTeamInvite(teamId, value.target, userId);

    res.status(201).json({
      success: true,
      data: result
    });
  })
);

// LIST TEAM INVITES (pending)
router.get(
  '/:teamId/invites',
  asyncHandler(async (req: Request, res: Response) => {
    const { teamId } = req.params;
    const userId = (req as any).user.id;

    const invites = await teamService.listTeamInvites(teamId, userId);

    res.json({
      success: true,
      data: invites
    });
  })
);

// LIST USER PENDING INVITES
router.get(
  '/invites/pending',
  asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;

    const invites = await teamService.listUserPendingInvites(userId);

    res.json({
      success: true,
      data: invites
    });
  })
);

// ACCEPT TEAM INVITE
router.post(
  '/invites/:inviteId/accept',
  asyncHandler(async (req: Request, res: Response) => {
    const { inviteId } = req.params;
    const userId = (req as any).user.id;

    const result = await teamService.acceptTeamInvite(inviteId, userId);

    res.json({
      success: true,
      data: result
    });
  })
);

// DECLINE TEAM INVITE
router.post(
  '/invites/:inviteId/decline',
  asyncHandler(async (req: Request, res: Response) => {
    const { inviteId } = req.params;
    const userId = (req as any).user.id;

    const result = await teamService.declineTeamInvite(inviteId, userId);

    res.json({
      success: true,
      data: result
    });
  })
);

// CANCEL TEAM INVITE (by admin)
router.delete(
  '/:teamId/invites/:inviteId',
  asyncHandler(async (req: Request, res: Response) => {
    const { teamId, inviteId } = req.params;
    const userId = (req as any).user.id;

    const result = await teamService.cancelTeamInvite(inviteId, userId);

    res.json({
      success: true,
      data: result
    });
  })
);

export default router;
