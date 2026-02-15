# Security Configuration Guide

## 🔐 Critical Security Items

### 1. JWT Secret Configuration

**Current Status**: ⚠️ MUST BE CHANGED

The JWT secret is used to sign authentication tokens. A weak secret compromises all user sessions.

**Requirements**:
- Minimum 32 characters (256 bits)
- Use cryptographically random characters
- Never commit to version control
- Rotate periodically (every 90 days recommended)

**Generate a secure secret**:
```bash
# Linux/Mac
openssl rand -base64 32

# Or use Python
python3 -c "import secrets; print(secrets.token_urlsafe(32))"

# Or use Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Set in `.env`:
```bash
JWT_SECRET=your_generated_secret_here
```

### 2. Database Credentials

**Current Status**: ⚠️ MUST BE CHANGED

Default credentials are insecure and must be changed.

**Best Practices**:
- Use strong passwords (min 16 characters)
- Mix uppercase, lowercase, numbers, and symbols
- Use different passwords for dev/staging/production
- Store in environment variables or secrets manager

**Generate a secure password**:
```bash
openssl rand -base64 24
```

Set in `.env`:
```bash
DB_USER=alldreamers_user
DB_PASSWORD=your_secure_password_here
```

### 3. CORS Configuration

**Current Status**: ⚠️ MUST BE CONFIGURED

Restricts which domains can access your API.

**Development**:
```bash
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:80
```

**Production**:
```bash
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

**Never use `*` in production!**

### 4. HTTPS/SSL Configuration

**Current Status**: ❌ NOT CONFIGURED

Production applications MUST use HTTPS.

#### Option A: Nginx SSL Termination (Recommended)

Update `nginx.conf`:
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;
    
    # ... rest of config
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}
```

#### Option B: Spring Boot SSL

Set in `.env`:
```bash
SSL_ENABLED=true
SSL_KEYSTORE=/path/to/keystore.p12
SSL_KEYSTORE_PASSWORD=your_keystore_password
```

### 5. Swagger/API Documentation

**Current Status**: ✅ Disabled in production by default

Never expose API documentation in production unless behind authentication.

Keep it disabled:
```bash
SWAGGER_ENABLED=false
```

### 6. Database Connection Security

**Recommendations**:

1. **Use SSL for database connections**:
   ```bash
   DB_URL=jdbc:postgresql://host:5432/db?ssl=true&sslmode=require
   ```

2. **Restrict database access by IP**:
   - Configure PostgreSQL `pg_hba.conf`
   - Use firewall rules
   - Implement VPC/network segmentation

3. **Use connection pooling**:
   Already configured in `application-prod.properties`

### 7. Session Management

**Current Implementation**: JWT-based (stateless)

**Security considerations**:
- Tokens expire after 24 hours (configurable)
- No refresh token mechanism (consider adding)
- Store tokens securely on client (httpOnly cookies recommended over localStorage)

### 8. Password Security

**Current Status**: ✅ BCrypt with strength 12

**Additional recommendations**:
- Implement password complexity requirements
- Add rate limiting on login attempts
- Implement account lockout after failed attempts
- Consider adding 2FA for admin accounts

### 9. Input Validation

**Current Status**: ⚠️ Basic validation exists

**Action needed**:
- Review all DTOs for `@Valid` annotations
- Add custom validators for business logic
- Implement SQL injection protection (already done via JPA)
- Sanitize user input displayed in UI (XSS protection)

### 10. Error Handling

**Current Status**: ⚠️ Partially implemented

**Production settings** (already configured):
```properties
server.error.include-message=never
server.error.include-stacktrace=never
```

**Action needed**:
- Implement global exception handler
- Return generic error messages to users
- Log detailed errors server-side only

## 🛡️ Additional Security Measures

### Rate Limiting

Not currently implemented. Add using:

1. **Nginx level**:
```nginx
limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;

location /api/ {
    limit_req zone=api_limit burst=20 nodelay;
}
```

2. **Spring Boot level**:
Add dependency and configure Bucket4j or similar.

### Security Headers

Already configured in `nginx.conf`:
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection
- Referrer-Policy

**Consider adding**:
- Content-Security-Policy
- Strict-Transport-Security (HSTS)

### Audit Logging

**Not currently implemented**. Consider adding:
- User action logging
- Security event logging
- Failed login attempt tracking

### Regular Security Updates

1. **Update dependencies**:
```bash
# Check for updates
./gradlew dependencyUpdates

# Update npm packages
npm audit
npm update
```

2. **Monitor CVEs**:
   - Subscribe to security advisories
   - Use Dependabot or Snyk

### File Upload Security

**Status**: Not implemented

If adding file uploads:
- Validate file types (whitelist, not blacklist)
- Limit file sizes
- Scan for malware
- Store in isolated storage (S3, Azure Blob)
- Never execute uploaded files

### API Authentication

**Current**: Basic HTTP Auth with JWT

**Recommendations**:
- Implement JWT token refresh mechanism
- Add token revocation/blacklist
- Consider OAuth2 for third-party integrations
- Implement API keys for service-to-service communication

## 🔍 Security Testing

### Before Production:

1. **Run security scan**:
```bash
# OWASP Dependency Check
./gradlew dependencyCheckAnalyze

# npm audit
npm audit
```

2. **Penetration testing**:
   - Test SQL injection
   - Test XSS vulnerabilities
   - Test authentication bypass
   - Test authorization flaws
   - Test rate limiting

3. **Review access controls**:
   - Verify role-based access
   - Test privilege escalation
   - Verify data isolation between users

## 📋 Pre-Launch Security Checklist

- [ ] Changed JWT_SECRET to secure random value
- [ ] Changed DB_PASSWORD to secure value
- [ ] Configured CORS for production domain only
- [ ] Enabled HTTPS/SSL
- [ ] Disabled Swagger in production (SWAGGER_ENABLED=false)
- [ ] Configured database SSL connection
- [ ] Set up database backups
- [ ] Implemented rate limiting
- [ ] Reviewed and tested all API endpoints for security
- [ ] Implemented proper error handling (no sensitive info in responses)
- [ ] Set up security monitoring and alerting
- [ ] Configured firewall rules
- [ ] Implemented audit logging
- [ ] Performed security scanning
- [ ] Conducted penetration testing
- [ ] Reviewed all environment variables
- [ ] Set up secrets management
- [ ] Implemented token refresh mechanism
- [ ] Added account lockout mechanism
- [ ] Configured secure session management
- [ ] Set up HSTS headers

## 🚨 Incident Response

If security breach occurs:

1. **Immediate actions**:
   - Isolate affected systems
   - Revoke all JWT tokens (rotate JWT_SECRET)
   - Change all passwords and secrets
   - Enable maintenance mode

2. **Investigation**:
   - Review logs
   - Identify breach vector
   - Assess data exposure

3. **Remediation**:
   - Patch vulnerabilities
   - Update security controls
   - Notify affected users (if required by law)

4. **Post-incident**:
   - Document lessons learned
   - Update security procedures
   - Conduct security training

## 📚 Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Spring Security Documentation](https://docs.spring.io/spring-security/reference/)
- [JWT Best Practices](https://datatracker.ietf.org/doc/html/rfc8725)
- [PostgreSQL Security](https://www.postgresql.org/docs/current/security.html)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)

## 🔄 Regular Maintenance

Schedule these tasks:

- **Weekly**: Review security logs
- **Monthly**: Update dependencies
- **Quarterly**: Rotate JWT secret
- **Quarterly**: Security scan
- **Annually**: Full security audit
- **Annually**: Penetration testing

---

**Remember**: Security is not a one-time task. It requires continuous monitoring, updating, and improvement.
