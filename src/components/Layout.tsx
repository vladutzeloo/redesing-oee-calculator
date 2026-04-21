/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  BarChart3, 
  AlertTriangle, 
  Calendar,
  Box,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  setActiveView: (view: string) => void;
}

export default function Layout({ children, activeView, setActiveView }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'machines', label: 'Machines', icon: Box },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'downtime', label: 'Downtime', icon: AlertTriangle },
    { id: 'schedule', label: 'Shift Schedule', icon: Calendar },
    { id: 'team', label: 'Operators', icon: Users },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-text-primary">
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-black border-r border-border transition-all duration-300 ease-in-out flex flex-col z-50",
          isSidebarOpen ? "w-64" : "w-16"
        )}
      >
        <div className="p-4 border-b border-border flex items-center justify-between h-16 shrink-0">
          {isSidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-brand-primary flex items-center justify-center">
                <BarChart3 className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-text-primary text-lg tracking-tight serif">OEE Insights</span>
            </div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 rounded hover:bg-surface text-text-secondary"
          >
            {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveView(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded transition-all group",
                    activeView === item.id 
                      ? "bg-surface-muted text-brand-primary font-semibold border-l-2 border-brand-primary rounded-none" 
                      : "text-text-secondary hover:bg-surface-muted hover:text-text-primary"
                  )}
                >
                  <item.icon className={cn(
                    "w-5 h-5 shrink-0",
                    activeView === item.id ? "text-brand-primary" : "text-text-secondary group-hover:text-text-primary"
                  )} />
                  {isSidebarOpen && <span className="truncate text-xs font-medium uppercase tracking-wider">{item.label}</span>}
                  {isSidebarOpen && activeView === item.id && (
                    <ChevronRight className="ml-auto w-4 h-4 opacity-50" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-border shrink-0">
          <button className={cn(
            "w-full flex items-center gap-3 px-3 py-2 rounded text-text-secondary hover:bg-surface-muted hover:text-text-primary",
            !isSidebarOpen && "justify-center"
          )}>
            <Settings className="w-5 h-5 shrink-0" />
            {isSidebarOpen && <span className="text-xs uppercase font-medium">Settings</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-background">
        {children}
      </main>
    </div>
  );
}
