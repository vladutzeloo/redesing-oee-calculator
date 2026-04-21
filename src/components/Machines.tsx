/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Settings, Play, Pause, Power, User, Package, Clock, AlertCircle, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { mockMachines } from '../lib/mockData';
import { Machine } from '../types';

const MachineCard = ({ machine }: { machine: Machine, key?: string }) => {
  const statusColors = {
    running: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    idle: 'text-zinc-500 bg-zinc-800/40 border-zinc-700/50',
    stopped: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    offline: 'text-zinc-600 bg-zinc-900 border-border',
  };

  const statusIcons = {
    running: <Play size={10} fill="currentColor" />,
    idle: <Pause size={10} fill="currentColor" />,
    stopped: <Power size={10} />,
    offline: <Power size={10} />,
  };

  return (
    <div className="bg-surface rounded-sm border border-border flex flex-col hover:border-brand-primary transition-all group shadow-sm relative overflow-hidden">
      {/* Dynamic Status Vertical Bar */}
      <div className={cn(
        "absolute top-0 left-0 w-1 h-full",
        machine.status === 'running' ? "bg-emerald-500" : machine.status === 'stopped' ? "bg-rose-500" : "bg-zinc-700"
      )} />

      <div className="p-4 border-b border-border bg-surface-muted/50">
        <div className="flex justify-between items-start gap-3">
          <div className="min-w-0 flex-1">
            <h4 className="font-bold text-text-primary text-[12px] uppercase tracking-tight truncate serif">
              {machine.name}
            </h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[9px] text-zinc-600 font-mono tracking-tighter">{machine.id}</span>
              <div className="w-1 h-1 rounded-full bg-zinc-800" />
              <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest leading-none">
                {machine.operator || 'Standby'}
              </span>
            </div>
          </div>
          <div className={cn(
            "flex items-center gap-1.5 px-2 py-0.5 rounded-sm text-[9px] font-black uppercase tracking-widest border transition-colors shrink-0",
            statusColors[machine.status]
          )}>
            {statusIcons[machine.status]}
            {machine.status}
          </div>
        </div>
      </div>

      <div className="p-4 pt-5 space-y-5 flex-1">
        {/* Performance Section */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-bold text-zinc-600 tracking-[0.2em] mb-1">Effectiveness</span>
            <div className="flex items-baseline gap-1">
              <span className={cn(
                 "text-4xl font-light serif transition-colors",
                 machine.oee > 80 ? "text-emerald-500" : machine.oee > 60 ? "text-brand-primary" : "text-rose-500"
              )}>
                {machine.oee}
              </span>
              <span className="text-sm font-medium text-zinc-600">%</span>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-2 text-[10px]">
              <span className="text-zinc-600 font-bold uppercase tracking-tighter">Avail.</span>
              <span className="font-mono text-text-primary bg-zinc-900 border border-border px-1.5 py-0.5 rounded-sm">{machine.availability}%</span>
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <span className="text-zinc-600 font-bold uppercase tracking-tighter text-right">Qual.</span>
              <span className="font-mono text-text-primary bg-zinc-900 border border-border px-1.5 py-0.5 rounded-sm">{machine.quality}%</span>
            </div>
          </div>
        </div>

        {/* Visual Progress Container */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest text-zinc-600">
            <span>Shift Performance</span>
            <span>Target 85%</span>
          </div>
          <div className="h-1.5 w-full bg-black rounded-full overflow-hidden border border-border/50">
            <div 
              className={cn(
                "h-full rounded-full transition-all duration-1000 ease-out",
                machine.oee > 80 ? "bg-emerald-500" : machine.oee > 60 ? "bg-brand-primary" : "bg-rose-500"
              )} 
              style={{ width: `${machine.oee}%` }} 
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-zinc-900/30 p-2 border border-border rounded-sm flex items-center gap-3">
             <div className="text-emerald-500/40"><Package size={14} /></div>
             <div>
               <p className="text-[9px] uppercase font-bold text-zinc-600 tracking-wider">OK Parts</p>
               <p className="text-xs font-mono font-bold text-text-primary">{machine.okParts}</p>
             </div>
          </div>
          <div className="bg-zinc-900/30 p-2 border border-border rounded-sm flex items-center gap-3">
             <div className="text-rose-500/40"><AlertCircle size={14} /></div>
             <div>
               <p className="text-[9px] uppercase font-bold text-zinc-600 tracking-wider">Scrap</p>
               <p className="text-xs font-mono font-bold text-text-primary">{machine.nokParts}</p>
             </div>
          </div>
        </div>
      </div>

      {/* Footer Meta / Action */}
      <div className="px-4 py-2 bg-black/40 border-t border-border flex justify-between items-center group-hover:bg-black/60 transition-colors">
        <div className="flex items-center gap-2 text-[9px] font-bold text-zinc-600 uppercase tracking-widest">
           <Clock size={10} />
           <span>Live Update</span>
        </div>
        <button className="flex items-center gap-1 text-[9px] font-bold text-brand-primary uppercase tracking-widest hover:text-indigo-400 transition-colors">
           Metrics
           <ChevronRight size={10} />
        </button>
      </div>
    </div>
  );
}

export default function Machines() {
  return (
    <div className="p-6 space-y-6 overflow-y-auto bg-background">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">Machine Fleet Overview</h3>
          <p className="text-[10px] text-zinc-600 font-medium uppercase tracking-widest mt-1">Real-time status tracking</p>
        </div>
        <div className="flex items-center gap-2">
           <select className="bg-surface border border-border rounded px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-text-primary focus:ring-1 focus:ring-brand-primary outline-none cursor-pointer">
             <option>All Assets</option>
             <option>Injection Molding</option>
             <option>CNC Machines</option>
             <option>Packaging</option>
           </select>
           <div className="h-4 w-px bg-border mx-1" />
           <div className="flex bg-surface border border-border p-0.5 rounded">
             <button className="px-2 py-1 bg-zinc-800 rounded shadow-sm text-[9px] font-black uppercase text-text-primary tracking-widest">Grid</button>
             <button className="px-2 py-1 text-[9px] font-black uppercase text-zinc-600 tracking-widest">List</button>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {mockMachines.map((m) => (
          <MachineCard key={m.id} machine={m} />
        ))}
        {/* Placeholder for adding new */}
        <button className="border border-dashed border-border rounded-sm p-8 flex flex-col items-center justify-center text-zinc-700 hover:border-brand-primary hover:text-brand-primary transition-all bg-zinc-900/10">
          <div className="w-10 h-10 rounded-sm bg-zinc-900 border border-border flex items-center justify-center mb-2">
            <span className="text-xl">+</span>
          </div>
          <span className="text-[9px] font-black uppercase tracking-[0.2em]">Add Asset</span>
        </button>
      </div>
    </div>
  );
}
