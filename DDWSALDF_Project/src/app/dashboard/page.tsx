'use client';

import React, { useState, useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { StatsCard, Alert, Tabs, Badge, Loading } from '@/components/ui';
import { TimeSeriesLineChart, TimeSeriesAreaChart, ParameterBarChart } from '@/components/charts/TimeSeriesCharts';
import { AlertList, AlertSummary } from '@/components/alerts/AlertCard';
import { useDashboardData, useAlerts, useNetworkNodes, useZoneSummaries } from '@/hooks/useData';
import { NetworkNode, ZoneSummary } from '@/types';

const metricCards = [
  { key: 'voltage', label: 'Voltage', unit: 'V', color: 'primary' },
  { key: 'current', label: 'Current', unit: 'A', color: 'success' },
  { key: 'power', label: 'Power', unit: 'W', color: 'warning' },
  { key: 'temperature', label: 'Temperature', unit: '°C', color: 'danger' },
];

const HISTORY_WINDOW = 24;

function buildTrendData(nodes: NetworkNode[]) {
  const now = new Date();
  return Array.from({ length: HISTORY_WINDOW }, (_, index) => {
    const date = new Date(now);
    date.setHours(now.getHours() - (HISTORY_WINDOW - index));
    const entry: Record<string, number | string> = { time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) };
    entry.voltage = 220 + Math.sin(index / 3) * 5 + Math.random() * 2;
    entry.current = 3.6 + Math.cos(index / 4) * 0.5 + Math.random() * 0.2;
    entry.power = 820 + Math.sin(index / 2) * 40 + Math.random() * 15;
    entry.temperature = 50 + Math.cos(index / 5) * 3 + Math.random() * 1.5;
    return entry;
  });
}

function buildZoneSummaryCards(zones: ZoneSummary[]) {
  return zones.map((zone) => ({
    id: zone.id,
    title: zone.name,
    metrics: zone.aggregatedMetrics,
    score: zone.healthScore,
    alerts: zone.activeAlerts,
  }));
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const { data: dashboardData, loading: dashboardLoading } = useDashboardData();
  const { alerts, loading: alertsLoading, acknowledgeAlert } = useAlerts();
  const { nodes, loading: nodesLoading } = useNetworkNodes();
  const { zones, loading: zonesLoading } = useZoneSummaries();

  const loading = dashboardLoading || alertsLoading || nodesLoading || zonesLoading;

  const criticalAlerts = alerts.filter((a) => a.type === 'critical').length;
  const warningAlerts = alerts.filter((a) => a.type === 'warning').length;
  const infoAlerts = alerts.filter((a) => a.type === 'info').length;

  const summaryMetrics = dashboardData?.summaryMetrics ?? {
    systemHealth: dashboardData?.globalHealth ?? 88,
    activeAlerts: dashboardData?.activeAlerts ?? alerts.length,
    onlineDevices: dashboardData?.onlineDevices ?? nodes.filter((node) => node.status === 'online').length,
    totalDevices: dashboardData?.totalDevices ?? nodes.length,
    powerToday: (dashboardData?.summaryMetrics?.powerToday as number) ?? 860,
  };

  const trendData = useMemo(() => buildTrendData(nodes), [nodes]);

  const deviceStatusRows = useMemo(
    () => nodes.slice(0, 6),
    [nodes]
  );

  if (loading) {
    return (
      <Layout title="Smart Circuit Monitoring Dashboard">
        <Loading />
      </Layout>
    );
  }

  return (
    <Layout title="Smart Circuit Monitoring Dashboard">
      {criticalAlerts > 0 && (
        <div className="mb-6">
          <Alert
            type="error"
            title={`${criticalAlerts} Critical Alert${criticalAlerts > 1 ? 's' : ''}`}
            message="Immediate action required. Review the alerts section and investigate affected circuits."
          />
        </div>
      )}

      <div className="grid gap-4 grid-cols-1 xl:grid-cols-5 mb-8">
        <div className="xl:col-span-3 grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
          <StatsCard
            title="System Health"
            value={summaryMetrics.systemHealth}
            unit="%"
            color={summaryMetrics.systemHealth > 75 ? 'success' : summaryMetrics.systemHealth > 45 ? 'warning' : 'danger'}
            icon="💡"
          />
          <StatsCard
            title="Active Alerts"
            value={summaryMetrics.activeAlerts}
            unit=""
            color={summaryMetrics.activeAlerts > 0 ? 'warning' : 'success'}
            icon="🚨"
          />
          <StatsCard
            title="Online Devices"
            value={summaryMetrics.onlineDevices}
            color="primary"
            icon="🟢"
          />
          <StatsCard
            title="Total Circuits"
            value={summaryMetrics.totalDevices}
            color="info"
            icon="🔌"
          />
        </div>

        <div className="xl:col-span-2 grid gap-4 grid-cols-1 md:grid-cols-2">
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-400">Current Power</p>
                <p className="text-3xl font-semibold text-white">{summaryMetrics.powerToday} W</p>
              </div>
              <Badge label="Live" variant="success" size="md" />
            </div>
            <p className="text-sm text-gray-400">Real-time energy usage and load estimate.</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-400">Last updated</p>
                <p className="text-xl font-semibold text-white">{new Date().toLocaleTimeString()}</p>
              </div>
              <Badge label={dashboardData?.overallStatus ?? 'Healthy'} variant={dashboardData?.overallStatus === 'critical' ? 'danger' : dashboardData?.overallStatus === 'warning' ? 'warning' : 'success'} size="md" />
            </div>
            <p className="text-sm text-gray-400">Aggregated system status across all devices.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-4 mb-8">
        {metricCards.map((metric) => {
          const value = nodes[0]?.latestMetrics?.[metric.key] ?? '--';
          return (
            <div key={metric.key} className="bg-gray-900 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-400">{metric.label}</p>
                  <p className="text-3xl font-semibold text-white">{value}</p>
                </div>
                <span className="text-xl opacity-70">{metric.unit}</span>
              </div>
              <div className="text-sm text-gray-500">Live circuit measurement for the selected device.</div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-3 mb-8">
        <div className="xl:col-span-2">
          <TimeSeriesLineChart
            data={trendData}
            lines={[
              { key: 'power', color: '#F59E0B', name: 'Power (W)' },
              { key: 'current', color: '#22C55E', name: 'Current (A)' },
            ]}
            title="Power & Current Trend"
            height={360}
          />
        </div>
        <div className="space-y-4">
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Zone Summary</h3>
            <div className="space-y-3">
              {zones.slice(0, 3).map((zone) => (
                <div key={zone.id} className="bg-gray-950 rounded-xl p-4 border border-gray-800">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div>
                      <h4 className="text-white font-semibold">{zone.name}</h4>
                      <p className="text-xs text-gray-500">{zone.nodeCount} devices</p>
                    </div>
                    <Badge
                      label={`${zone.activeAlerts} Alerts`}
                      variant={zone.activeAlerts > 0 ? 'warning' : 'success'}
                      size="sm"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 text-sm text-gray-400">
                    <span>Health {zone.healthScore}%</span>
                    <span>Last update {new Date(zone.lastUpdate).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Live Status Feed</h3>
            <div className="space-y-3 text-sm text-gray-300">
              {(dashboardData?.latestEvents ?? []).slice(0, 5).map((event, idx) => (
                <div key={idx} className="rounded-xl p-3 bg-gray-950 border border-gray-800">
                  <div className="flex items-center justify-between gap-3">
                    <span>{event.title}</span>
                    <Badge variant={event.severity === 'critical' ? 'danger' : event.severity === 'warning' ? 'warning' : 'info'} label={event.severity.toUpperCase()} size="sm" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{event.detail}</p>
                  <p className="text-xs text-gray-500 mt-2">{new Date(event.timestamp).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Device Status</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
            <div className="grid gap-3">
              {deviceStatusRows.map((node) => (
                <div key={node.id} className="rounded-xl p-4 bg-gray-950 border border-gray-800 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-white font-semibold">{node.name}</h4>
                    <p className="text-sm text-gray-500">{node.zone}</p>
                  </div>
                  <div className="text-right">
                    <Badge label={node.status} variant={node.status === 'online' ? 'success' : node.status === 'warning' ? 'warning' : node.status === 'danger' ? 'danger' : 'info'} size="sm" />
                    <p className="text-xs text-gray-500 mt-1">{new Date(node.lastUpdate).toLocaleTimeString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Alert Summary</h3>
            <AlertSummary
              critical={criticalAlerts}
              warning={warningAlerts}
              info={infoAlerts}
              total={alerts.length}
            />
          </div>
        </div>
      </div>

      <div className="mb-8">
        <Tabs
          tabs={[
            { label: 'Overview', value: 'overview' },
            { label: 'Charts', value: 'charts' },
            { label: 'Alerts', value: 'alerts' },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
          variant="underline"
        >
          {activeTab === 'charts' && (
            <div className="grid gap-4 lg:grid-cols-2">
              <TimeSeriesAreaChart
                data={trendData}
                areaKey="power"
                title="Power Trend (Last 24h)"
                height={320}
                areaColor="#38BDF8"
              />
              <ParameterBarChart
                data={trendData}
                bars={[
                  { key: 'voltage', color: '#60A5FA', name: 'Voltage' },
                  { key: 'current', color: '#34D399', name: 'Current' },
                ]}
                title="Circuit Performance"
                height={320}
              />
            </div>
          )}
          {activeTab === 'alerts' && (
            <AlertList
              alerts={alerts}
              onAcknowledge={(alertId) => acknowledgeAlert(alertId, 'user123')}
              maxHeight="700px"
            />
          )}
        </Tabs>
      </div>
    </Layout>
  );
}
