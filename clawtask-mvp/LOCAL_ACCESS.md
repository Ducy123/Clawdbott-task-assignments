# Local / Remote Access Notes

This project is configured so the app can bind to all interfaces on the VPS, not just localhost.

## Commands

### Development
```bash
npm run dev:host
```
Starts Next.js dev server on:
- `0.0.0.0:3000`

### Production-style local run
```bash
npm run build
npm run start:host
```
Starts Next.js production server on:
- `0.0.0.0:3000`

## Access from your personal machine
Use one of these from your own computer/browser:
- `http://<VPS_IP>:3000`
- `http://<your-domain>:3000`
- or a reverse-proxied domain/subdomain if you set one up

## Important
Binding to `0.0.0.0` makes the app reachable from outside the VPS **only if**:
1. the VPS firewall/security group allows port `3000`, and
2. any upstream firewall/provider rules also allow it.

For safer long-term use, prefer a reverse proxy (Nginx/Caddy) or Vercel deployment instead of exposing port 3000 directly.
