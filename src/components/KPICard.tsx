/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isUp: boolean;
  };
  color?: string;
  isAccent?: boolean;
}

export default function KPICard({ title, value, unit, icon: Icon, trend, color, isAccent }: KPICardProps) {
  return (
    <div className={cn(
      "bg-surface p-4 rounded-sm border border-border shadow-sm transition-all hover:bg-zinc-900/50",
      isAccent && "border-l-4 border-l-brand-primary"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className="text-zinc-600">
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <div className={cn(
            "flex items-center gap-1 text-[10px] font-bold",
            trend.isUp ? "text-emerald-500" : "text-rose-500"
          )}>
            {trend.isUp ? "▲" : "▼"} {trend.value}%
          </div>
        )}
      </div>
      
      <div>
        <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-1">{title}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-light text-text-primary tracking-tight serif">{value}</span>
          {unit && <span className="text-[10px] font-medium text-zinc-600 uppercase tracking-wider">{unit}</span>}
        </div>
      </div>
    </div>
  );
}
