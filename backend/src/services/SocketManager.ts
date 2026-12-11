import { Server as HTTPServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { config } from '../config/env';

export interface AuthenticatedSocket extends Socket {
  userId?: string;
  sessionId?: string;
}

export class SocketManager {
  private io: SocketIOServer;
  private connectedUsers: Map<string, Set<string>> = new Map(); // userId -> Set<socketIds>
  private userSessions: Map<string, string> = new Map(); // socketId -> sessionId

  constructor(httpServer: HTTPServer) {
    this.io = new SocketIOServer(httpServer, {
      cors: {
        origin: config.cors.origin,
        credentials: config.cors.credentials
      },
      transports: ['websocket', 'polling']
    });

    this.setupMiddleware();
    this.setupConnectionHandlers();
  }

  private setupMiddleware() {
    // Authentication middleware
    this.io.use((socket: AuthenticatedSocket, next) => {
      try {
        const token = socket.handshake.auth.token;

        if (!token) {
          // Allow spectator connections without auth
          return next();
        }

        const decoded = jwt.verify(token, config.jwt.secret) as { userId: string };
        socket.userId = decoded.userId;
        next();
      } catch (error) {
        // Allow connection but mark as unauthenticated
        next();
      }
    });
  }

  private setupConnectionHandlers() {
    this.io.on('connection', (socket: AuthenticatedSocket) => {
      console.log(`📱 Socket connected: ${socket.id}${socket.userId ? ` (User: ${socket.userId})` : ' (Spectator)'}`);

      socket.on('join:session', (sessionId: string, callback) => {
        this.handleJoinSession(socket, sessionId, callback);
      });

      socket.on('leave:session', (sessionId: string, callback) => {
        this.handleLeaveSession(socket, sessionId, callback);
      });

      socket.on('disconnect', () => {
        this.handleDisconnect(socket);
      });
    });
  }

  private handleJoinSession(socket: AuthenticatedSocket, sessionId: string, callback?: Function) {
    if (!sessionId) {
      if (callback) callback({ success: false, error: 'Invalid session ID' });
      return;
    }

    // Join the socket to a room named after the session
    socket.join(`session:${sessionId}`);
    this.userSessions.set(socket.id, sessionId);

    if (socket.userId) {
      if (!this.connectedUsers.has(socket.userId)) {
        this.connectedUsers.set(socket.userId, new Set());
      }
      this.connectedUsers.get(socket.userId)!.add(socket.id);
    }

    // Notify others in the session
    this.io.to(`session:${sessionId}`).emit('player:joined', {
      socket_id: socket.id,
      user_id: socket.userId,
      timestamp: new Date()
    });

    if (callback) {
      callback({ success: true });
    }

    console.log(`👤 User ${socket.userId} joined session ${sessionId}`);
  }

  private handleLeaveSession(socket: AuthenticatedSocket, sessionId: string, callback?: Function) {
    socket.leave(`session:${sessionId}`);
    this.userSessions.delete(socket.id);

    if (socket.userId) {
      this.connectedUsers.get(socket.userId)?.delete(socket.id);
    }

    // Notify others in the session
    this.io.to(`session:${sessionId}`).emit('player:left', {
      socket_id: socket.id,
      user_id: socket.userId,
      timestamp: new Date()
    });

    if (callback) {
      callback({ success: true });
    }
  }

  private handleDisconnect(socket: AuthenticatedSocket) {
    const sessionId = this.userSessions.get(socket.id);

    if (sessionId) {
      this.io.to(`session:${sessionId}`).emit('player:disconnected', {
        socket_id: socket.id,
        user_id: socket.userId,
        timestamp: new Date()
      });
    }

    this.userSessions.delete(socket.id);

    if (socket.userId) {
      this.connectedUsers.get(socket.userId)?.delete(socket.id);
      if (this.connectedUsers.get(socket.userId)?.size === 0) {
        this.connectedUsers.delete(socket.userId);
      }
    }

    console.log(`💔 Socket disconnected: ${socket.id}`);
  }

  // Emit to a specific session
  emitToSession(sessionId: string, event: string, data: any) {
    this.io.to(`session:${sessionId}`).emit(event, data);
  }

  // Emit to a specific user (all their connections)
  emitToUser(userId: string, event: string, data: any) {
    const socketIds = this.connectedUsers.get(userId);
    if (socketIds) {
      socketIds.forEach(socketId => {
        this.io.to(socketId).emit(event, data);
      });
    }
  }

  // Check if user is connected
  isUserConnected(userId: string): boolean {
    return this.connectedUsers.has(userId) && this.connectedUsers.get(userId)!.size > 0;
  }

  // Get connected socket IDs for a user
  getUserSockets(userId: string): string[] {
    return Array.from(this.connectedUsers.get(userId) || []);
  }

  // Get active session for a socket
  getSessionForSocket(socketId: string): string | undefined {
    return this.userSessions.get(socketId);
  }

  // Get IO instance for custom handlers
  getIO(): SocketIOServer {
    return this.io;
  }
}

export let socketManager: SocketManager;

export function initializeSocketManager(httpServer: HTTPServer): SocketManager {
  socketManager = new SocketManager(httpServer);
  return socketManager;
}
