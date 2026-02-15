# Setup Guide - Separated Architecture

## ✅ Completed Steps

1. ✅ Separated frontend and backend into distinct folders
2. ✅ Implemented backend anti-debugging (Java/Spring Boot)
3. ✅ Implemented frontend anti-debugging (React/JS)
4. ✅ Created comprehensive documentation
5. ✅ Updated Docker configuration for new structure

## 📁 New Structure Benefits

### Before (Monolithic):
```
alldreamers-sales-frontend/
├── backend/        # Mixed together
├── src/            # Mixed together
└── ...
```

### After (Separated):
```
alldreamers-sales-platform/
├── frontend/       # Clean frontend project
├── backend/        # Clean backend project
├── deployment/     # All deployment configs
└── docs/          # Centralized documentation
```

## 🚀 Getting Started

### 1. Frontend Setup
```bash
cd frontend
npm install
npm run dev          # Development
npm run build        # Production
```

### 2. Backend Setup
```bash
cd backend
./gradlew bootRun    # Development
./gradlew bootJar    # Production
```

### 3. Full Stack Docker
```bash
cd deployment
cp .env.docker .env
# Edit .env with secure values
docker-compose up -d
```

## 🛡️ Anti-Debugging Features

### Backend Protection
- **File**: `backend/src/main/java/com/alldreamers/backend/security/AntiDebugger.java`
- **Detects**: JVM debuggers, debug ports, agents, timing attacks
- **Action**: Logs + shuts down in production

### Frontend Protection
- **File**: `frontend/src/utils/antiDebug.js`
- **Detects**: DevTools, console access, keyboard shortcuts
- **Action**: Warns 3 times, then blocks access

### Activation
- **Backend**: Only in `spring.profiles.active=prod`
- **Frontend**: Only in production build (`npm run build`)

## 📚 Documentation

All docs in `docs/` folder:
- `ANTI_DEBUGGING.md` - Complete anti-debug guide
- `SECURITY.md` - Backend security
- `FRONTEND_SECURITY.md` - Frontend security
- `PRODUCTION_DEPLOYMENT.md` - Deployment instructions
- `PRODUCTION_CHECKLIST.md` - Pre-launch checklist

## ⚙️ Configuration

### Environment Variables (deployment/.env)
```bash
# Database
DB_NAME=alldreamers_db
DB_USER=alldreamers_user
DB_PASSWORD=<generate secure password>

# JWT
JWT_SECRET=<generate 32+ char secret>
JWT_EXPIRATION=86400000

# CORS
CORS_ALLOWED_ORIGINS=https://yourdomain.com

# Security
SPRING_PROFILE=prod
SWAGGER_ENABLED=false
```

### Generate Secrets
```bash
# JWT Secret
openssl rand -base64 32

# DB Password
openssl rand -base64 24
```

## 🧪 Testing Anti-Debugging

### Backend Test
```bash
cd backend

# This should trigger detection and shutdown:
java -agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=5005 \
     -jar build/libs/*.jar --spring.profiles.active=prod
```

### Frontend Test
```bash
cd frontend
npm run build
npm run preview

# Open browser to http://localhost:4173
# Press F12 to open DevTools
# Should see warnings, then security page
```

## 📊 Project Status

✅ **Separated Architecture**: Frontend and Backend independent
✅ **Anti-Debugging**: Both layers protected
✅ **Documentation**: Comprehensive guides
✅ **Docker**: Updated for new structure
✅ **Security**: Production-ready configurations

## 🔄 Migration from Old Structure

If you need the old structure:
- It remains in: `../alldreamers-sales-frontend/`
- New structure is: `alldreamers-sales-platform/`
- Both are independent

## 🎯 Next Steps

1. ✅ Review anti-debugging implementation
2. ⚠️ Generate production secrets
3. ⚠️ Configure deployment/.env
4. ⚠️ Set up HTTPS/SSL
5. ⚠️ Test anti-debugging in staging
6. ⚠️ Deploy to production

## 📞 Quick Reference

```bash
# Frontend dev
cd frontend && npm run dev

# Backend dev  
cd backend && ./gradlew bootRun

# Full stack
cd deployment && docker-compose up -d

# View logs
cd deployment && docker-compose logs -f

# Stop all
cd deployment && docker-compose down
```

---

**Success!** Your project now has:
- ✅ Clean separation of concerns
- ✅ Backend anti-debugging protection
- ✅ Frontend anti-debugging protection
- ✅ Comprehensive documentation
- ✅ Production-ready setup
