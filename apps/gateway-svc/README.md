# Gateway Service

API Gateway for the Low Budget Twitter Ripoff microservices architecture.

## Features

- **JWT Authentication**: Validates JWT tokens and extracts user context
- **Request ID Generation**: Generates unique request IDs for distributed tracing
- **Microservice Routing**: Routes requests to appropriate microservices
- **Header Injection**: Adds user context headers to protected endpoints
- **Error Handling**: Forwards errors from microservices with proper status codes

## API Endpoints

### Public Endpoints (No Authentication Required)

- `POST /users/register` - User registration
- `POST /users/login` - User login
- `GET /health` - Health check

### Protected Endpoints (Authentication Required)

- `GET /users/profile` - Get current user profile
- `GET /users/:id` - Get user by ID
- `POST /users/:id/follow` - Follow a user
- `DELETE /users/:id/follow` - Unfollow a user

#### Tweet Endpoints
- `POST /tweets` - Create a new tweet
- `GET /tweets/:id` - Get tweet by ID
- `DELETE /tweets/:id` - Delete a tweet
- `GET /tweets` - Get tweets with query parameters

#### Feed Endpoints
- `GET /feed` - Get user's feed

## Environment Variables

Required environment variables:

```bash
# JWT Configuration
JWT_SECRET=your-jwt-secret-key

# Microservice URLs
USER_SERVICE_URL=http://localhost:3001
TWEET_SERVICE_URL=http://localhost:3002
FEED_SERVICE_URL=http://localhost:3003

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
CORS_METHODS=GET,HEAD,PUT,PATCH,POST,DELETE
CORS_CREDENTIALS=true

# Server Configuration
PORT=3000
```

## Authentication

The gateway service validates JWT tokens that contain:

```typescript
interface JwtPayload {
  sub: number;        // User ID
  username: string;   // Username
  email: string;      // User email
  sessionId: string;  // Session ID
  iat?: number;       // Issued at
  exp?: number;       // Expires at
}
```

For protected endpoints, include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Request Headers Added by Gateway

For authenticated requests, the gateway adds these headers when forwarding to microservices:

- `x-request-id`: Unique request ID for tracing
- `x-user-id`: User ID from JWT payload
- `x-username`: Username from JWT payload
- `x-session-id`: Session ID from JWT payload

## Error Handling

The gateway forwards errors from microservices maintaining the original status codes and error messages. Common error responses:

- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Valid token but insufficient permissions
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Service unavailable

## Development

Start the gateway service in development mode:

```bash
npm run start:gateway-svc:dev
```

Build the gateway service:

```bash
npm run build:gateway-svc
```
