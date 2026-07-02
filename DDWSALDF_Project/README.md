# Water Quality Surveillance & Loss Detection (P4) - Frontend Application

A modern React web application for real-time water quality monitoring, distribution pipeline surveillance, contamination detection, and loss identification.

## 🎯 Project Overview

**P4 System** provides:
- **Real-time WQI Monitoring**: Water Quality Index tracking at multiple nodes
- **Contamination Detection**: ML-powered anomaly detection
- **Leak Localization**: XGBoost classifier for pipeline leak detection
- **Compliance Reporting**: WHO standard compliance tracking
- **Interactive Dashboard**: Real-time alerts, network visualization, and analytics

## 📋 Tech Stack

### Frontend Framework
- **React 18** - UI component library
- **Next.js 14** - Server-side rendering and API routing
- **TypeScript** - Type-safe development

### State Management & Data
- **Zustand** - Lightweight state management
- **React Query** - Server state management
- **Firebase Firestore** - Real-time database (placeholder for production APIs)
- **Firebase Authentication** - User authentication

### Visualization
- **Recharts** - Time-series charts and analytics
- **react-gauge-chart** - WQI gauge visualization
- **Leaflet.js + React-Leaflet** - GIS network mapping
- **D3.js** - Advanced data visualization

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library
- **Lucide React** - Icon library

### API & Data Export
- **Axios** - HTTP client
- **XLSX.js** - Excel export
- **jsPDF** - PDF report generation

### Deployment
- **Vercel** - Frontend hosting
- **Docker** - Containerization (for local K8s)

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home (redirects to dashboard)
│   ├── login/                   # Login page
│   ├── dashboard/               # Main dashboard
│   ├── alerts/                  # Active alerts page
│   ├── monitoring/              # Sensor monitoring
│   ├── network-map/             # Network distribution map
│   ├── compliance/              # Compliance reports
│   └── usage-history/           # Usage statistics
│
├── components/                   # Reusable components
│   ├── auth/                    # Authentication components
│   │   └── LoginForm.tsx
│   ├── alerts/                  # Alert components
│   │   └── AlertCard.tsx
│   ├── charts/                  # Chart components
│   │   ├── WQIGauge.tsx
│   │   └── TimeSeriesCharts.tsx
│   ├── maps/                    # Map components
│   │   └── NetworkMap.tsx
│   ├── layout/                  # Layout components
│   │   └── Layout.tsx
│   └── ui/                      # Basic UI components
│       └── index.tsx
│
├── config/                       # Configuration files
│   └── firebase.ts              # Firebase initialization
│
├── services/                     # External service integrations
│   ├── api.ts                   # API client setup
│   └── firebase.ts              # Firebase data services (PLACEHOLDER)
│
├── stores/                       # Zustand state management
│   └── index.ts
│
├── hooks/                        # Custom React hooks
│   ├── useAuth.ts               # Authentication hooks
│   └── useData.ts               # Data fetching hooks
│
├── types/                        # TypeScript types & interfaces
│   └── index.ts
│
└── utils/                        # Utility functions
    └── helpers.ts
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Firebase project credentials
- Modern web browser

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd DDWSALDF_Project

# Install dependencies
npm install

# Configure Firebase
# Create .env.local file with your Firebase credentials:
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Development

```bash
# Run development server
npm run dev

# Open browser
# http://localhost:3000

# Login with demo credentials:
# Email: demo@example.com
# Password: demo123456
```

### Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start

# Deploy to Vercel (recommended)
# Connect your GitHub repository to Vercel
```

## 🔌 API Integration Points

### Current Implementation (PLACEHOLDER)
The app uses Firebase Firestore as a placeholder. Replace with actual APIs:

### DS (Data Science) Team APIs to Integrate

**1. WQI Calculation Engine**
```typescript
// REPLACE: wqiService in src/services/firebase.ts
POST /api/wqi/calculate
{
  ph: number,
  turbidity: number,
  tds: number,
  dissolved_oxygen: number
}
```

**2. Contamination Detection**
```typescript
// REPLACE: alertService in src/services/firebase.ts
POST /api/detection/contamination
{
  nodeId: string,
  parameters: SensorReading,
  historicalData: SensorReading[]
}
```

**3. Leak Detection**
```typescript
// REPLACE: leakDetectionService in src/services/firebase.ts
POST /api/detection/leak
{
  flowBalance: number,
  pressureDifferential: number,
  nodeIds: string[],
  zoneId: string
}
```

**4. WQI Forecasting**
```typescript
// For 6-hour forecast in Dashboard
POST /api/forecast/wqi
{
  nodeId: string,
  historicalData: WQIData[],
  hours: 6
}
```

### IoT Team APIs to Integrate

**1. Real-time Sensor Data Stream**
```typescript
// REPLACE: sensorDataService.subscribeToReadings
// Use MQTT or WebSocket subscription
MQTT: p4.sensors.{nodeId}
{
  timestamp: ISO 8601,
  pH: number (0-14),
  turbidity: number (0-1000 NTU),
  tds: number (0-2000 ppm),
  dissolved_oxygen: number (0-14 mg/L),
  flow_rate: number (L/min),
  pressure: number (kPa)
}
```

**2. Network Node Status**
```typescript
// REPLACE: networkService
GET /api/network/nodes
[
  {
    id: string,
    name: string,
    latitude: number,
    longitude: number,
    zone: string,
    status: 'active' | 'inactive' | 'maintenance',
    lastUpdate: ISO 8601
  }
]
```

## 📊 Key Features

### Dashboard
- Global water quality health score
- Active alerts with severity indicators
- WQI gauges for all zones
- Real-time parameter trends
- System status overview

### Alert Management
- Critical/Warning/Info classification
- Acknowledgment workflow
- Alert history tracking
- SMS/Email notifications (Firebase Cloud Messaging + Twilio)

### Sensor Monitoring
- Per-node detailed analysis
- 6 parameter tracking (pH, Turbidity, TDS, DO, Flow, Pressure)
- Historical data visualization
- Time-window selection (24h, 7d, 30d)

### Network Visualization
- Leaflet.js based GIS mapping
- WQI color-coded node markers
- Interactive node selection
- Zone-based grouping

### Compliance
- WHO standard tracking
- Exceedance reports
- PDF export (jsPDF)
- Regulatory compliance dashboard

### Usage Analytics
- Historical trends (30-day)
- Peak alert analysis
- System uptime metrics
- Performance KPIs

## 🔐 Authentication

- Firebase Authentication
- Email/Password login
- User roles: Operator, Admin, Inspector
- Session persistence
- Protected routes

## 🎨 UI/UX Features

- Dark theme (optimized for control rooms)
- Responsive design (mobile, tablet, desktop)
- Real-time data updates
- Interactive charts and gauges
- Intuitive navigation
- Accessibility compliant

## 📝 Environment Variables

```env
# Firebase Config
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# API Configuration
NEXT_PUBLIC_API_URL=https://api.example.com

# Optional
NEXT_PUBLIC_TWILIO_ACCOUNT_SID=
NEXT_PUBLIC_TWILIO_AUTH_TOKEN=
```

## 🔄 Data Flow

```
Sensors (IoT) 
    ↓
IoT Backend/MQTT
    ↓
Data Science Pipeline (WQI Calculation, Detection)
    ↓
Cloud Database (Firebase/Custom)
    ↓
Frontend API Calls
    ↓
React Components + Zustand Store
    ↓
UI Rendering + Real-time Updates
```

## 📦 Component Examples

### Using WQI Gauge
```tsx
import { WQIGauge } from '@/components/charts/WQIGauge';

<WQIGauge 
  value={75} 
  label="Zone A - Main Reservoir" 
  size="md" 
/>
```

### Using Alert Card
```tsx
import { AlertCard } from '@/components/alerts/AlertCard';

<AlertCard 
  alert={alertObject} 
  onAcknowledge={() => acknowledgeAlert(id)} 
/>
```

### Using Network Map
```tsx
import { NetworkMap } from '@/components/maps/NetworkMap';

<NetworkMap 
  nodes={nodes}
  selectedNode={selectedNode}
  onNodeSelect={setSelectedNode}
/>
```

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage
```

## 📈 Performance Optimization

- Code splitting with Next.js dynamic imports
- Image optimization
- CSS-in-JS with Tailwind
- State management with Zustand (minimal re-renders)
- Firebase real-time subscriptions for efficient updates

## 🔗 Important Links

- [Firebase Documentation](https://firebase.google.com/docs)
- [Next.js 14 Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Recharts Documentation](https://recharts.org)
- [Leaflet Documentation](https://leafletjs.com)

## 🚨 Error Handling

The app includes:
- Try-catch blocks in async operations
- Firebase error handling
- Network error recovery
- User-friendly error messages
- Error logging (configurable)

## 🔮 Future Enhancements

- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] Advanced filtering and search
- [ ] Custom alert thresholds
- [ ] User preferences and settings
- [ ] Offline mode support
- [ ] Mobile app (React Native)
- [ ] Advanced ML visualizations
- [ ] Integration with GIS systems
- [ ] Video surveillance integration

## 📞 Support & Contact

For questions and support related to this frontend application:
- Check documentation in each component
- Review type definitions in `src/types/`
- Refer to service implementations in `src/services/`

## 📄 License

This project is part of the CFPD Water Quality Program. All rights reserved.

---

**Note**: This is a frontend template. Backend APIs from IoT and Data Science teams must be integrated before production deployment.
