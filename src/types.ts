/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Machine {
  id: string;
  name: string;
  status: 'running' | 'idle' | 'stopped' | 'offline';
  oee: number;
  availability: number;
  performance: number;
  quality: number;
  lastUpdated: string;
  activeOrder?: string;
  operator?: string;
  okParts: number;
  nokParts: number;
}

export interface ShiftSummary {
  currentShift: string;
  startTime: string;
  endTime: string;
  totalOkParts: number;
  totalNokParts: number;
  avgOee: number;
  totalDowntimeMinutes: number;
}

export interface DowntimeEvent {
  category: string;
  minutes: number;
  color: string;
}
