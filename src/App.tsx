import React, { useState } from 'react';
import { WarehouseProvider, useWarehouse } from './context/WarehouseContext';
import { Sidebar } from './components/layout/Sidebar';
import { TopNav } from './components/layout/TopNav';
import { DashboardView } from './components/dashboard/DashboardView';
import { OrdersView } from './components/orders/OrdersView';
import { InventoryView } from './components/inventory/InventoryView';
import { SmartAllocationView } from './components/allocation/SmartAllocationView';
import { PickingPackingView } from './components/picking/PickingPackingView';
import { ExceptionsView } from './components/exceptions/ExceptionsView';
import { DispatchView } from './components/dispatch/DispatchView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { SettingsView } from './components/settings/SettingsView';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

const MainLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const { notifications, markNotificationAsRead } = useWarehouse();

  // Find newest unread notification to show as transient banner toast if recent
  const latestUnreadToast = notifications.find(n => !n.read);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F8F9FA] text-[#1E293B]">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <TopNav activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Global Toast Floating Notification */}
        {latestUnreadToast && (
          <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-slate-900 text-white p-3.5 rounded-xl shadow-2xl border border-slate-800 flex items-start gap-3 animate-in fade-in slide-in-from-bottom-3 duration-200">
            {latestUnreadToast.type === 'error' && <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />}
            {latestUnreadToast.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />}
            {latestUnreadToast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
            {latestUnreadToast.type === 'info' && <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />}
            <div className="flex-1 min-w-0 text-xs">
              <div className="font-bold">{latestUnreadToast.title}</div>
              <div className="text-slate-300 text-[11px] leading-snug mt-0.5">{latestUnreadToast.message}</div>
            </div>
            <button
              onClick={() => markNotificationAsRead(latestUnreadToast.id)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Scrollable View Area */}
        <main className="flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && <DashboardView setActiveTab={setActiveTab} />}
          {activeTab === 'orders' && <OrdersView />}
          {activeTab === 'inventory' && <InventoryView />}
          {activeTab === 'allocation' && <SmartAllocationView />}
          {activeTab === 'picking-packing' && <PickingPackingView />}
          {activeTab === 'exceptions' && <ExceptionsView />}
          {activeTab === 'dispatch' && <DispatchView />}
          {activeTab === 'analytics' && <AnalyticsView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <WarehouseProvider>
      <MainLayout />
    </WarehouseProvider>
  );
}
