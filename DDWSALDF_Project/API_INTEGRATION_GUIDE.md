# API Integration Guide

This document describes how to integrate IoT and Data Science team APIs with the frontend application.

## Overview

The current frontend uses **Firebase Firestore** as placeholder data sources. When your team's APIs are ready, follow this guide to replace the Firebase calls with actual API endpoints.

## File Locations

All service integrations are in: `src/services/firebase.ts`

Replace Firebase calls with your API endpoints while maintaining the same function signatures and return types.

---

## 1. IoT Team Integration

### 1.1 Real-time Sensor Data

**Current Implementation (Firebase):**
```typescript
// src/services/firebase.ts - sensorDataService.subscribeToReadings()
const q = query(
  collection(db, 'sensor_readings'),
  where('nodeId', '==', nodeId),
  orderBy('timestamp', 'desc'),
  limit(1)
);
return onSnapshot(q, (snapshot) => {
  // Returns latest sensor reading
});
```

**To Integrate With IoT API:**

1. **Replace with WebSocket/MQTT:**
```typescript
// Example: Using MQTT (mqtt.js library)
import mqtt from 'mqtt';

export const sensorDataService = {
  subscribeToReadings(nodeId: string, callback: (data: SensorReading) => void) {
    const client = mqtt.connect('mqtt://your-mqtt-broker:1883');
    
    client.subscribe(`p4.sensors.${nodeId}`, (err) => {
      if (err) console.error('MQTT subscription failed', err);
    });

    client.on('message', (topic, message) => {
      const data = JSON.parse(message.toString());
      callback({
        id: data.id,
        nodeId: nodeId,
        timestamp: new Date(data.timestamp),
        pH: parseFloat(data.pH),
        turbidity: parseFloat(data.turbidity),
        tds: parseFloat(data.tds),
        dissolvedOxygen: parseFloat(data.DO),
        flowRate: parseFloat(data.flow_rate),
        pressure: parseFloat(data.pressure),
      });
    });

    return () => client.unsubscribe(`p4.sensors.${nodeId}`);
  }
};
```

2. **Or use REST API with polling:**
```typescript
export const sensorDataService = {
  async getLatestReadings(nodeId: string): Promise<SensorReading | null> {
    try {
      const response = await getApiClient().get(`/sensors/${nodeId}/latest`);
      return {
        id: response.data.id,
        nodeId: response.data.node_id,
        timestamp: new Date(response.data.timestamp),
        pH: response.data.pH,
        turbidity: response.data.turbidity,
        tds: response.data.tds,
        dissolvedOxygen: response.data.dissolved_oxygen,
        flowRate: response.data.flow_rate,
        pressure: response.data.pressure,
      };
    } catch (error) {
      console.error('Error fetching sensor readings:', error);
      return null;
    }
  }
};
```

### 1.2 Network Node Information

**Current Implementation:**
```typescript
// src/services/firebase.ts - networkService.getAllNodes()
const snapshot = await getDocs(collection(db, 'network_nodes'));
```

**Replace with API call:**
```typescript
export const networkService = {
  async getAllNodes(): Promise<NetworkNode[]> {
    try {
      const response = await getApiClient().get('/network/nodes');
      return response.data.map((node: any) => ({
        id: node.node_id,
        name: node.name,
        latitude: node.latitude,
        longitude: node.longitude,
        wqi: node.wqi,
        status: node.status, // 'active' | 'inactive' | 'maintenance'
        lastUpdate: new Date(node.last_update),
        zone: node.zone,
      }));
    } catch (error) {
      console.error('Error fetching network nodes:', error);
      return [];
    }
  }
};
```

---

## 2. Data Science Team Integration

### 2.1 WQI (Water Quality Index) Calculation

**Current Implementation (Firebase):**
```typescript
// src/services/firebase.ts - wqiService.getNodeWQI()
const docRef = doc(db, 'wqi_data', nodeId);
const docSnap = await getDoc(docRef);
return docSnap.data() as WQIData;
```

**Replace with DS API:**
```typescript
export const wqiService = {
  async getNodeWQI(nodeId: string): Promise<WQIData | null> {
    try {
      // First get sensor readings
      const reading = await sensorDataService.getLatestReadings(nodeId);
      if (!reading) return null;

      // Call DS API to calculate WQI
      const response = await getApiClient().post('/ml/wqi/calculate', {
        pH: reading.pH,
        turbidity: reading.turbidity,
        tds: reading.tds,
        dissolved_oxygen: reading.dissolvedOxygen,
        flow_rate: reading.flowRate,
        pressure: reading.pressure,
      });

      return {
        nodeId,
        value: response.data.wqi_score, // 0-100
        status: response.data.wqi_score > 70 ? 'good' : 
                response.data.wqi_score > 40 ? 'medium' : 'bad',
        timestamp: new Date(),
        parameters: {
          pH: reading.pH,
          turbidity: reading.turbidity,
          tds: reading.tds,
          dissolvedOxygen: reading.dissolvedOxygen,
        },
      };
    } catch (error) {
      console.error('Error calculating WQI:', error);
      return null;
    }
  }
};
```

### 2.2 Contamination Detection

**Current Implementation (Firebase):**
```typescript
// src/services/firebase.ts - alertService.getUnacknowledgedAlerts()
const q = query(
  collection(db, 'alerts'),
  where('acknowledged', '==', false),
);
```

**Replace with DS Detection API:**
```typescript
export const alertService = {
  async getUnacknowledgedAlerts(): Promise<Alert[]> {
    try {
      const response = await getApiClient().get('/detection/contamination/active');
      
      return response.data.map((alert: any) => ({
        id: alert.alert_id,
        nodeId: alert.node_id,
        nodeName: alert.node_name,
        type: alert.severity.toLowerCase(), // 'critical' | 'warning' | 'info'
        message: alert.description,
        parameter: alert.parameter_name,
        value: alert.detected_value,
        threshold: alert.threshold_value,
        timestamp: new Date(alert.timestamp),
        acknowledged: false,
      }));
    } catch (error) {
      console.error('Error fetching contamination alerts:', error);
      return [];
    }
  }
};
```

### 2.3 Leak Detection

**Current Implementation (Firebase):**
```typescript
// src/services/firebase.ts - leakDetectionService.getActiveLeaks()
const q = query(
  collection(db, 'leak_detections'),
  where('status', 'in', ['detected', 'investigating']),
);
```

**Replace with DS Leak Detector API:**
```typescript
export const leakDetectionService = {
  async getActiveLeaks(): Promise<LeakDetection[]> {
    try {
      const response = await getApiClient().get('/detection/leaks/active');
      
      return response.data.map((leak: any) => ({
        id: leak.leak_id,
        zone: leak.zone_id,
        confidence: leak.confidence_score * 100, // Convert to 0-100
        flowDeficit: leak.flow_deficit_liters,
        pressureDifference: leak.pressure_drop_kpa,
        affectedNodes: leak.affected_node_ids,
        timestamp: new Date(leak.detected_at),
        status: leak.status.toLowerCase(), // 'detected' | 'investigating' | 'resolved'
      }));
    } catch (error) {
      console.error('Error fetching leak detections:', error);
      return [];
    }
  }
};
```

### 2.4 WQI Forecasting

**For the 6-hour forecast in Dashboard:**

```typescript
// Add new service
export const forecastService = {
  async getWQIForecast(nodeId: string, hours: number = 6): Promise<any[]> {
    try {
      // Get historical data
      const endDate = new Date();
      const startDate = new Date(endDate.getTime() - 7 * 24 * 60 * 60 * 1000); // 7 days
      
      const historicalData = await sensorDataService.getHistoricalData(
        nodeId,
        startDate,
        endDate
      );

      // Call forecasting API
      const response = await getApiClient().post('/ml/forecast/wqi', {
        node_id: nodeId,
        historical_data: historicalData.map(d => ({
          timestamp: d.timestamp,
          pH: d.pH,
          turbidity: d.turbidity,
          tds: d.tds,
          dissolved_oxygen: d.dissolvedOxygen,
          flow_rate: d.flowRate,
          pressure: d.pressure,
        })),
        forecast_hours: hours,
      });

      return response.data.forecast; // Array of predicted WQI values
    } catch (error) {
      console.error('Error fetching WQI forecast:', error);
      return [];
    }
  }
};
```

---

## 3. Step-by-Step Integration Checklist

### Phase 1: Authentication
- [ ] Set up API authentication (JWT tokens, API keys)
- [ ] Update `src/services/api.ts` to include auth headers
- [ ] Test API access with test credentials

### Phase 2: IoT Integration
- [ ] Replace `sensorDataService` with real sensor API
- [ ] Replace `networkService` with real network API
- [ ] Test real-time data updates
- [ ] Verify data format matches TypeScript types

### Phase 3: DS Integration
- [ ] Replace `wqiService` with WQI calculation API
- [ ] Replace `alertService` with contamination detection API
- [ ] Replace `leakDetectionService` with leak detector API
- [ ] Integrate forecasting API

### Phase 4: Testing & Deployment
- [ ] Unit tests for all service methods
- [ ] End-to-end testing with real APIs
- [ ] Performance testing and optimization
- [ ] Deploy to staging environment
- [ ] User acceptance testing
- [ ] Deploy to production

---

## 4. Error Handling

Ensure proper error handling for all API calls:

```typescript
try {
  const response = await getApiClient().get('/api/endpoint');
  // Process response
} catch (error) {
  if (error instanceof AxiosError) {
    if (error.response?.status === 401) {
      // Handle unauthorized
      redirectToLogin();
    } else if (error.response?.status === 404) {
      // Handle not found
      console.error('Resource not found');
    } else {
      // Handle other errors
      console.error('API Error:', error.message);
    }
  }
}
```

---

## 5. Data Type Mappings

### Sensor Reading
```
API Response → Frontend Type
{
  node_id → nodeId,
  timestamp → timestamp (convert to Date),
  pH → pH,
  turbidity → turbidity,
  tds → tds,
  dissolved_oxygen → dissolvedOxygen,
  flow_rate → flowRate,
  pressure → pressure
}
```

### Alert
```
API Response → Frontend Type
{
  alert_id → id,
  node_id → nodeId,
  node_name → nodeName,
  severity → type (critical/warning/info),
  description → message,
  parameter_name → parameter,
  detected_value → value,
  threshold_value → threshold,
  timestamp → timestamp (convert to Date)
}
```

---

## 6. Performance Considerations

- **Caching**: Implement caching for network nodes that rarely change
- **Polling Interval**: Adjust sensor data polling based on network capacity
- **Batch Requests**: Combine multiple API calls when possible
- **WebSocket**: Use WebSockets for real-time updates instead of polling

---

## 7. Testing API Integration

```typescript
// Test file: src/services/__tests__/firebase.test.ts
import { sensorDataService, wqiService } from '../firebase';

describe('API Integration', () => {
  it('should fetch sensor readings', async () => {
    const reading = await sensorDataService.getLatestReadings('node-1');
    expect(reading).toHaveProperty('pH');
    expect(reading).toHaveProperty('turbidity');
  });

  it('should calculate WQI', async () => {
    const wqi = await wqiService.getNodeWQI('node-1');
    expect(wqi?.value).toBeGreaterThanOrEqual(0);
    expect(wqi?.value).toBeLessThanOrEqual(100);
  });
});
```

---

## 8. Contact & Support

For integration issues:
- Refer to individual team's API documentation
- Check error logs in browser console
- Verify API endpoint URLs in environment variables
- Contact the respective team lead

---

**Last Updated**: July 2024
**Status**: Template ready for team API integration
