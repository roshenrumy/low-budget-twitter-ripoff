.DEFAULT_GOAL := help

encrypt-secrets:
	@echo "Encrypting secret files"

	@ sops --encrypt k8s/base/resources/db/secret.yml > k8s/base/resources/db/secret.enc.yml
	@ sops --encrypt k8s/base/resources/db-setup/user-svc-db-secret.yml > k8s/base/resources/db-setup/user-svc-db-secret.enc.yml
	@ sops --encrypt k8s/base/resources/db-setup/tweet-svc-db-secret.yml > k8s/base/resources/db-setup/tweet-svc-db-secret.enc.yml
	@ sops --encrypt k8s/base/resources/db-setup/feed-svc-db-secret.yml > k8s/base/resources/db-setup/feed-svc-db-secret.enc.yml
	@ sops --encrypt k8s/base/resources/shared/secret.yml > k8s/base/resources/shared/secret.enc.yml

	@echo "Secret files encrypted successfully."


decrypt-secrets:
	@echo "Decrypting secret files"

	@sops -d k8s/base/resources/db/secret.enc.yml > k8s/base/resources/db/secret.yml
	@sops -d k8s/base/resources/db-setup/user-svc-db-secret.enc.yml > k8s/base/resources/db-setup/user-svc-db-secret.yml
	@sops -d k8s/base/resources/db-setup/tweet-svc-db-secret.enc.yml > k8s/base/resources/db-setup/tweet-svc-db-secret.yml
	@sops -d k8s/base/resources/db-setup/feed-svc-db-secret.enc.yml > k8s/base/resources/db-setup/feed-svc-db-secret.yml
	@sops -d k8s/base/resources/shared/secret.enc.yml > k8s/base/resources/shared/secret.yml

	@echo "Secret files decrypted successfully."

setup-base:
	@echo "Setting up the environment..."

	@kubectl apply -k k8s/base/resources/namespace

	@echo "Environment setup complete."

setup-db:
	@echo "Setting up the database..."

	@kubectl apply -k k8s/base/resources/db

	@sleep 5
	
	@kubectl wait --for=condition=ready pod -l app=postgres -n low-budget-twitter-ripoff --timeout=60s
	
	@kubectl apply -k k8s/base/resources/db-setup

	@kubectl wait --for=condition=complete job/user-svc-db-setup-job -n low-budget-twitter-ripoff --timeout=60s
	@kubectl wait --for=condition=complete job/tweet-svc-db-setup-job -n low-budget-twitter-ripoff --timeout=60s
	@kubectl wait --for=condition=complete job/feed-svc-db-setup-job -n low-budget-twitter-ripoff --timeout=60s

	@echo "Database setup complete."

build-db-migration-images:
	@echo "Building database migration Docker images..."
	
	@eval $$(minikube -p minikube docker-env); docker build -t roshenrumy/user-svc-migrations:latest -f docker/UserSvcDockerfileMigrations .
	@eval $$(minikube -p minikube docker-env); docker build -t roshenrumy/tweet-svc-migrations:latest -f docker/TweetSvcDockerfileMigrations .
	@eval $$(minikube -p minikube docker-env); docker build -t roshenrumy/feed-svc-migrations:latest -f docker/FeedSvcDockerfileMigrations .

	@echo "Database migration Docker images built successfully."

run-db-migrations:
	@echo "Running database migrations..."

	@kubectl apply -k k8s/base/resources/db-migrations

	@kubectl wait --for=condition=complete job/user-svc-migration-job -n low-budget-twitter-ripoff --timeout=300s
	@kubectl wait --for=condition=complete job/tweet-svc-migration-job -n low-budget-twitter-ripoff --timeout=300s
	@kubectl wait --for=condition=complete job/feed-svc-migration-job -n low-budget-twitter-ripoff --timeout=300s

	@echo "Migrations ran successfully."

port-forward-db:
	@echo "Port forwarding user-svc..."
	@kubectl port-forward svc/postgres-service 5433:5432 -n low-budget-twitter-ripoff

clean-db:
	@echo "Cleaning up the database..."

	@kubectl delete -k k8s/base/resources/db-setup
	@kubectl delete -k k8s/base/resources/db
	@kubectl delete -k k8s/base/resources/db-migrations

	@kubectl wait --for=delete pod -l app=postgres -n low-budget-twitter-ripoff --timeout=60s

	@echo "Database cleaned up successfully."

remove-db-migrations-images:
	@echo "Removing database migration Docker images..."

	@eval $$(minikube -p minikube docker-env); docker rmi roshenrumy/user-svc-migrations:latest || true
	@eval $$(minikube -p minikube docker-env); docker rmi roshenrumy/tweet-svc-migrations:latest || true
	@eval $$(minikube -p minikube docker-env); docker rmi roshenrumy/feed-svc-migrations:latest || true

	@echo "Database migration Docker images removed successfully."

setup-redis:
	@echo "Setting up redis..."

	@kubectl apply -k k8s/base/resources/redis
	@kubectl wait --for=condition=ready pod -l app=redis -n low-budget-twitter-ripoff --timeout=60s

	@echo "redis setup complete."

port-forward-redis:
	@echo "Port forwarding redis-svc..."

	@kubectl port-forward svc/redis-service 6379:6379 -n low-budget-twitter-ripoff

clean-redis:
	@echo "Cleaning up the database..."

	@kubectl delete -k k8s/base/resources/redis

	@kubectl wait --for=delete pod -l app=redis -n low-budget-twitter-ripoff --timeout=60s

	@echo "redis cleaned up successfully."

setup-auxillary:
	@echo "Setting up auxiliary services..."

	@make setup-db
	@make run-db-migrations
	@make setup-redis

	@echo "Auxiliary services setup complete."

load-shared:
	@echo "Deploying shared resources..."
	@kubectl apply -k k8s/base/resources/shared
	@echo "Shared resources deployed successfully."

build-user-svc-image:
	@echo "Building user-svc Docker image..."

	@eval $$(minikube -p minikube docker-env); docker build -t roshenrumy/user-svc:latest -f docker/UserSvcDockerfile .
	
	@echo "User-svc Docker image built successfully."

deploy-user-svc:
	@echo "Deploying user-svc to Kubernetes..."

	@kubectl apply -k k8s/base/resources/user-svc
	@sleep 5

	@kubectl wait --for=condition=ready pod -l app=user-svc -n low-budget-twitter-ripoff --timeout=60s
	
	@echo "user-svc deployed successfully."

port-forward-user-svc:
	@echo "Port forwarding user-svc..."

	@kubectl port-forward svc/user-svc-service 8081:8081 -n low-budget-twitter-ripoff

clean-user-svc:
	@echo "Cleaning up user-svc..."

	@kubectl delete -k k8s/base/resources/user-svc
	@kubectl wait --for=delete pod -l app=user-svc -n low-budget-twitter-ripoff --timeout=60s
	
	@echo "user-svc cleaned up successfully."

remove-user-svc-image:
	@echo "Removing user-svc Docker image..."
	@eval $$(minikube -p minikube docker-env); docker rmi user-svc:latest || true
	@echo "user-svc Docker image removed successfully."

build-tweet-svc-image:
	@echo "Building tweet-svc Docker image..."

	@eval $$(minikube -p minikube docker-env); docker build -t roshenrumy/tweet-svc:latest -f docker/TweetSvcDockerfile .
	
	@echo "Tweet-svc Docker image built successfully."

deploy-tweet-svc:
	@echo "Deploying tweet-svc to Kubernetes..."
	
	@kubectl apply -k k8s/base/resources/tweet-svc
	@kubectl wait --for=condition=ready pod -l app=tweet-svc -n low-budget-twitter-ripoff --timeout=60s
	
	@echo "tweet-svc deployed successfully."

port-forward-tweet-svc:
	@echo "Port forwarding tweet-svc..."
	
	@kubectl port-forward svc/tweet-svc-service 8082:8082 -n low-budget-twitter-ripoff

clean-tweet-svc:
	@echo "Cleaning up tweet-svc..."
	
	@kubectl delete -k k8s/base/resources/tweet-svc
	@kubectl wait --for=delete pod -l app=tweet-svc -n low-budget-twitter-ripoff --timeout=60s

	@echo "tweet-svc cleaned up successfully."

remove-tweet-svc-image:
	@echo "Removing tweet-svc Docker image..."

	@eval $$(minikube -p minikube docker-env); docker rmi tweet-svc:latest || true
	
	@echo "tweet-svc Docker image removed successfully."

build-feed-svc-image:
	@echo "Building feed-svc Docker image..."
	
	@eval $$(minikube -p minikube docker-env); docker build -t roshenrumy/feed-svc:latest -f docker/FeedSvcDockerfile .
	
	@echo "Feed-svc Docker image built successfully."

deploy-feed-svc:
	@echo "Deploying feed-svc to Kubernetes..."
	
	@kubectl apply -k k8s/base/resources/feed-svc
	
	@kubectl wait --for=condition=ready pod -l app=feed-svc -n low-budget-twitter-ripoff --timeout=60s
	
	@echo "feed-svc deployed successfully."


port-forward-feed-svc:
	@echo "Port forwarding feed-svc..."
	
	@kubectl port-forward svc/feed-svc-service 8083:8083 -n low-budget-twitter-ripoff

clean-feed-svc:
	@echo "Cleaning up feed-svc..."
	
	@kubectl delete -k k8s/base/resources/feed-svc
	@kubectl wait --for=delete pod -l app=feed-svc -n low-budget-twitter-ripoff --timeout=60s
	
	@echo "feed-svc cleaned up successfully."

remove-feed-svc-image:
	@echo "Removing feed-svc Docker image..."
	
	@eval $$(minikube -p minikube docker-env); docker rmi feed-svc:latest || true
	
	@echo "feed-svc Docker image removed successfully."

build-gateway-svc-image:
	@echo "Building gateway-svc Docker image..."
	
	@eval $$(minikube -p minikube docker-env); docker build -t roshenrumy/gateway-svc:latest -f docker/GatewaySvcDockerfile .
	
	@echo "Gateway-svc Docker image built successfully."

deploy-gateway-svc:
	@echo "Deploying gateway-svc to Kubernetes..."
	
	@kubectl apply -k k8s/base/resources/gateway-svc

	@kubectl wait --for=condition=ready pod -l app=gateway-svc -n low-budget-twitter-ripoff --timeout=60s
	
	@echo "gateway-svc deployed successfully."

port-forward-gateway-svc:
	@echo "Port forwarding gateway-svc..."
	
	@kubectl port-forward svc/gateway-svc-service 8080:8080 -n low-budget-twitter-ripoff

clean-gateway-svc:
	@echo "Cleaning up gateway-svc..."
	
	@kubectl delete -k k8s/base/resources/gateway-svc
	@kubectl wait --for=delete pod -l app=gateway-svc -n low-budget-twitter-ripoff --timeout=60s
	
	@echo "gateway-svc cleaned up successfully."

remove-gateway-svc-image:
	@echo "Removing gateway-svc Docker image..."
	
	@eval $$(minikube -p minikube docker-env); docker rmi roshenrumy/gateway-svc:latest || true
	
	@echo "gateway-svc Docker image removed successfully."

build-all-svc-images:
	@echo "Building all service Docker images..."

	@make build-user-svc-image
	@make build-tweet-svc-image
	@make build-feed-svc-image
	@make build-gateway-svc-image

	@echo "All service Docker images built successfully."

deploy-all-svcs:
	@make load-shared
	@make deploy-user-svc
	@make deploy-tweet-svc
	@make deploy-feed-svc
	@make deploy-gateway-svc

clean-all-svcs:
	@echo "Cleaning up all services..."
	
	@make clean-user-svc
	@make clean-tweet-svc
	@make clean-feed-svc
	@make clean-gateway-svc
	
	@kubectl wait --for=delete pod -l app=user-svc -n low-budget-twitter-ripoff --timeout=60s
	@kubectl wait --for=delete pod -l app=tweet-svc -n low-budget-twitter-ripoff --timeout=60s
	@kubectl wait --for=delete pod -l app=feed-svc -n low-budget-twitter-ripoff --timeout=60s
	@kubectl wait --for=delete pod -l app=gateway-svc -n low-budget-twitter-ripoff --timeout=60s
	
	@echo "All services cleaned up successfully."

remove-all-svcs-images:
	@echo "Removing all service Docker images..."
	
	@make remove-user-svc-image
	@make remove-tweet-svc-image
	@make remove-feed-svc-image
	@make remove-gateway-svc-image
	
	@echo "All service Docker images removed successfully."


nuke-from-orbit:
	@echo "Nuking everything from orbit..."
	
	@kubectl delete namespace low-budget-twitter-ripoff || true
	@kubectl delete pv postgres-persistent-volume
	@kubectl delete pv redis-persistent-volume
	
	@echo "All resources deleted."


## =================================================================================================
## HELP
## =================================================================================================

help:
	@echo "Low Budget Twitter Ripoff - Make Commands"
	@echo ""
	@echo "Environment Setup:"
	@echo "  decrypt-secrets              - Decrypt secret files"
	@echo "  setup-base                   - Ceate namespace"
	@echo "  setup-auxillary              - Set up all auxiliary services (DB, Redis)"
	@echo "  nuke-from-orbit              - Delete all resources"
	@echo ""
	@echo "Database Commands:"
	@echo "  setup-db                     - Deploy PostgreSQL database"
	@echo "  build-db-migration-images    - Build database migration Docker images (for minikube)"
	@echo "  run-db-migrations            - Run database migrations for all services"
	@echo "  port-forward-db              - Forward local port to database"
	@echo "  clean-db                     - Remove database resources"
	@echo "  remove-db-migrations-images  - Remove database migration Docker images (for minikube)"
	@echo ""
	@echo "Redis Commands:"
	@echo "  setup-redis                  - Deploy Redis instance"
	@echo "  port-forward-redis           - Forward local port to Redis"
	@echo "  clean-redis                  - Remove Redis resources"
	@echo ""
	@echo "Service Commands:"
	@echo "  build-all-svc-images         - Build all service Docker images (for minikube)"
	@echo "  clean-all-svcs               - Remove all service resources"
	@echo "  remove-all-svcs-images       - Remove all service Docker images (for minikube)"
	@echo ""
	@echo "User Service:"
	@echo "  build-user-svc-image         - Build user service image (for minikube)"
	@echo "  deploy-user-svc              - Deploy user service"
	@echo "  port-forward-user-svc        - Forward local port to user service"
	@echo "  clean-user-svc               - Remove user service resources"
	@echo "  remove-user-svc-image        - Remove user service Docker image (for minikube)"
	@echo ""
	@echo "Tweet Service:"
	@echo "  build-tweet-svc-image        - Build tweet service image (for minikube)"
	@echo "  deploy-tweet-svc             - Deploy tweet service"
	@echo "  port-forward-tweet-svc       - Forward local port to tweet service"
	@echo "  clean-tweet-svc              - Remove tweet service resources"
	@echo "  remove-tweet-svc-image       - Remove tweet service Docker image (for minikube)"
	@echo ""
	@echo "Feed Service:"
	@echo "  build-feed-svc-image         - Build feed service image (for minikube)"
	@echo "  deploy-feed-svc              - Deploy feed service"
	@echo "  port-forward-feed-svc        - Forward local port to feed service"
	@echo "  clean-feed-svc               - Remove feed service resources"
	@echo "  remove-feed-svc-image        - Remove feed service Docker image (for minikube)"
	@echo ""
	@echo "Gateway Service:"
	@echo "  build-gateway-svc-image      - Build gateway service image (for minikube)"
	@echo "  deploy-gateway-svc           - Deploy gateway service"
	@echo "  port-forward-gateway-svc     - Forward local port to gateway service"
	@echo "  clean-gateway-svc            - Remove gateway service resources"
	@echo "  remove-gateway-svc-image     - Remove gateway service Docker image (for minikube)"