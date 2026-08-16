# Security Policy

## Reporting Vulnerabilities

If you discover a security vulnerability within GrowthRadar AI, please send an email to `security@growthradar.ai`. All security vulnerabilities will be promptly addressed.

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 3.x     | :white_check_mark: |
| < 3.0   | :x:                |

## Security Controls

* Cryptographic SHA-256 dataset snapshot provenance.
* Environment variable isolation (never hardcode secrets).
* Strict input validation with Zod schemas.
