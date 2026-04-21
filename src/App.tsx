/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Layout from './components/Layout';
import Header from './components/Header';
import Overview from './components/Overview';
import Machines from './components/Machines';
import { mockShift } from './lib/mockData';

export default function App() {
  const [activeView, setActiveView] = React.useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Overview />;
      case 'machines':
        return <Machines />;
      case 'analytics':
        return (
          <div className="flex-1 flex flex-col items-center justify-center text-text-secondary bg-surface m-6 rounded-sm border border-border">
            <h3 className="text-xl font-light serif mb-2 text-text-primary">Detailed Analytics</h3>
            <p className="text-xs uppercase tracking-widest font-bold">Advanced reporting modules</p>
          </div>
        );
      case 'downtime':
        return (
           <div className="flex-1 flex flex-col items-center justify-center text-text-secondary bg-surface m-6 rounded-sm border border-border">
            <h3 className="text-xl font-light serif mb-2 text-text-primary">Downtime Analysis</h3>
            <p className="text-xs uppercase tracking-widest font-bold">Root cause diagnostic tools</p>
          </div>
        );
      default:
        return <Overview />;
    }
  };

  const getTitle = () => {
    switch (activeView) {
      case 'dashboard': return 'Operational Overview';
      case 'machines': return 'Machine Fleet Status';
      case 'analytics': return 'Production Analytics';
      case 'downtime': return 'Downtime Tracking';
      case 'schedule': return 'Shift Planning';
      case 'team': return 'Operator Management';
      default: return 'Dashboard';
    }
  };

  return (
    <Layout activeView={activeView} setActiveView={setActiveView}>
      <Header title={getTitle()} shift={mockShift} />
      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-0 flex flex-col"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Power BI inspired Status Bar */}
      <footer className="h-8 bg-surface-muted border-t border-border px-6 flex items-center justify-between shrink-0 text-[9px] font-bold text-zinc-600 z-40 uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
            <span>Cloud Sync Active</span>
          </div>
          <div className="h-3 w-px bg-border" />
          <span>Last Refresh: 14:02 PM</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Target OEE: <strong className="text-text-primary">75.0%</strong></span>
          <div className="h-3 w-px bg-border" />
          <span className="tracking-widest">v2.1.0 · OLSTRAL Enterprise</span>
        </div>
      </footer>
    </Layout>
  );
}
