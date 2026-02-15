# AllDreamers Sales Platform

> **Separated Architecture**: Frontend and Backend in distinct folders with anti-debugging protection

## Project Structure

```
alldreamers-sales-platform/
├── frontend/              # React Frontend Application
│   ├── src/
│   │   └── utils/
│   │       └── antiDebug.js    # Frontend anti-debugging
│   ├── package.json
│   └── vite.config.js
│
├── backend/               # Spring Boot Backend Application
│   ├── src/main/java/com/alldreamers/backend/
│   │   └── security/
│   │       ├── AntiDebugger.java
│   │       └── SecurityScheduler.java
│   ├── build.gradle.kts
│   └── Dockerfile
│
├── deployment/            # Docker & Deployment Files
│   ├── docker-compose.yml
│   ├── nginx.conf
│   └── .env.docker
│
└── docs/                  # Documentation
    ├── SECURITY.md
    ├── FRONTEND_SECURITY.md
    ├── ANTI_DEBUGGING.md
    └── PRODUCTION_*.md
```

## Quick Start

### Frontend Development
```bash
cd frontend
npm install
npm run dev
```

### Backend Development
```bash
cd backend
./gradlew bootRun
```

### Full Stack with Docker
```bash
cd deployment
cp .env.docker .env
# Edit .env with your secrets
docker-compose up -d
```

## Anti-Debugging Features

✅ **Backend**: JVM debugger detection, port scanning, timing checks
✅ **Frontend**: DevTools detection, console protection, keyboard blocking

📖 See [docs/ANTI_DEBUGGING.md](docs/ANTI_DEBUGGING.md) for details

## Security

🔐 **Critical**: Generate secure secrets before production:
```bash
# JWT Secret
openssl rand -base64 32

# DB Password
openssl rand -base64 24
```

📚 Full security guide: [docs/SECURITY.md](docs/SECURITY.md)

## Documentation

- 📖 [README.md](README.md) - This file
- 🛡️ [ANTI_DEBUGGING.md](docs/ANTI_DEBUGGING.md) - Anti-debug implementation
- 🔐 [SECURITY.md](docs/SECURITY.md) - Backend security
- 🌐 [FRONTEND_SECURITY.md](docs/FRONTEND_SECURITY.md) - Frontend security
- 🚀 [PRODUCTION_DEPLOYMENT.md](docs/PRODUCTION_DEPLOYMENT.md) - Deployment guide
- ✅ [PRODUCTION_CHECKLIST.md](docs/PRODUCTION_CHECKLIST.md) - Pre-launch checklist

## Production Deployment

1. Configure secrets in `deployment/.env`
2. Set up HTTPS/SSL
3. Build images: `docker-compose build`
4. Deploy: `docker-compose up -d`
5. Monitor: `docker-compose logs -f`

## Tech Stack

**Frontend**: React 18, React Router, Axios, Vite
**Backend**: Spring Boot 3.4, Spring Security, PostgreSQL, Flyway
**Infrastructure**: Docker, Nginx, PostgreSQL

## License

Copyright © 2026 AllDreamers. All rights reserved.
