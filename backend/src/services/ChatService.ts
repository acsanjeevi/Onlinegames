import { AppDataSource } from '../config/database';
import { ChatMessage } from '../models/ChatMessage';
import { User } from '../models/User';
import { GameSession } from '../models/GameSession';
import { AppError } from '../utils/errors';
import { In } from 'typeorm';

export class ChatService {
  private chatMessageRepository = AppDataSource.getRepository(ChatMessage);
  private userRepository = AppDataSource.getRepository(User);
  private gameSessionRepository = AppDataSource.getRepository(GameSession);

  private profanityList = [
    'badword1', 'badword2', 'badword3', 'offensive', 'inappropriate',
    'hate', 'racist', 'sexist', 'vulgar', 'explicit'
  ];

  async sendMessage(
    sessionId: string,
    userId: string,
    message: string
  ): Promise<ChatMessage> {
    // Verify session exists
    const session = await this.gameSessionRepository.findOne({ where: { id: sessionId } });
    if (!session) {
      throw new AppError('Session not found', 404);
    }

    // Verify user is in session
    if (!session.player_ids.includes(userId)) {
      throw new AppError('User not in session', 403);
    }

    // Get user
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new AppError('User not found', 404);
    }

    // Moderate content
    const moderatedContent = this.moderateContent(message);
    if (moderatedContent.flagged) {
      throw new AppError('Message contains inappropriate content', 400);
    }

    // Create message
    const chatMessage = new ChatMessage();
    chatMessage.session_id = sessionId;
    chatMessage.user_id = userId;
    chatMessage.message = moderatedContent.content;

    await this.chatMessageRepository.save(chatMessage);
    return chatMessage;
  }

  async getMessageHistory(
    sessionId: string,
    limit: number = 50,
    offset: number = 0
  ): Promise<{ messages: ChatMessage[]; total: number }> {
    // Verify session exists
    const session = await this.gameSessionRepository.findOne({ where: { id: sessionId } });
    if (!session) {
      throw new AppError('Session not found', 404);
    }

    const [messages, total] = await this.chatMessageRepository.findAndCount({
      where: { session_id: sessionId },
      order: { created_at: 'DESC' },
      skip: offset,
      take: limit,
    });

    return { messages: messages.reverse(), total };
  }

  async deleteMessage(messageId: string, userId: string): Promise<void> {
    const message = await this.chatMessageRepository.findOne({ where: { id: messageId } });
    if (!message) {
      throw new AppError('Message not found', 404);
    }

    // Only message sender or admin can delete
    if (message.user_id !== userId) {
      throw new AppError('Unauthorized to delete this message', 403);
    }

    await this.chatMessageRepository.remove(message);
  }

  async clearSessionChat(sessionId: string): Promise<number> {
    const result = await this.chatMessageRepository.delete({ session_id: sessionId });
    return result.affected || 0;
  }

  private moderateContent(content: string): { content: string; flagged: boolean } {
    let flagged = false;
    let moderatedContent = content;

    // Check for profanity
    for (const word of this.profanityList) {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      if (regex.test(content)) {
        flagged = true;
        moderatedContent = moderatedContent.replace(regex, '*'.repeat(word.length));
      }
    }

    // Check for excessive caps (simple heuristic)
    const capsCount = (content.match(/[A-Z]/g) || []).length;
    if (capsCount / content.length > 0.7 && content.length > 5) {
      moderatedContent = moderatedContent.toLowerCase();
    }

    // Check for spam (too many special characters or repeated characters)
    if (/(.)\1{9,}/.test(content) || /[!@#$%^&*]{5,}/.test(content)) {
      flagged = true;
    }

    // Trim to max length
    if (moderatedContent.length > 500) {
      moderatedContent = moderatedContent.substring(0, 500);
    }

    return { content: moderatedContent, flagged };
  }

  parseUserMentions(content: string): string[] {
    const mentionRegex = /@(\w+)/g;
    const matches = [...content.matchAll(mentionRegex)];
    return matches.map(m => m[1]);
  }

  supportsEmoji(content: string): boolean {
    // Simple check for emoji unicode ranges
    const emojiRegex = /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF]|[\u2300-\u23FF]/;
    return emojiRegex.test(content);
  }

  async getUnreadCount(userId: string, sessionId: string, sinceTimestamp: Date): Promise<number> {
    const count = await this.chatMessageRepository.count({
      where: {
        session_id: sessionId,
        created_at: new Date(sinceTimestamp.getTime()),
      },
    });
    return count;
  }

  async searchMessages(sessionId: string, query: string, limit: number = 20): Promise<ChatMessage[]> {
    return this.chatMessageRepository.find({
      where: {
        session_id: sessionId,
        message: query,
      },
      order: { created_at: 'DESC' },
      take: limit,
    });
  }
}

export const chatService = new ChatService();

