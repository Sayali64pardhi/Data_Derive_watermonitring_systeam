# 🚀 Deployment & Running Guide

## Local Development

### 1. Install Dependencies
```bash
cd DDWSALDF_Project
npm install
```

### 2. Configure Environment
Create `.env.local` file with your Firebase credentials:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Login
- Email: `demo@example.com`
- Password: `demo123456`

---

## Building for Production

### 1. Build the Application
```bash
npm run build
```

### 2. Start Production Server
```bash
npm start
```

---

## Deployment to Vercel (Recommended)

### 1. Push to GitHub
```bash
git add .
git commit -m "Initial commit: Water Quality Surveillance Frontend"
git push origin main
```

### 2. Create Vercel Account
- Go to [vercel.com](https://vercel.com)
- Sign up with GitHub account

### 3. Import Project
- Click "New Project"
- Select your GitHub repository
- Click "Import"

### 4. Configure Environment Variables
- Add your Firebase credentials in Vercel project settings
- Under "Environment Variables", add:
  - `NEXT_PUBLIC_FIREBASE_API_KEY`
  - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
  - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
  - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
  - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
  - `NEXT_PUBLIC_FIREBASE_APP_ID`

### 5. Deploy
- Click "Deploy"
- Wait for deployment to complete
- Your app is live!

---

## Docker Deployment

### 1. Create Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

ENV NODE_ENV production

CMD ["npm", "start"]
```

### 2. Build Docker Image
```bash
docker build -t water-quality-frontend:latest .
```

### 3. Run Docker Container
```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_FIREBASE_API_KEY=your_key \
  -e NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id \
  water-quality-frontend:latest
```

---

## Environment Setup by Team Role

### Development Team
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
# Local Firebase emulator
NEXT_PUBLIC_FIREBASE_EMULATOR_HOST=localhost:9099
```

### Staging Environment
```env
NEXT_PUBLIC_API_URL=https://staging-api.example.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=staging_project_id
```

### Production Environment
```env
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=production_project_id
```

---

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Firebase Connection Issues
- Check Firebase credentials in `.env.local`
- Verify Firebase project is active
- Check if Firestore database is enabled
- Verify authentication providers are configured

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Build Errors
```bash
# Clean build
npm run build -- --reset-cache
```

---

## Performance Optimization

### 1. Enable Compression
In `next.config.js`:
```javascript
module.exports = {
  compress: true,
};
```

### 2. Image Optimization
Already configured in the project.

### 3. Code Splitting
Next.js automatically handles this.

### 4. Caching Strategy
- Static assets cached by CDN
- API responses cached with React Query

---

## Monitoring & Logging

### Vercel Analytics
- Available in Vercel dashboard
- Real-time monitoring
- Performance metrics

### Custom Logging
Add to your service:
```typescript
if (process.env.NODE_ENV === 'production') {
  console.log('Event:', data);
}
```

---

## Security Checklist

- [ ] All environment variables in `.env.local`
- [ ] Firebase rules configured properly
- [ ] API key restrictions set in Firebase
- [ ] CORS configured correctly
- [ ] Authentication flow verified
- [ ] Sensitive data not hardcoded
- [ ] HTTPS enforced in production

---

## Database Setup (Firebase)

### 1. Create Firebase Project
- Go to [firebase.google.com](https://firebase.google.com)
- Create new project
- Enable Firestore
- Enable Authentication (Email/Password)

### 2. Create Collections
```
sensor_readings/
  - {nodeId}_{timestamp}
    - pH, turbidity, tds, etc.

wqi_data/
  - {nodeId}
    - value, status, timestamp, parameters

alerts/
  - {alertId}
    - type, message, timestamp, acknowledged

network_nodes/
  - {nodeId}
    - name, latitude, longitude, zone, wqi, status

leak_detections/
  - {leakId}
    - zone, confidence, timestamp, status

compliance_reports/
  - {reportId}
    - period, generatedAt, whoExceedances

usage_history/
  - {dateId}
    - date, globalHealth, alertsActive, parameters

system_stats/
  - dashboard
    - globalHealth, activeAlerts, nodes
  - global_wqi
    - value, timestamp
```

### 3. Set Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read all data
    match /{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
                      (request.auth.token.role == 'admin' ||
                       request.auth.token.role == 'operator');
    }
  }
}
```

---

## CI/CD Pipeline Example

### GitHub Actions Workflow
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## Scaling Considerations

### For High Traffic
- Use CDN for static assets
- Enable caching headers
- Consider serverless functions
- Implement rate limiting

### Database Scaling
- Use Firestore sharding for high-write scenarios
- Implement data archiving strategy
- Monitor query performance

### API Performance
- Implement API caching
- Use request batching
- Optimize database queries

---

## Backup & Recovery

### Database Backup
```bash
# Export Firestore data
gcloud firestore export gs://your-bucket/backup
```

### Code Repository
- Use GitHub for version control
- Create releases for major versions
- Document breaking changes

---

## Post-Deployment Checklist

- [ ] App loads successfully
- [ ] Login works with Firebase
- [ ] Dashboard displays data
- [ ] Charts render correctly
- [ ] Map functionality works
- [ ] Alerts display properly
- [ ] No console errors
- [ ] Performance acceptable
- [ ] Responsive on mobile
- [ ] All links working

---

## Support & Troubleshooting

1. Check `npm run build` output
2. Review browser console for errors
3. Check Vercel deployment logs
4. Verify environment variables
5. Check Firebase console
6. Review API integration guide

---

## Quick Commands Reference

```bash
# Development
npm run dev                 # Start dev server
npm run build              # Build for production
npm start                  # Run production server
npm run lint               # Run linter

# Utility
npm install               # Install dependencies
npm update                # Update dependencies
npm list                  # List installed packages

# Docker
docker build -t p4-frontend .
docker run -p 3000:3000 p4-frontend
```

---

**Last Updated**: July 2024
**Status**: Ready for Production Deployment
