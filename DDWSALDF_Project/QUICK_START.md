# 🚀 QUICK START - Water Quality Surveillance Frontend

## What's Inside?

This is a **complete React/Next.js 14 web application** for P4 Water Quality Surveillance & Loss Detection System.

### ✨ Features
- 📊 Real-time dashboard with metrics
- 🚨 Active alert management
- 📡 Live sensor monitoring
- 🗺️ GIS network visualization
- 📋 Compliance reporting
- 📈 Usage analytics
- 🔐 Firebase authentication

---

## ⚡ Quick Setup (3 Steps)

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Configure Firebase
Create `.env.local`:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3️⃣ Run Development Server
```bash
npm run dev
```

Open **http://localhost:3000** and login with:
- **Email**: demo@example.com
- **Password**: demo123456

---

## 📚 Documentation

- 📖 **[README.md](README.md)** - Full project overview
- 🔌 **[API_INTEGRATION_GUIDE.md](API_INTEGRATION_GUIDE.md)** - How to integrate team APIs
- 🚀 **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Production deployment
- ✅ **[PROJECT_COMPLETION_SUMMARY.md](PROJECT_COMPLETION_SUMMARY.md)** - What was built

---

## 📂 Project Structure

```
src/
├── app/              # Pages (Dashboard, Alerts, etc.)
├── components/       # Reusable components
├── config/          # Firebase config
├── services/        # API & data services
├── stores/          # State management (Zustand)
├── hooks/           # Custom React hooks
├── types/           # TypeScript types
└── utils/           # Helper functions
```

---

## 🎯 Main Pages

| Page | Path | Purpose |
|------|------|---------|
| Dashboard | `/dashboard` | Main overview with metrics |
| Alerts | `/alerts` | Active alert management |
| Monitoring | `/monitoring` | Real-time sensor data |
| Network Map | `/network-map` | GIS visualization |
| Compliance | `/compliance` | WHO compliance reports |
| Usage History | `/usage-history` | System analytics |
| Settings | `/settings` | User preferences |

---

## 🔌 API Integration Points

Replace Firebase with your APIs:

1. **IoT Team**: Sensor data, network nodes
2. **DS Team**: WQI calculation, contamination detection, leak detection
3. **Backend**: User management, authentication

See **[API_INTEGRATION_GUIDE.md](API_INTEGRATION_GUIDE.md)** for details.

---

## 🛠️ Tech Stack

- React 18 + Next.js 14
- TypeScript
- Tailwind CSS
- Firebase (Auth + Firestore)
- Zustand (State)
- Recharts (Charts)
- Leaflet.js (Maps)
- Axios (HTTP)

---

## 📦 Key Commands

```bash
npm run dev          # Start development
npm run build        # Build for production
npm start            # Run production server
npm run lint         # Check code quality
```

---

## 🚀 Deploy to Vercel

1. Push to GitHub
2. Connect to [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy with one click

See **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** for details.

---

## 📊 Dashboard Preview

The dashboard shows:
- ✅ Global health score
- ✅ Active alerts (critical/warning/info)
- ✅ WQI gauges for all zones
- ✅ Real-time parameter trends
- ✅ System status overview

---

## 🔐 Authentication

- Firebase Email/Password login
- User roles (Operator, Admin, Inspector)
- Session persistence
- Protected routes

---

## 🎨 UI/UX

- Dark theme (control room optimized)
- Responsive design (mobile to desktop)
- Real-time updates
- Interactive charts
- Smooth animations

---

## ❓ Common Questions

**Q: Where's the backend?**
A: This is frontend only. Backend APIs from IoT/DS teams go in `src/services/firebase.ts`

**Q: How do I connect to real sensors?**
A: Update the API calls in `src/services/firebase.ts` with your IoT APIs

**Q: Can I change the theme?**
A: Yes! Edit `tailwind.config.js` for colors and `src/app/globals.css` for styles

**Q: How to deploy?**
A: See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

---

## 📞 Need Help?

1. Check the documentation files
2. Review component comments
3. Check `src/types/` for data structures
4. Review `src/services/` for API integration

---

## ✨ What's Ready

✅ All UI components
✅ All pages and routes
✅ State management
✅ Authentication setup
✅ Placeholder APIs (ready to replace)
✅ Documentation
✅ Responsive design
✅ Dark theme

---

## 🎯 Next Steps

1. **Configure Firebase** - Add credentials
2. **Test Development** - Run `npm run dev`
3. **Integrate APIs** - Follow integration guide
4. **Deploy** - Use Vercel or Docker
5. **Monitor** - Set up analytics

---

**Everything is ready! Just add your team APIs and you're good to go.** 🎉

For detailed setup: See [README.md](README.md)
For API integration: See [API_INTEGRATION_GUIDE.md](API_INTEGRATION_GUIDE.md)
For deployment: See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
