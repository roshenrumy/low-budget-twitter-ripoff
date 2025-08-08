# Low Budget Twitter Ripoff

A microservices-based Twitter clone built with NestJS, featuring user management, tweet posting, and feed generation. This application demonstrates a scalable architecture with independent services for different functionalities.

## Architecture

The application consists of four main microservices:

- **Gateway Service** - API Gateway handling authentication and routing
- **User Service** - User registration, authentication, and profile management  
- **Tweet Service** - Tweet creation, editing, and retrieval
- **Feed Service** - Timeline generation and tweet feeds

## Tech Stack

- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL with TypeORM
- **Cache**: Redis
- **Message Queue**: Redis for inter-service communication
- **Authentication**: JWT with Passport
- **Container**: Docker
- **Orchestration**: Kubernetes
- **Secret Management**: SOPS (Secrets OPerationS)
- **Infrastructure**: Terraform (EKS)

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Docker
- Kubernetes (minikube for local development)
- SOPS for secret management
- Age encryption tool (for SOPS)

## Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd low-budget-twitter-ripoff
   ```

2. **Install dependencies**

   ```bash
   npm i --from-lock-file
   ```

3. **Set up SOPS for secret management**

   - Install SOPS: `brew install sops` (macOS) or [download from releases](https://github.com/mozilla/sops/releases)
   - Install Age: `brew install age` (macOS)
   - Set XDG_CONFIG_HOME and generate Age key: `export XDG_CONFIG_HOME=. && age-keygen -o sops/age/keys.txt`
   - Configure SOPS with your Age key

4. **Decrypt secrets**

   ```bash
   make decrypt-secrets
   ```

## Development

### Local Development Setup

Before running individual services, set up the local environment with Kubernetes:

1. **Setup base environment (creates namespace)**

   ```bash
   make setup-base
   ```

   Creates the Kubernetes namespace for the application.

2. **Build database migration images and load to minikube**

   ```bash
   make build-db-migration-images
   ```

   Builds Docker images for database migrations and loads them into minikube's Docker environment.

3. **Setup auxiliary services (PostgreSQL, databases, users, migrations, Redis)**

   ```bash
   make setup-auxillary
   ```

   Deploys PostgreSQL, creates databases and users, runs database migrations, and deploys Redis.

4. **Build service images and load to minikube**

   ```bash
   make build-all-svc-images
   ```

   Builds Docker images for all microservices (user-svc, tweet-svc, feed-svc, gateway-svc) and loads them into minikube.

5. **Deploy all services**

   ```bash
   make deploy-all-svcs
   ```

   Deploys all microservices to the Kubernetes cluster.

### Running Services in Development Mode

After the initial setup, you can run individual services in development mode:

```bash
# Gateway Service
npm run start:gateway-svc:dev

# User Service  
npm run start:user-svc:dev

# Tweet Service
npm run start:tweet-svc:dev

# Feed Service
npm run start:feed-svc:dev
```

### Database Migrations

Run database migrations for each service:

```bash
npm run migration:run:user
npm run migration:run:tweet
npm run migration:run:feed
```

### Manual Deployment to AWS EKS

For deploying to AWS EKS (without building images locally):

1. **Setup base environment (creates namespace)**

   ```bash
   make setup-base
   ```

   Creates the Kubernetes namespace for the application.

2. **Setup auxiliary services (PostgreSQL, databases, users, migrations, Redis)**

   ```bash
   make setup-auxillary
   ```

   Deploys PostgreSQL, creates databases and users, runs database migrations, and deploys Redis.

3. **Deploy all services**

   ```bash
   make deploy-all-svcs
   ```

   Deploys all microservices to the Kubernetes cluster using pre-built images from the container registry.

4. **Port forward services for local access (optional)**

   ```bash
   # In separate terminals
   make port-forward-gateway-svc
   make port-forward-user-svc
   make port-forward-tweet-svc
   make port-forward-feed-svc
   ```

**Note**: For EKS deployment, ensure your kubectl context is configured for the target EKS cluster and you have the necessary AWS permissions.

## Kubernetes Deployment

This project includes a comprehensive Makefile for Kubernetes deployment management.

### Available Make Commands

View all available commands:

```bash
make help
```

### Quick Start with Kubernetes

1. **Setup base environment**

   ```bash
   make setup-base
   ```

2. **Setup database and Redis**

   ```bash
   make setup-db
   make setup-redis
   ```

3. **Build and run database migrations**

   ```bash
   make build-db-migration-images
   make run-db-migrations
   ```

4. **Deploy all services**

   ```bash
   make build-all-svc-images
   make deploy-user-svc
   make deploy-tweet-svc
   make deploy-feed-svc
   make deploy-gateway-svc
   ```

5. **Port forward services for local access**

   ```bash
   # In separate terminals
   make port-forward-gateway-svc
   make port-forward-user-svc
   make port-forward-tweet-svc
   make port-forward-feed-svc
   ```

### Secret Management with SOPS

This project uses SOPS (Secrets OPerationS) for encrypting Kubernetes secrets:

- **Encrypt secrets**: `make encrypt-secrets`
- **Decrypt secrets**: `make decrypt-secrets`

Make sure to configure SOPS with your encryption key before using these commands.

## API Endpoints

The Gateway Service exposes the following main endpoints:

- `POST /auth/register` - User registration
- `POST /auth/login` - User authentication
- `GET /users/profile` - Get user profile
- `POST /tweets` - Create a tweet
- `GET /tweets` - Get all tweets
- `GET /feed` - Get personalized feed

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Infrastructure

The `infra/` directory contains Terraform configurations for AWS EKS deployment.

## CI/CD

### GitHub Actions

This repository includes a GitHub Actions workflow that automatically builds and pushes Docker images to DockerHub when commits are pushed to the main branch.

#### Required Secrets

Set up the following secrets in your GitHub repository settings:

- `DOCKERHUB_USERNAME` - Your DockerHub username
- `DOCKERHUB_TOKEN` - Your DockerHub access token

#### Images Built

The workflow builds and pushes the following Docker images:

- `user-svc` - User service
- `tweet-svc` - Tweet service  
- `feed-svc` - Feed service
- `gateway-svc` - Gateway service
- `user-svc-migrations` - User service database migrations
- `tweet-svc-migrations` - Tweet service database migrations
- `feed-svc-migrations` - Feed service database migrations

Images are tagged with:

- `latest` (for main branch)

## Cleanup

### Complete Environment Cleanup

Remove all Kubernetes resources:

```bash
make clean-all-svcs
make clean-redis
make clean-db
```

### Detailed Cleanup Commands

#### Service Cleanup

Remove individual services:

```bash
# Clean individual services
make clean-user-svc       # Removes user service deployment and resources
make clean-tweet-svc      # Removes tweet service deployment and resources
make clean-feed-svc       # Removes feed service deployment and resources
make clean-gateway-svc    # Removes gateway service deployment and resources

# Clean all services at once
make clean-all-svcs       # Removes all microservice deployments and resources
```

#### Infrastructure Cleanup

```bash
# Clean Redis
make clean-redis          # Removes Redis deployment and services

# Clean database
make clean-db             # Removes PostgreSQL deployment, services, and PVCs
```

#### Docker Image Cleanup (Minikube)

Remove Docker images from minikube's Docker environment:

```bash
# Remove individual service images
make remove-user-svc-image      # Removes user service Docker image from minikube
make remove-tweet-svc-image     # Removes tweet service Docker image from minikube
make remove-feed-svc-image      # Removes feed service Docker image from minikube
make remove-gateway-svc-image   # Removes gateway service Docker image from minikube

# Remove migration images
make remove-db-migrations-images # Removes all database migration Docker images

# Remove all service images at once
make remove-all-svcs-images     # Removes all service Docker images from minikube
```

#### Nuclear Option 🚀

For a complete reset:

```bash
# This will remove everything including the namespace
make nuke-from-orbit
```

#### Cleanup Order

For a systematic cleanup, follow this order:

1. **Services**: `make clean-all-svcs`
2. **Infrastructure**: `make clean-redis && make clean-db`
3. **Images**: `make remove-all-svcs-images && make remove-db-migrations-images`
4. **Complete Reset**: `make nuke-from-orbit` (if needed)

## License

This project is licensed under the UNLICENSED license.
