/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Bell, User, Clock, RefreshCcw } from 'lucide-react';
import { ShiftSummary } from '../types';

interface HeaderProps {
  title: string;
  shift: ShiftSummary;
}

export default function Header({ title, shift }: HeaderProps) {
  const [now, setNow] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 border-b border-border bg-surface-muted px-6 flex items-center justify-between shrink-0 z-40">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-medium text-text-primary tracking-tight serif">{title}</h1>
        <div className="h-6 w-px bg-border mx-2 hidden sm:block" />
        <div className="hidden lg:flex items-center gap-2 bg-background px-3 py-1.5 rounded border border-border">
          <Search className="w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search resources..." 
            className="bg-transparent border-none outline-none text-[11px] w-48 text-text-primary placeholder:text-zinc-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex flex-col items-end">
          <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-text-secondary">
            <Clock className="w-3 h-3" />
            <span>{shift.currentShift}</span>
            <span className="opacity-50">({shift.startTime} - {shift.endTime})</span>
          </div>
          <div className="font-mono text-sm font-bold text-brand-primary">
            {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 text-text-secondary hover:bg-surface rounded transition-colors relative">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-brand-primary rounded-full shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
          </button>
          <button className="p-2 text-text-secondary hover:bg-surface rounded transition-colors">
            <RefreshCcw size={18} />
          </button>
          <div className="h-8 w-px bg-border mx-1" />
          <button className="flex items-center gap-2 p-1.5 hover:bg-surface rounded transition-colors">
            <div className="w-8 h-8 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center text-text-primary text-[10px] font-bold">
              VV
            </div>
            <span className="hidden sm:inline text-xs font-semibold text-text-primary">Vlad Florea</span>
          </button>
        </div>
      </div>
    </header>
  );
}
