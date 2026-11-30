# Adambridge Private Limited — Corporate Web Application

Full-stack corporate web application built with React, Vite, Tailwind CSS, and Express.

## Requirements

- **Node.js**: `v20.19+` or `v22.12+` (recommended `v22 LTS`)
- **npm**: `v10+`

## Run Locally (Development)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server (backend API + Vite frontend):
   ```bash
   npm run dev
   ```

3. Open in your browser:
   ```
   http://localhost:3000
   ```

If port `3000` is already in use, specify a custom port:

- **macOS / Linux**: `PORT=3001 npm run dev`
- **Windows PowerShell**: `$env:PORT=3001; npm run dev`
- **Windows CMD**: `set PORT=3001 && npm run dev`

---

## Server Deployment (Production)

The `npm run build:deploy` command compiles both the frontend (`dist/index.html`, `dist/assets/`) and the standalone Node.js backend (`dist/server.js`) so the server runs with pure Node.js without Vite or TypeScript at runtime.

### Option 1: VPS / Dedicated Server / PM2 (Ubuntu, Debian, Hostinger VPS, DigitalOcean, AWS EC2)

1. **Build the production bundle** (either on your machine or on the server):
   ```bash
   npm install
   npm run build:deploy
   ```

2. **Files needed on your server**:
   - `dist/` (contains frontend build + `dist/server.js`)
   - `package.json` & `package-lock.json`
   - `data/` (optional: copy existing `data/` folder to keep published News, Jobs, CVs, and Apps/APKs; otherwise created automatically)
   - `.env` (optional environment configuration)

3. **Install production-only dependencies on the server**:
   ```bash
   npm ci --omit=dev
   ```

4. **Create `.env` on the server** (recommended):
   ```env
   NODE_ENV=production
   PORT=3000
   SESSION_SECRET=replace-with-a-long-random-secret-key
   ADMIN_USERNAME=your-admin-username
   ADMIN_PASSCODE=your-strong-admin-password
   ```

5. **Start the server**:
   ```bash
   npm run start:prod
   ```
   Or keep it running persistently with **PM2**:
   ```bash
   npm install -g pm2
   pm2 start dist/server.js --name adambridge-web --update-env
   pm2 save
   pm2 startup
   ```

6. **Reverse Proxy (Nginx)**:
   If using Nginx in front of port `3000` (for HTTP/HTTPS and large APK uploads up to 100 MB), see `deploy/nginx.conf.example` and ensure `client_max_body_size 110M;` is configured.

---

### Option 2: Docker

1. Build the Docker image:
   ```bash
   docker build -t adambridge-web .
   ```

2. Run with persistent `/app/data` storage:
   ```bash
   docker run -d \
     --name adambridge-web \
     --restart unless-stopped \
     -p 3000:3000 \
     -e SESSION_SECRET="replace-with-a-long-random-secret-key" \
     -e ADMIN_USERNAME="your-admin-username" \
     -e ADMIN_PASSCODE="your-strong-admin-password" \
     -v "$(pwd)/data:/app/data" \
     adambridge-web
   ```

---

## Important Notes

- **Persistent Data (`data/`)**: News articles, job postings, uploaded CVs, and App Store APKs/screenshots are stored in `data/news-store.json`, `data/uploads/`, and `data/app-assets/`. Always back up or mount `data/` before redeploying.
- **Port Configuration**: Set `PORT` in `.env` (defaults to `3000`).
