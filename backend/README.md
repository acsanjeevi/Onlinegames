# VortexGames Backend API

Production-ready Node.js + Express backend for the VortexGames platform with PostgreSQL, JWT authentication, and real-time features via Socket.io.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Update .env.local with your database credentials
# DB_HOST=localhost
# DB_USERNAME=postgres
# DB_PASSWORD=your_password
# JWT_SECRET=your_secret_key_min_32_chars
```

### Database Setup

```bash
# Run migrations
npm run migrate

# Seed test data
npm run seed
```

### Development

```bash
# Start development server (with hot reload)
npm run dev

# Server runs on http://localhost:5000
# Health check: http://localhost:5000/health
# API Status: http://localhost:5000/api/status
```

### Production Build

```bash
# Build TypeScript
npm run build

# Start server
npm start
```

## 📁 Project Structure

```
src/
├── config/
│   ├── env.ts              # Environment configuration
│   └── database.ts         # Database connection setup
├── middleware/
│   ├── auth.ts             # JWT authentication
│   ├── errorHandler.ts     # Error handling
│   ├── validation.ts       # Input validation
│   └── rateLimiter.ts      # Rate limiting
├── models/
│   ├── User.ts
│   ├── Team.ts
│   ├── TeamMember.ts
│   ├── GameSession.ts
│   ├── Leaderboard.ts
│   ├── Achievement.ts
│   └── ChatMessage.ts
├── routes/
│   ├── auth.ts
│   ├── users.ts
│   ├── teams.ts
│   ├── sessions.ts
│   ├── leaderboard.ts
│   ├── chat.ts
│   └── index.ts
├── services/
│   ├── AuthService.ts
│   ├── UserService.ts
│   ├── TeamService.ts
│   ├── GameService.ts
│   └── LeaderboardService.ts
├── utils/
│   ├── jwt.ts              # JWT utilities
│   └── validators.ts       # Joi validation schemas
├── websocket/
│   ├── handlers/
│   │   ├── gameHandlers.ts
│   │   ├── chatHandlers.ts
│   │   └── statusHandlers.ts
│   └── socket.ts           # Socket.io setup
├── migrations/             # Database migrations
├── seeds/                  # Seed data
└── server.ts              # Express app entry point
```

## 🛠 Technology Stack

- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL + TypeORM ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time**: Socket.io WebSocket
- **Validation**: Joi schema validation
- **Security**: Helmet, CORS, Rate Limiting
- **Testing**: Jest + Supertest
- **Logging**: Morgan
- **Deployment**: Docker

## 📊 Database Schema

### Users
- Unique email and username
- Secure password hashing with bcryptjs
- Profile data (JSON), avatar URL
- Timestamps

### Teams
- Owner (user_id)
- Description
- Multiple members
- Cascading deletes

### Team Members
- Many-to-many relationship
- Roles (admin, member)
- Join date

### Game Sessions
- Game type tracking
- Player IDs array
- Dynamic scores (JSON)
- Status (active, completed, cancelled)
- Join codes for multiplayer

### Leaderboard
- User scores per game
- Automatic rank calculation
- Indexed for fast queries

### Achievements
- Unlock tracking
- Metadata support
- Timestamps

### Chat Messages
- Session-specific messages
- User attribution
- Timestamps

## 🔐 Authentication Flow

```
1. Register (POST /api/auth/register)
   ├─ Validate email, username, password
   ├─ Hash password with bcryptjs
   ├─ Create user record
   └─ Return JWT tokens

2. Login (POST /api/auth/login)
   ├─ Validate credentials
   ├─ Generate access + refresh tokens
   └─ Return tokens

3. Protected Routes
   ├─ Extract token from Authorization header
   ├─ Verify JWT signature
   ├─ Check token expiration
   └─ Attach userId to request

4. Token Refresh (POST /api/auth/refresh)
   ├─ Validate refresh token
   ├─ Issue new access token
   └─ Optionally rotate refresh token
```

## 🌐 API Endpoints (Phase 2)

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Revoke tokens

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update profile (auth required)
- `GET /api/users/:id/stats` - Get user statistics
- `DELETE /api/users/:id` - Delete account (auth required)

### Teams
- `POST /api/teams` - Create team (auth required)
- `GET /api/teams/:id` - Get team details
- `PUT /api/teams/:id` - Update team (admin only)
- `DELETE /api/teams/:id` - Delete team (owner only)
- `GET /api/teams/:id/members` - List team members
- `POST /api/teams/:id/invite` - Invite user (auth required)
- `DELETE /api/teams/:id/members/:userId` - Remove member (admin only)

### Game Sessions
- `POST /api/sessions` - Create session (auth required)
- `GET /api/sessions/:id` - Get session details
- `PUT /api/sessions/:id` - Update session (auth required)
- `GET /api/sessions/:id/players` - List active players
- `GET /api/sessions` - List user sessions (paginated)

### Leaderboard
- `GET /api/leaderboard/:gameId` - Global leaderboard (paginated)
- `GET /api/leaderboard/:gameId/friends` - Friends leaderboard (auth required)
- `GET /api/users/:id/stats` - User game statistics

### Chat
- `POST /api/chat/messages` - Send message (auth required)
- `GET /api/chat/:sessionId/messages` - Get session messages (paginated)

## ⚡ WebSocket Events

### Game Namespace (`/game`)
```javascript
// Client → Server
socket.emit('player:join', { session_id, player_name })
socket.emit('player:leave', { session_id })
socket.emit('game:state:update', { session_id, state })
socket.emit('game:score:update', { session_id, scores })

// Server → Client
socket.on('player:joined', (data) => {})
socket.on('player:left', (data) => {})
socket.on('game:state:changed', (state) => {})
socket.on('game:scores:updated', (scores) => {})
socket.on('game:ended', (results) => {})
```

### Chat Namespace (`/chat`)
```javascript
// Client → Server
socket.emit('message:send', { session_id, message })

// Server → Client
socket.on('message:received', (message) => {})
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Watch mode
npm run test:watch

# Run specific test file
npm test -- tests/unit/auth.test.ts
```

## 📋 Environment Variables

See `.env.example` for complete list. Key variables:

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | development | Environment (development/production/test) |
| `PORT` | 5000 | Server port |
| `DB_HOST` | localhost | PostgreSQL host |
| `DB_PORT` | 5432 | PostgreSQL port |
| `DB_NAME` | vortex_games_dev | Database name |
| `JWT_SECRET` | - | JWT signing key (must be 32+ chars in production) |
| `CORS_ORIGIN` | http://localhost:3000 | Frontend URL for CORS |
| `RATE_LIMIT_MAX_REQUESTS` | 100 | Requests per window |

## 🐳 Docker

```bash
# Build image
docker build -f docker/Dockerfile -t vortex-games-backend .

# Run with docker-compose (includes PostgreSQL)
docker-compose -f docker/docker-compose.yml up -d

# View logs
docker-compose -f docker/docker-compose.yml logs -f backend
```

## 📝 Deployment

### Pre-deployment checklist
- [ ] Update `.env` with production values
- [ ] Run database migrations
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS for production frontend
- [ ] Set strong JWT secrets (32+ characters)
- [ ] Enable rate limiting
- [ ] Set up logging/monitoring
- [ ] Test database backups
- [ ] Configure application logs

### Deployment to Cloud (e.g., Railway, Render, Heroku)

```bash
# Build
npm run build

# Start
npm start

# Ensure database URL is set via environment variable
```

## 🔍 Monitoring & Logging

- Request logging via Morgan
- Error tracking and reporting
- Database query logging (development only)
- WebSocket connection tracking

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/my-feature`
2. Commit changes: `git commit -m 'Add feature'`
3. Push to branch: `git push origin feature/my-feature`
4. Submit Pull Request

## 📄 License

MIT License - See LICENSE for details

## 👤 Author

Sanjeevi Aandi - [@acsanjeevi](https://github.com/acsanjeevi)

## 🆘 Support

- Issues: [GitHub Issues](https://github.com/acsanjeevi/Onlinegames/issues)
- Email: contact@sanjeeviaandi.in

---

**Last Updated**: 2026-12-11  
**Version**: 1.0.0  
**Status**: 🟡 In Development (Phase 2.1 Complete)
