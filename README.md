# DevConnect

DevConnect is a microservices-based developer social network built with TypeScript, Node.js, Express, MongoDB, Next.js, and Docker.

## Architecture

### Services

- **auth-service** (`:5001`) - registration, login, and JWT auth
- **profile-service** (`:5002`) - developer profile management
- **post-service** (`:5003`) - feed posts, likes, and comments
- **follow-service** (`:5004`) - follow/unfollow relationships
- **notification-service** (`:5005`) - notification retrieval and read status
- **chat-service** (`:5006`) - Socket.io private messaging and history
- **frontend/devconnect-web** (`:3000`) - Next.js client app

Each service has its own MongoDB database:

- devconnect-auth
- devconnect-profile
- devconnect-post
- devconnect-follow
- devconnect-notifications
- devconnect-chat

## Project Structure

```text
DEV_connect/
├── services/
│   ├── auth-service/
│   ├── profile-service/
│   ├── post-service/
│   ├── follow-service/
│   ├── notification-service/
│   └── chat-service/
├── frontend/
│   └── devconnect-web/
├── docker-compose.yml
├── .env.example
└── README.md
```

## Environment Setup

1. Copy the env template:

```bash
cp .env.example .env
```

2. Update values if needed.

## Run Locally

```bash
docker compose up --build
```

## Core APIs

### Auth Service
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Profile Service
- `POST /api/profile`
- `GET /api/profile/me`
- `GET /api/profile/:userId`

### Post Service
- `POST /api/posts`
- `GET /api/posts`
- `DELETE /api/posts/:id`
- `POST /api/posts/:id/like`
- `POST /api/posts/:id/comment`

### Follow Service
- `POST /api/follow/:userId`
- `DELETE /api/follow/:userId`
- `GET /api/follow/:userId/followers`
- `GET /api/follow/:userId/following`

### Notification Service
- `GET /api/notifications`
- `GET /api/notifications/unread`
- `PATCH /api/notifications/:id/read`

### Chat Service
- `GET /api/chat/history/:peerId`
- Socket.io events: `join`, `private-message`

## Frontend Pages

- Home (`/`)
- Login (`/login`)
- Register (`/register`)
- Profile (`/profile`)
- Edit Profile (`/profile/edit`)
- Developer Feed (`/feed`)
- Notifications (`/notifications`)
- Chat (`/chat`)

## Notes

- JWT is expected in `Authorization: Bearer <token>`.
- Axios interceptor in frontend auto-attaches token from local storage.
- Structure is ready for future Kubernetes manifests and service discovery.
