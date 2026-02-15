# Anti-Debugging Implementation Guide

## Project Structure
```
alldreamers-sales-platform/
├── frontend/         # React application with anti-debug protection
├── backend/          # Spring Boot with JVM anti-debug
├── deployment/       # Docker and deployment configs
└── docs/            # All documentation
```

## Backend Anti-Debugging (Java/Spring Boot)

### Files Created:
- `backend/src/main/java/com/alldreamers/backend/security/AntiDebugger.java`
- `backend/src/main/java/com/alldreamers/backend/security/SecurityScheduler.java`

### Detection Methods:
1. JVM debugger flags detection (-agentlib:jdwp, -Xdebug)
2. Debug port scanning (5005, 8000, 9000)
3. Java agent detection (profilers, debuggers)
4. IDE-specific JAR detection
5. Timing-based detection
6. Periodic runtime checks

### Actions: Logs alert and shuts down in production

## Frontend Anti-Debugging (React/JavaScript)

### File Created:
- `frontend/src/utils/antiDebug.js`

### Detection Methods:
1. DevTools size detection
2. Console protection (disabled methods)
3. Keyboard shortcut blocking (F12, Ctrl+Shift+I/J/C)
4. Right-click menu blocking
5. Debugger statement timing
6. Source code protection
7. Timing attack detection
8. Infinite debugger loop

### Actions: Warns user 3 times, then shows security page and clears storage

## Usage

### Backend:
```bash
# Activate in production profile only
java -jar app.jar --spring.profiles.active=prod
```

### Frontend:
```bash
# Auto-activates in production build
npm run build
```

## Testing
Open DevTools in production build to trigger protection.

**Note**: Only active in production environments!
