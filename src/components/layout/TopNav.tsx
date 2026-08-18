import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  MapPin,
  Clock,
  Sparkles,
  RotateCcw,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Info,
  X,
  ArrowRight
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

interface TopNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSearchSelect?: (type: 'order' | 'product', id: string) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ activeTab, setActiveTab, onSearchSelect }) => {
  const {
    selectedDc,
    setSelectedDc,
    notifications,
    markNotificationAsRead,
    clearNotifications,
    simulateLiveOperations,
    resetToDemoState,
    batchAllocateAll,
    orders,
    products,
    setSelectedOrderId,
    setSelectedProductId
  } = useWarehouse();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchResults(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter search results
  const filteredOrders = searchQuery.trim()
    ? orders.filter(o =>
        o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.items.some(i => i.sku.toLowerCase().includes(searchQuery.toLowerCase()) || i.productName.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 4)
    : [];

  const filteredProducts = searchQuery.trim()
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.baseSku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.variants.some(v => v.sku.toLowerCase().includes(searchQuery.toLowerCase()) || v.binLocation.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 4)
    : [];

  const handleSelectOrder = (orderId: string) => {
    setSelectedOrderId(orderId);
    setActiveTab('orders');
    setShowSearchResults(false);
    setSearchQuery('');
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    setActiveTab('inventory');
    setShowSearchResults(false);
    setSearchQuery('');
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      {/* Left zone: Page Title & DC Location */}
      <div className="flex items-center gap-4">
        <h1 className="text-base font-bold text-slate-900 tracking-tight capitalize">
          {activeTab.replace('-', ' ')}
        </h1>
        <div className="h-4 w-px bg-slate-200" />
        
        {/* Facility Selector */}
        <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1.5 rounded-md border border-slate-200 transition-colors">
          <MapPin className="w-3.5 h-3.5 text-slate-500" />
          <select
            value={selectedDc}
            onChange={(e) => setSelectedDc(e.target.value)}
            className="bg-transparent border-none focus:outline-hidden text-xs font-medium text-slate-800 cursor-pointer pr-1"
          >
            <option value="DC-East (Main Fashion Hub - Chicago)">DC-East (Main Hub · Chicago)</option>
            <option value="DC-West (Express Annex - Reno)">DC-West (Express Annex · Reno)</option>
            <option value="DC-EU (Rotterdam Fashion DC)">DC-EU (Rotterdam Fashion DC)</option>
          </select>
        </div>

        {/* Live Operations Shift Clock */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-500 font-mono-code bg-slate-50 px-2.5 py-1.5 rounded border border-slate-200/80">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>Shift 01 · {currentTime || '08:30:00 AM'}</span>
        </div>
      </div>

      {/* Center zone: Global Search */}
      <div className="flex-1 max-w-md mx-6 relative" ref={searchRef}>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Order # (ORD-1024), SKU, Product, or Bin (A-12-B)..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchResults(true);
            }}
            onFocus={() => setShowSearchResults(true)}
            className="w-full pl-9 pr-8 py-1.5 bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-xs border border-slate-200 focus:border-slate-800 rounded-md focus:outline-hidden transition-all text-slate-800 placeholder-slate-400 font-mono-code"
          />
          {searchQuery && (
            <button
              onClick={() => { setSearchQuery(''); setShowSearchResults(false); }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Search Results Dropdown */}
        {showSearchResults && searchQuery.trim() && (
          <div className="absolute top-full mt-1 left-0 w-full bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden z-50 text-xs">
            <div className="p-2 border-b border-slate-100 bg-slate-50 flex items-center justify-between text-[11px] font-semibold text-slate-500">
              <span>Quick Lookup</span>
              <span>ESC to close</span>
            </div>

            {filteredOrders.length === 0 && filteredProducts.length === 0 ? (
              <div className="p-4 text-center text-slate-400 text-xs">
                No orders or SKUs found matching "{searchQuery}"
              </div>
            ) : (
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {filteredOrders.length > 0 && (
                  <div className="p-2">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                      Customer Orders
                    </div>
                    {filteredOrders.map(order => (
                      <button
                        key={order.id}
                        onClick={() => handleSelectOrder(order.id)}
                        className="w-full text-left p-2 hover:bg-slate-50 rounded flex items-center justify-between group transition-colors"
                      >
                        <div>
                          <div className="font-bold text-slate-800 font-mono-code flex items-center gap-2">
                            {order.orderNumber}
                            <span className={`text-[10px] px-1.5 py-0.2 rounded font-sans font-semibold ${
                              order.priority === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
                            }`}>
                              {order.priority}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500">{order.customerName} · {order.items.length} items</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-700 transition-colors" />
                      </button>
                    ))}
                  </div>
                )}

                {filteredProducts.length > 0 && (
                  <div className="p-2">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                      Fashion Catalog & Bins
                    </div>
                    {filteredProducts.map(prod => (
                      <button
                        key={prod.id}
                        onClick={() => handleSelectProduct(prod.id)}
                        className="w-full text-left p-2 hover:bg-slate-50 rounded flex items-center justify-between group transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <img src={prod.imageUrl} alt={prod.name} className="w-7 h-7 rounded object-cover border border-slate-200" />
                          <div>
                            <div className="font-semibold text-slate-800">{prod.name}</div>
                            <div className="text-[11px] text-slate-500 font-mono-code">{prod.baseSku} · {prod.variants.length} SKU variants</div>
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-700 transition-colors" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right zone: Simulation Actions & Notifications */}
      <div className="flex items-center gap-2.5">
        {/* Quick Simulation Triggers for Hackathon Demo */}
        <button
          onClick={simulateLiveOperations}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 rounded-md text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
          title="Simulate incoming rush of orders to see smart priority recalculation"
        >
          <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
          <span className="hidden sm:inline">Simulate Rush</span>
        </button>

        <button
          onClick={batchAllocateAll}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
          title="Run Smart Priority Stock Allocation across all orders"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Auto-Allocate</span>
        </button>

        {/* Notifications Popover */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md relative transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full ring-2 ring-white animate-pulse"></span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden z-50 text-xs">
              <div className="p-3 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-800">Operational Alerts</span>
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.2 text-[10px] font-semibold bg-red-100 text-red-700 rounded-full">
                      {unreadCount} unread
                    </span>
                  )}
                </div>
                <button
                  onClick={clearNotifications}
                  className="text-[11px] text-slate-500 hover:text-slate-800"
                >
                  Clear all
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-slate-400 text-xs">
                    No active notifications. System healthy.
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      onClick={() => markNotificationAsRead(notif.id)}
                      className={`p-3 transition-colors cursor-pointer ${
                        notif.read ? 'bg-white hover:bg-slate-50' : 'bg-amber-50/40 hover:bg-amber-50/70'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {notif.type === 'error' && <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />}
                        {notif.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />}
                        {notif.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                        {notif.type === 'info' && <Info className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-0.5">
                            <span className="font-semibold text-slate-900 truncate">{notif.title}</span>
                            <span className="text-[10px] text-slate-400">{notif.time}</span>
                          </div>
                          <p className="text-[11px] text-slate-600 leading-snug">{notif.message}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Demo State Reset Button */}
        <button
          onClick={resetToDemoState}
          className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
          title="Reset demo data to initial state"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
