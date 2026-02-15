# AllDreamers Sales - Production Deployment Guide

## 🚀 Production Readiness Checklist

### ✅ Completed Improvements

#### Security Enhancements
- [x] Fixed JWT secret key configuration (now uses environment variables)
- [x] Removed hardcoded database credentials
- [x] Improved password hashing (BCrypt with strength 12)
- [x] Added CORS configuration via environment variables
- [x] Disabled Swagger in production by default
- [x] Added security headers in Nginx
- [x] Implemented proper JWT token validation

#### Database & Persistence
- [x] Added Flyway database migration support
- [x] Created initial schema migration (V1__Initial_Schema.sql)
- [x] Changed from `ddl-auto=update` to `validate` in production
- [x] Added connection pool configuration
- [x] Added proper indexes for performance

#### Monitoring & Observability
- [x] Added Spring Boot Actuator for health checks
- [x] Configured health endpoints
- [x] Added Docker health checks
- [x] Improved logging configuration

#### DevOps & Deployment
- [x] Created production-ready Dockerfiles
- [x] Added docker-compose.yml for full stack deployment
- [x] Added .dockerignore files
- [x] Updated to latest stable Spring Boot version (3.4.1)
- [x] Added Nginx reverse proxy configuration

## 📋 Pre-Deployment Requirements

### 1. Environment Variables

Create a `.env` file based on `.env.docker`:

```bash
# Required - Must change in production
JWT_SECRET=your-very-secure-jwt-secret-key-at-least-32-characters-long
DB_PASSWORD=your_secure_database_password

# Recommended - Change for production
DB_NAME=alldreamers_db
DB_USER=alldreamers_user
CORS_ALLOWED_ORIGINS=https://yourdomain.com

# Optional
JWT_EXPIRATION=86400000  # 24 hours in milliseconds
SWAGGER_ENABLED=false
```

### 2. SSL/TLS Certificates

For production, you need SSL certificates:

1. **Using Let's Encrypt (Recommended)**:
   ```bash
   # Install certbot
   sudo apt install certbot python3-certbot-nginx
   
   # Obtain certificate
   sudo certbot --nginx -d yourdomain.com
   ```

2. **Update Nginx Configuration**:
   - Modify `nginx.conf` to listen on port 443
   - Add SSL certificate paths
   - Enable HTTPS redirect

3. **Backend SSL (Optional)**:
   ```bash
   # Set in .env
   SSL_ENABLED=true
   SSL_KEYSTORE=/path/to/keystore.p12
   SSL_KEYSTORE_PASSWORD=your_keystore_password
   ```

## 🚀 Deployment Options

### Option 1: Docker Compose (Recommended)

```bash
# 1. Copy and configure environment
cp .env.docker .env
nano .env  # Edit with your values

# 2. Build and start services
docker-compose up -d

# 3. Check logs
docker-compose logs -f

# 4. Check health
curl http://localhost:8080/actuator/health
curl http://localhost:80/
```

### Option 2: Manual Deployment

#### Backend Deployment

```bash
cd backend

# 1. Set environment variables
export DB_URL="jdbc:postgresql://your-db-host:5432/alldreamers_db"
export DB_USER="alldreamers_user"
export DB_PASSWORD="your_password"
export JWT_SECRET="your-jwt-secret-at-least-32-chars"
export SPRING_PROFILES_ACTIVE=prod

# 2. Build
./gradlew bootJar

# 3. Run
java -jar build/libs/*.jar
```

#### Frontend Deployment

```bash
# 1. Create production environment file
echo "VITE_API_BASE_URL=https://api.yourdomain.com/api/v1" > .env.production

# 2. Build
npm install
npm run build

# 3. Deploy dist/ folder to your web server
# Copy dist/* to /var/www/html/ or use Nginx
```

### Option 3: Cloud Platform Deployment

#### AWS Elastic Beanstalk
```bash
# 1. Install EB CLI
pip install awsebcli

# 2. Initialize
eb init

# 3. Create environment
eb create production-env

# 4. Deploy
eb deploy
```

#### Azure App Service
```bash
# 1. Create resource group
az group create --name alldreamers-rg --location eastus

# 2. Create App Service plan
az appservice plan create --name alldreamers-plan --resource-group alldreamers-rg

# 3. Deploy backend
az webapp create --name alldreamers-api --plan alldreamers-plan --resource-group alldreamers-rg
az webapp deployment source config-zip --resource-group alldreamers-rg --name alldreamers-api --src backend.zip
```

## 🔧 Post-Deployment Configuration

### 1. Database Initialization

The first time the application starts, Flyway will run migrations automatically:

```bash
# Check migration status
docker-compose exec backend ./gradlew flywayInfo

# If needed, repair migration
docker-compose exec backend ./gradlew flywayRepair
```

### 2. Create Admin User

Connect to PostgreSQL and create an admin:

```sql
INSERT INTO users (id, email, password_hash)
VALUES (gen_random_uuid(), 'admin@alldreamers.com', '$2a$12$your_hashed_password');

INSERT INTO user_roles (user_id, roles)
VALUES ((SELECT id FROM users WHERE email = 'admin@alldreamers.com'), 'ADMIN');
```

### 3. Monitoring Setup

Access health endpoints:
- Health Check: `http://your-domain/actuator/health`
- Metrics: `http://your-domain/actuator/metrics`

### 4. Backup Strategy

Set up automated backups:

```bash
# PostgreSQL backup script
pg_dump -h localhost -U alldreamers_user alldreamers_db > backup_$(date +%Y%m%d).sql

# Create cron job for daily backups
0 2 * * * /path/to/backup-script.sh
```

## 🔒 Security Recommendations

### Production Secrets Management

**DO NOT** commit secrets to Git. Use one of:

1. **Environment Variables** (Current approach)
2. **AWS Secrets Manager**
3. **Azure Key Vault**
4. **HashiCorp Vault**

### Rate Limiting

Consider adding rate limiting using:
- Nginx limit_req module
- Spring Cloud Gateway
- Kong API Gateway

### Database Security

1. Use SSL for database connections:
   ```properties
   spring.datasource.url=jdbc:postgresql://host:5432/db?ssl=true&sslmode=require
   ```

2. Restrict database access by IP
3. Use read-only database users where applicable

## 📊 Monitoring & Logging

### Application Logs

Logs are written to stdout. Capture them:

```bash
# Docker logs
docker-compose logs -f backend

# Production - Use log aggregation
# - ELK Stack (Elasticsearch, Logstash, Kibana)
# - AWS CloudWatch
# - Azure Application Insights
```

### Metrics

Spring Boot Actuator exposes metrics at `/actuator/metrics`

Integrate with:
- Prometheus
- Grafana
- Datadog
- New Relic

## 🔄 CI/CD Pipeline

Example GitHub Actions workflow:

```yaml
name: Deploy Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build Docker images
        run: docker-compose build
      - name: Push to registry
        run: |
          docker tag alldreamers-backend registry.example.com/alldreamers-backend
          docker push registry.example.com/alldreamers-backend
```

## 🐛 Troubleshooting

### Issue: Application won't start

```bash
# Check logs
docker-compose logs backend

# Common causes:
# 1. Database not ready - wait for postgres health check
# 2. Wrong environment variables
# 3. Migration failures
```

### Issue: JWT token errors

```bash
# Ensure JWT_SECRET is at least 32 characters
# Check it's set correctly:
docker-compose exec backend env | grep JWT_SECRET
```

### Issue: CORS errors

```bash
# Check CORS configuration
# Update CORS_ALLOWED_ORIGINS in .env to include your frontend domain
```

## 📞 Support

For issues:
1. Check application logs
2. Review this deployment guide
3. Check health endpoints
4. Review database migration status

## 🔄 Update Procedure

```bash
# 1. Pull latest changes
git pull origin main

# 2. Rebuild containers
docker-compose build

# 3. Stop old containers
docker-compose down

# 4. Start new containers
docker-compose up -d

# 5. Verify deployment
curl http://localhost:8080/actuator/health
```

## ⚠️ Remaining Tasks

Before going to production, complete these:

1. [ ] Implement remaining TODO services (OrderService, PaymentService, etc.)
2. [ ] Add input validation on all API endpoints
3. [ ] Implement proper error handling with custom error responses
4. [ ] Add API rate limiting
5. [ ] Set up production database with proper backups
6. [ ] Configure CDN for static assets
7. [ ] Implement file upload for product images (use cloud storage)
8. [ ] Add email notification service
9. [ ] Implement payment gateway integration
10. [ ] Add comprehensive API testing
11. [ ] Set up production monitoring and alerting
12. [ ] Create admin panel for system management
13. [ ] Implement data retention policies
14. [ ] Add GDPR compliance features if applicable
15. [ ] Perform security audit and penetration testing

## 📄 License

Copyright © 2026 AllDreamers
