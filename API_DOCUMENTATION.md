# PlayVerse Gaming Hub - API Documentation

## 📌 Overview

The PlayVerse API provides comprehensive endpoints for game management, multiplayer features, real-time communication, and player management. All API endpoints are RESTful and return JSON responses.

**Base URL**: `https://games.sanjeeviaandi.in/api/v1`  
**Version**: 3.0.0  
**Last Updated**: 2026-12-11

---

## 🔐 Authentication

### Authentication Method
All requests (except registration and login) require a JWT token in the Authorization header.

```bash
Authorization: Bearer <your_jwt_token>
```

### Getting a Token

**Login Endpoint**
```
POST /auth/login
Content-Type: application/json

{
  "email": "player@example.com",
  "password": "password123"
}

Response (200):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
  "expiresIn": 3600
}
```

### Token Refresh

**Refresh Token Endpoint**
```
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}

Response (200):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "expiresIn": 3600
}
```

---

## 📊 Rate Limiting

- **Limit**: 100 requests per minute per IP address
- **Window**: 60 seconds rolling window
- **Headers**: 
  - `X-RateLimit-Limit`: 100
  - `X-RateLimit-Remaining`: 99
  - `X-RateLimit-Reset`: 1702300000

---

## 🎮 Game Endpoints

### Get All Games
```
GET /games
Response (200):
[
  {
    "id": "chess",
    "name": "Chess",
    "description": "Strategic chess game",
    "players": 2,
    "difficulty": ["easy", "medium", "hard"],
    "thumbnail": "https://..."
  },
  ...
]
```

### Get Game Details
```
GET /games/:gameId
Response (200):
{
  "id": "chess",
  "name": "Chess",
  "description": "Strategic chess game",
  "rules": "...",
  "maxPlayers": 2,
  "minPlayers": 1,
  "difficulty": ["easy", "medium", "hard"]
}
```

### Get Game Statistics
```
GET /games/:gameId/stats
Response (200):
{
  "totalPlays": 15000,
  "averageScore": 2500,
  "highScore": 10000,
  "topPlayers": [...]
}
```

---

## 👥 User Endpoints

### Create Account
```
POST /users/register
Content-Type: application/json

{
  "email": "player@example.com",
  "password": "password123",
  "username": "player123",
  "avatarId": 1
}

Response (201):
{
  "id": "user123",
  "email": "player@example.com",
  "username": "player123"
}
```

### Get User Profile
```
GET /users/:userId
Response (200):
{
  "id": "user123",
  "username": "player123",
  "email": "player@example.com",
  "avatar": "https://...",
  "joinDate": "2026-01-15",
  "stats": {
    "totalGames": 150,
    "totalScore": 50000,
    "rating": 2500
  }
}
```

### Update Profile
```
PUT /users/:userId
Content-Type: application/json

{
  "username": "newname",
  "bio": "I love gaming",
  "avatarId": 2
}

Response (200): Updated user object
```

---

## 🏆 Score & Leaderboard Endpoints

### Submit Game Score
```
POST /scores
Content-Type: application/json

{
  "gameId": "chess",
  "score": 2500,
  "duration": 1200,
  "difficulty": "hard",
  "opponent": "user456"
}

Response (201):
{
  "id": "score123",
  "userId": "user123",
  "gameId": "chess",
  "score": 2500,
  "timestamp": "2026-12-11T10:30:00Z"
}
```

### Get Global Leaderboard
```
GET /leaderboard?limit=100&offset=0
Response (200):
{
  "leaderboard": [
    {
      "rank": 1,
      "userId": "user456",
      "username": "champion",
      "score": 500000,
      "games": 1000
    },
    ...
  ],
  "total": 50000
}
```

### Get Game-Specific Leaderboard
```
GET /leaderboard/:gameId?limit=50
Response (200):
{
  "game": "chess",
  "leaderboard": [...]
}
```

---

## 👥 Team Endpoints (28 endpoints)

### Create Team
```
POST /teams
Content-Type: application/json

{
  "name": "Dragon Slayers",
  "description": "Competitive gaming team",
  "privacy": "public",
  "avatarId": 5
}

Response (201):
{
  "id": "team123",
  "name": "Dragon Slayers",
  "owner": "user123",
  "createdAt": "2026-12-11T10:30:00Z"
}
```

### Get Teams
```
GET /teams?search=Dragon&limit=20
Response (200):
{
  "teams": [
    {
      "id": "team123",
      "name": "Dragon Slayers",
      "members": 15,
      "wins": 250,
      "rating": 2800
    }
  ]
}
```

### Join Team
```
POST /teams/:teamId/join
Response (200):
{
  "status": "pending",
  "requestId": "req123",
  "sentAt": "2026-12-11T10:30:00Z"
}
```

### Accept Team Invitation
```
POST /teams/:teamId/invitations/:invitationId/accept
Response (200):
{
  "status": "joined",
  "joinedAt": "2026-12-11T10:30:00Z"
}
```

---

## 🎲 Game Session Endpoints (25 endpoints)

### Create Game Session
```
POST /sessions
Content-Type: application/json

{
  "gameId": "chess",
  "mode": "multiplayer",
  "maxPlayers": 2,
  "difficulty": "hard"
}

Response (201):
{
  "id": "session123",
  "gameId": "chess",
  "createdBy": "user123",
  "status": "waiting",
  "players": ["user123"],
  "createdAt": "2026-12-11T10:30:00Z"
}
```

### Join Session
```
POST /sessions/:sessionId/join
Response (200):
{
  "sessionId": "session123",
  "status": "joined",
  "players": ["user123", "user456"],
  "readyToStart": false
}
```

### Get Session Details
```
GET /sessions/:sessionId
Response (200):
{
  "id": "session123",
  "gameId": "chess",
  "status": "active",
  "players": [...],
  "startedAt": "2026-12-11T10:30:00Z"
}
```

### End Session
```
POST /sessions/:sessionId/end
Response (200):
{
  "sessionId": "session123",
  "winner": "user123",
  "scores": {
    "user123": 2500,
    "user456": 2000
  }
}
```

---

## 🎯 Matchmaking Endpoints (15 endpoints)

### Find Match
```
POST /matches/find
Content-Type: application/json

{
  "gameId": "chess",
  "mode": "ranked",
  "skillLevel": "intermediate"
}

Response (200):
{
  "status": "searching",
  "matchId": "match123",
  "estimatedWait": 15
}
```

### Get Match Status
```
GET /matches/:matchId
Response (200):
{
  "id": "match123",
  "status": "found",
  "opponent": {
    "id": "user456",
    "username": "player2",
    "rating": 2500
  },
  "sessionId": "session123"
}
```

### Cancel Match Search
```
POST /matches/:matchId/cancel
Response (200):
{
  "status": "cancelled"
}
```

---

## 💬 Chat Endpoints (12 endpoints)

### Send Message
```
POST /chat/messages
Content-Type: application/json

{
  "channelId": "channel123",
  "message": "Great game!",
  "type": "text"
}

Response (201):
{
  "id": "msg123",
  "channelId": "channel123",
  "userId": "user123",
  "message": "Great game!",
  "timestamp": "2026-12-11T10:30:00Z"
}
```

### Get Chat History
```
GET /chat/channels/:channelId/messages?limit=50&offset=0
Response (200):
{
  "messages": [
    {
      "id": "msg123",
      "userId": "user123",
      "message": "Great game!",
      "timestamp": "2026-12-11T10:30:00Z"
    }
  ],
  "total": 10000
}
```

### Create Channel
```
POST /chat/channels
Content-Type: application/json

{
  "name": "team-chat",
  "type": "team",
  "teamId": "team123"
}

Response (201):
{
  "id": "channel123",
  "name": "team-chat",
  "createdAt": "2026-12-11T10:30:00Z"
}
```

---

## 🏅 Achievement Endpoints (10 endpoints)

### Get Achievements
```
GET /achievements?limit=50
Response (200):
{
  "achievements": [
    {
      "id": "ach001",
      "name": "First Game",
      "description": "Play your first game",
      "rarity": "common",
      "iconUrl": "https://..."
    }
  ]
}
```

### Get User Achievements
```
GET /users/:userId/achievements
Response (200):
{
  "achievements": [
    {
      "id": "ach001",
      "name": "First Game",
      "unlockedAt": "2026-12-11T10:30:00Z",
      "progress": 100
    }
  ]
}
```

### Get Achievement Progress
```
GET /achievements/:achievementId/progress
Response (200):
{
  "id": "ach001",
  "current": 1,
  "target": 10,
  "percentage": 10,
  "unlockedAt": null
}
```

---

## 🎪 Lobby Endpoints (8 endpoints)

### Create Lobby
```
POST /lobbies
Content-Type: application/json

{
  "gameId": "chess",
  "maxPlayers": 2,
  "teamMode": false
}

Response (201):
{
  "id": "lobby123",
  "gameId": "chess",
  "host": "user123",
  "players": ["user123"],
  "status": "waiting"
}
```

### Join Lobby
```
POST /lobbies/:lobbyId/join
Response (200):
{
  "lobbyId": "lobby123",
  "status": "joined",
  "players": ["user123", "user456"]
}
```

### Set Ready Status
```
POST /lobbies/:lobbyId/ready
Response (200):
{
  "lobbyId": "lobby123",
  "ready": true,
  "readyPlayers": 1,
  "totalPlayers": 2
}
```

---

## 🌐 WebSocket Events

### Connection
```javascript
// Connect to WebSocket
const socket = io('https://games.sanjeeviaandi.in', {
  auth: {
    token: 'eyJhbGciOiJIUzI1NiIs...'
  }
});

// Connected event
socket.on('connect', () => {
  console.log('Connected');
});
```

### Team Events
```javascript
// Team created
socket.on('team:created', (data) => {
  // { teamId, name, owner, createdAt }
});

// Player joined team
socket.on('team:player-joined', (data) => {
  // { teamId, userId, username }
});

// New team message
socket.on('team:message', (data) => {
  // { messageId, userId, username, message, timestamp }
});
```

### Game Events
```javascript
// Game session started
socket.on('game:started', (data) => {
  // { sessionId, players, startedAt }
});

// Player moved (position update)
socket.on('game:player-moved', (data) => {
  // { sessionId, userId, position }
});

// Game ended
socket.on('game:ended', (data) => {
  // { sessionId, winner, scores }
});
```

### Chat Events
```javascript
// New message in chat
socket.on('chat:message', (data) => {
  // { messageId, userId, username, message, timestamp }
});

// User typing
socket.on('chat:typing', (data) => {
  // { userId, username, isTyping }
});

// User joined chat
socket.on('chat:user-joined', (data) => {
  // { userId, username }
});
```

### Achievement Events
```javascript
// Achievement unlocked
socket.on('achievement:unlocked', (data) => {
  // { achievementId, name, rarity, unlockedAt }
});

// Achievement progress updated
socket.on('achievement:progress', (data) => {
  // { achievementId, current, target, percentage }
});
```

---

## 🔴 Error Handling

### Error Response Format
```json
{
  "error": {
    "code": "GAME_NOT_FOUND",
    "message": "The requested game does not exist",
    "statusCode": 404,
    "timestamp": "2026-12-11T10:30:00Z"
  }
}
```

### Error Codes

| Code | Status | Description |
|------|--------|-------------|
| NOT_FOUND | 404 | Resource not found |
| UNAUTHORIZED | 401 | Authentication required |
| FORBIDDEN | 403 | Access denied |
| BAD_REQUEST | 400 | Invalid request parameters |
| CONFLICT | 409 | Resource already exists |
| RATE_LIMIT | 429 | Too many requests |
| SERVER_ERROR | 500 | Internal server error |
| SERVICE_UNAVAILABLE | 503 | Service temporarily unavailable |

---

## 📝 Example Requests

### Create Account & Login
```bash
# Register
curl -X POST https://games.sanjeeviaandi.in/api/v1/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "player@example.com",
    "password": "password123",
    "username": "player123"
  }'

# Login
curl -X POST https://games.sanjeeviaandi.in/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "player@example.com",
    "password": "password123"
  }'
```

### Create Team & Play Game
```bash
# Create Team
curl -X POST https://games.sanjeeviaandi.in/api/v1/teams \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Team",
    "description": "Gaming team"
  }'

# Create Game Session
curl -X POST https://games.sanjeeviaandi.in/api/v1/sessions \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "gameId": "chess",
    "mode": "multiplayer"
  }'
```

---

## 🔒 Security Best Practices

1. **Never share your token**: Keep JWT tokens confidential
2. **Use HTTPS**: Always use secure connections
3. **Rotate tokens**: Refresh tokens regularly
4. **Validate input**: Always validate on client side
5. **Handle errors**: Don't expose sensitive data in errors
6. **Rate limit awareness**: Monitor your usage
7. **Report issues**: Report security vulnerabilities responsibly

---

## 📞 Support

For API issues or questions:
- **Email**: api-support@playverse.in
- **GitHub Issues**: https://github.com/acsanjeevi/Onlinegames/issues
- **Discord**: Discord community server

---

**Version**: 3.0.0  
**Last Updated**: 2026-12-11  
**Status**: Production Ready
