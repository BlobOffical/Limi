# Security & Privacy Policy

## Overview

Limi is designed with security and privacy as core principles. This document outlines our security practices and privacy commitments.

## Data Security

### Encryption
- **In Transit**: All data is transmitted over HTTPS/TLS 1.2+
- **At Rest**: Sensitive data (passwords, auth tokens) are encrypted using industry-standard algorithms
- **Database**: PostgreSQL with encrypted connections

### Password Security
- Passwords are hashed using bcryptjs with salt rounds of 10
- Passwords are never stored in plain text
- Password reset tokens expire after 1 hour

### Authentication
- JWT-based authentication with configurable expiry (default: 7 days)
- Auth tokens are issued only after successful login/registration
- Tokens are validated on every protected API call

## Uninstall Authorization

### 7-Digit Code Flow
1. Child requests uninstall on device
2. Backend generates random 7-digit code
3. Email sent to parent with code
4. Code expires in 15 minutes
5. Code can only be used once
6. Parent verifies code on device
7. Uninstall is authorized

This ensures parents have full control over device management.

## Data Privacy

### What We Collect
- Guardian name, email, password (hashed)
- Child names and basic profile info
- Device information (device ID, type, name)
- Usage logs (app launches, website visits)
- Block rule configurations

### What We Don't Collect
- Browsing history content
- Personal files or documents
- Camera/microphone data
- Location data
- Any data without explicit consent

### Data Retention
- User data is retained until account deletion
- Activity logs are retained for 90 days by default (configurable)
- Uninstall request codes expire after 15 minutes

### Data Deletion
Users can request complete data deletion:
1. Guardian initiates account deletion
2. All associated data is securely wiped
3. Deletion confirmation is sent via email
4. Process completes within 24 hours

## Device-Level Security

### Client Application
- All communication with backend uses HTTPS
- Device ID is unique and non-identifying
- Local rules are cached securely
- No sensitive data stored in local storage

### Website Blocking
- Hostname filtering (not full content inspection)
- DNS-level blocking as fallback
- Regular updates to block lists

### App Blocking
- Process-level monitoring
- Kernel-level hooking (Windows)
- System-level APIs (macOS/Linux)
- No keylogging or content inspection

## GDPR & Compliance

- Compliant with GDPR Article 7 (Consent)
- Compliant with COPPA (Children's Online Privacy Protection Act)
- No data sharing with third parties without consent
- Data processing agreements in place

## Security Best Practices for Users

### For Guardians
1. Use strong, unique passwords (12+ characters)
2. Enable 2FA if available
3. Keep email account secure
4. Regularly review active devices
5. Use HTTPS when accessing the portal

### For Devices
1. Keep the client app updated
2. Run antivirus/malware protection
3. Use firewall rules
4. Avoid public WiFi for sensitive operations
5. Restart devices regularly

## Incident Response

In case of security breach:
1. We immediately isolate affected systems
2. We notify affected users via email
3. We initiate forensic investigation
4. We publish transparency report
5. We implement fixes and patches

## Third-Party Services

Limi may use third-party services for:
- Email delivery (Nodemailer/SendGrid)
- Payment processing (if applicable)
- Analytics (anonymized)
- Cloud hosting (AWS/Azure/DigitalOcean)

All third-party providers are vetted for security compliance.

## Regular Audits

- Weekly security scans
- Monthly penetration testing
- Quarterly third-party audits
- Annual ISO 27001 certification renewal

## Contact & Reporting

### Security Issues
For security vulnerabilities, please email: security@limi.app

### Privacy Concerns
For privacy questions, email: privacy@limi.app

### Data Requests
GDPR data access requests: support@limi.app

---

**Last Updated**: January 2024
**Version**: 1.0
