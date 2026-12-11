import Joi from 'joi';

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const authSchemas = {
  register: Joi.object({
    email: Joi.string().email().required().messages({
      'string.email': 'Invalid email address',
      'any.required': 'Email is required'
    }),
    username: Joi.string().min(3).max(30).required().messages({
      'string.min': 'Username must be at least 3 characters',
      'string.max': 'Username must not exceed 30 characters',
      'any.required': 'Username is required'
    }),
    password: Joi.string().pattern(passwordRegex).required().messages({
      'string.pattern.base': 'Password must be at least 8 characters with uppercase, lowercase, number, and special character',
      'any.required': 'Password is required'
    })
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  refresh: Joi.object({
    refreshToken: Joi.string().required()
  })
};

export const userSchemas = {
  updateProfile: Joi.object({
    firstName: Joi.string().max(50).optional(),
    lastName: Joi.string().max(50).optional(),
    bio: Joi.string().max(500).optional(),
    avatar_url: Joi.string().uri().optional()
  })
};

export const teamSchemas = {
  create: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    description: Joi.string().max(500).optional()
  }),

  update: Joi.object({
    name: Joi.string().min(2).max(100).optional(),
    description: Joi.string().max(500).optional(),
    avatar_url: Joi.string().uri().optional()
  }),

  invite: Joi.object({
    email: Joi.string().email().required()
  })
};

export const sessionSchemas = {
  create: Joi.object({
    game_type: Joi.string().required(),
    player_ids: Joi.array().items(Joi.string().uuid()).optional()
  }),

  update: Joi.object({
    status: Joi.string().valid('active', 'completed', 'cancelled', 'paused').required(),
    scores: Joi.object().optional()
  })
};

export const leaderboardSchemas = {
  query: Joi.object({
    page: Joi.number().integer().min(1).optional().default(1),
    limit: Joi.number().integer().min(1).max(100).optional().default(50)
  })
};

export const chatSchemas = {
  sendMessage: Joi.object({
    session_id: Joi.string().uuid().required(),
    message: Joi.string().min(1).max(1000).required()
  })
};
