/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Machine, ShiftSummary, DowntimeEvent } from '../types';

export const mockMachines: Machine[] = [
  {
    id: 'm1',
    name: 'Injection Molding A1',
    status: 'running',
    oee: 84,
    availability: 92,
    performance: 95,
    quality: 96,
    lastUpdated: new Date().toISOString(),
    activeOrder: 'ORD-2024-001',
    operator: 'John Doe',
    okParts: 1450,
    nokParts: 12,
  },
  {
    id: 'm2',
    name: 'CNC Lathe B2',
    status: 'idle',
    oee: 62,
    availability: 70,
    performance: 88,
    quality: 99,
    lastUpdated: new Date().toISOString(),
    activeOrder: 'ORD-2024-045',
    operator: 'Jane Smith',
    okParts: 420,
    nokParts: 2,
  },
  {
    id: 'm3',
    name: 'Robot Cell C3',
    status: 'stopped',
    oee: 45,
    availability: 50,
    performance: 90,
    quality: 100,
    lastUpdated: new Date().toISOString(),
    activeOrder: 'ORD-2024-012',
    operator: 'Mike Johnson',
    okParts: 890,
    nokParts: 0,
  },
  {
    id: 'm4',
    name: 'Assembly Line D1',
    status: 'running',
    oee: 91,
    availability: 95,
    performance: 98,
    quality: 98,
    lastUpdated: new Date().toISOString(),
    activeOrder: 'ORD-2024-008',
    operator: 'Sarah Wilson',
    okParts: 2100,
    nokParts: 45,
  },
  {
    id: 'm5',
    name: 'Packaging Line E2',
    status: 'running',
    oee: 78,
    availability: 85,
    performance: 92,
    quality: 100,
    lastUpdated: new Date().toISOString(),
    activeOrder: 'ORD-2024-033',
    operator: 'Peter Parker',
    okParts: 120,
    nokParts: 0,
  },
  {
    id: 'm6',
    name: 'Quality Station S1',
    status: 'offline',
    oee: 0,
    availability: 0,
    performance: 0,
    quality: 0,
    lastUpdated: new Date().toISOString(),
    okParts: 0,
    nokParts: 0,
  },
];

export const mockShift: ShiftSummary = {
  currentShift: 'Morning Shift',
  startTime: '06:00:00',
  endTime: '14:00:00',
  totalOkParts: 5280,
  totalNokParts: 59,
  avgOee: 74,
  totalDowntimeMinutes: 142,
};

export const mockDowntime: DowntimeEvent[] = [
  { category: 'Tool Change', minutes: 45, color: '#3b82f6' },
  { category: 'Material Shortage', minutes: 32, color: '#ef4444' },
  { category: 'Maintenance', minutes: 28, color: '#f59e0b' },
  { category: 'Break Speed', minutes: 22, color: '#10b981' },
  { category: 'Other', minutes: 15, color: '#6b7280' },
];
