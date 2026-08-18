import React from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  Layers,
  Cpu,
  Truck,
  AlertTriangle,
  Send,
  BarChart3,
  Sliders,
  Sparkles,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const {
    orders,
    exceptions,
    recommendations,
    currentRole,
    setCurrentRole
  } = useWarehouse();

  const pendingOrdersCount = orders.filter(o => o.status === 'Created' || o.status === 'Allocated').length;
  const openExceptionsCount = exceptions.filter(e => e.status !== 'Resolved').length;
  const pendingRecsCount = recommendations.filter(r => r.status === 'pending').length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, badge: pendingOrdersCount, badgeColor: 'bg-slate-800 text-white' },
    { id: 'inventory', label: 'Inventory', icon: Layers },
    { id: 'allocation', label: 'Smart Allocation', icon: Cpu, badge: pendingRecsCount > 0 ? `${pendingRecsCount} AI` : undefined, badgeColor: 'bg-amber-500 text-white' },
    { id: 'picking-packing', label: 'Picking & Packing', icon: Truck },
    { id: 'exceptions', label: 'Exceptions', icon: AlertTriangle, badge: openExceptionsCount > 0 ? openExceptionsCount : undefined, badgeColor: 'bg-red-600 text-white' },
    { id: 'dispatch', label: 'Dispatch', icon: Send },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Sliders },
  ];

  return (
    <aside className="w-64 bg-[#111827] text-slate-300 flex flex-col shrink-0 border-r border-slate-800 select-none min-h-screen">
      {/* Brand Zone */}
      <div className="h-16 px-5 flex items-center gap-3 border-b border-slate-800 bg-[#0B0F19]">
        <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-900 font-bold text-base tracking-tight font-mono-code">
          IQ
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-wider text-sm text-white font-mono-code">WAREHOUSE IQ</span>
            <span className="px-1.5 py-0.5 text-[9px] font-semibold bg-emerald-500/20 text-emerald-400 rounded border border-emerald-500/30">v3.4</span>
          </div>
          <span className="text-[11px] text-slate-400">Fashion Fulfillment OS</span>
        </div>
      </div>

      {/* Quick Role Selector */}
      <div className="px-3 py-2 border-b border-slate-800/80 bg-slate-900/50">
        <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-2 block mb-1">
          Active Operator View
        </label>
        <div className="flex bg-slate-950 p-1 rounded-md border border-slate-800 text-xs">
          {(['Warehouse Manager', 'Zone Picker', 'QC Specialist'] as const).map(role => (
            <button
              key={role}
              onClick={() => setCurrentRole(role)}
              className={`flex-1 py-1 px-1.5 rounded text-[10px] font-medium transition-colors text-center truncate ${
                currentRole === role
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title={`Switch to ${role}`}
            >
              {role.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        <div className="px-2 pb-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Operations
        </div>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-all group ${
                isActive
                  ? 'bg-slate-800 text-white font-semibold shadow-xs'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-slate-100'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full shrink-0 ${item.badgeColor || 'bg-slate-700 text-slate-200'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Smart Engine Status Widget */}
      <div className="p-3 mx-3 mb-3 rounded-lg bg-slate-900/90 border border-slate-800/90 text-xs">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[11px] font-semibold text-slate-200">Decision Engine</span>
          </div>
          <span className="inline-flex items-center px-1.5 py-0.2 text-[9px] font-semibold bg-emerald-500/20 text-emerald-400 rounded">
            Active
          </span>
        </div>
        <p className="text-[11px] text-slate-400 leading-snug">
          Prioritizing {orders.filter(o => o.priority === 'Critical').length} critical orders with stock shortage mitigation.
        </p>
      </div>

      {/* User Profile / Status Footer */}
      <div className="p-3 border-t border-slate-800 bg-[#0B0F19] flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white text-xs font-bold shrink-0 border border-slate-600">
            {currentRole === 'Warehouse Manager' ? 'WM' : currentRole === 'Zone Picker' ? 'ZP' : 'QC'}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-white truncate">Marcus Sterling</span>
            <span className="text-[10px] text-slate-400 truncate">{currentRole}</span>
          </div>
        </div>
        <div className="flex items-center gap-1" title="Station Online">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>
      </div>
    </aside>
  );
};
