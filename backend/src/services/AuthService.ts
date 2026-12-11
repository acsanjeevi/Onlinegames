import bcryptjs from 'bcryptjs';
import { AppDataSource } from '../config/database';
import { User } from '../models/User';
import { generateTokenPair, verifyRefreshToken } from '../utils/jwt';
import { AppError } from '../middleware/errorHandler';

export class AuthService {
  private userRepository = AppDataSource.getRepository(User);

  async register(email: string, username: string, password: string) {
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: [{ email }, { username }]
    });

    if (existingUser) {
      if (existingUser.email === email) {
        throw new AppError(409, 'Email already registered');
      }
      if (existingUser.username === username) {
        throw new AppError(409, 'Username already taken');
      }
    }

    // Hash password
    const password_hash = await bcryptjs.hash(password, 10);

    // Create user
    const user = this.userRepository.create({
      email,
      username,
      password_hash,
      profile_data: {
        firstName: username.charAt(0).toUpperCase() + username.slice(1)
      }
    });

    const savedUser = await this.userRepository.save(user);

    // Generate tokens
    const tokens = generateTokenPair(savedUser.id);

    return {
      user: {
        id: savedUser.id,
        email: savedUser.email,
        username: savedUser.username,
        profile_data: savedUser.profile_data
      },
      ...tokens
    };
  }

  async login(email: string, password: string) {
    // Find user
    const user = await this.userRepository.findOne({
      where: { email }
    });

    if (!user) {
      throw new AppError(401, 'Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await bcryptjs.compare(password, user.password_hash);

    if (!isPasswordValid) {
      throw new AppError(401, 'Invalid email or password');
    }

    // Generate tokens
    const tokens = generateTokenPair(user.id);

    return {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        profile_data: user.profile_data
      },
      ...tokens
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const decoded = verifyRefreshToken(refreshToken);
      const user = await this.userRepository.findOne({
        where: { id: decoded.userId }
      });

      if (!user) {
        throw new AppError(401, 'User not found');
      }

      const tokens = generateTokenPair(user.id);

      return {
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          profile_data: user.profile_data
        },
        ...tokens
      };
    } catch (error) {
      throw new AppError(401, 'Invalid refresh token');
    }
  }

  async getUserProfile(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId }
    });

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      profile_data: user.profile_data,
      avatar_url: user.avatar_url,
      created_at: user.created_at
    };
  }

  async updateUserProfile(userId: string, updates: { firstName?: string; lastName?: string; bio?: string; avatar_url?: string }) {
    const user = await this.userRepository.findOne({
      where: { id: userId }
    });

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    if (updates.firstName || updates.lastName || updates.bio) {
      user.profile_data = {
        ...user.profile_data,
        ...(updates.firstName && { firstName: updates.firstName }),
        ...(updates.lastName && { lastName: updates.lastName }),
        ...(updates.bio && { bio: updates.bio })
      };
    }

    if (updates.avatar_url) {
      user.avatar_url = updates.avatar_url;
    }

    const updatedUser = await this.userRepository.save(user);

    return {
      id: updatedUser.id,
      email: updatedUser.email,
      username: updatedUser.username,
      profile_data: updatedUser.profile_data,
      avatar_url: updatedUser.avatar_url
    };
  }

  async deleteUser(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId }
    });

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    await this.userRepository.remove(user);

    return { message: 'User deleted successfully' };
  }
}

export const authService = new AuthService();
