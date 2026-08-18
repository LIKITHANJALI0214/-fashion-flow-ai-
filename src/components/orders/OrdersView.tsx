import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  ArrowUpDown,
  Sparkles,
  Eye,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Package,
  Truck,
  Send
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';
import { OrderStatus, OrderPriority } from '../../types';
import { OrderDetailsModal } from './OrderDetailsModal';
import { CreateOrderModal } from './CreateOrderModal';

export const OrdersView: React.FC = () => {
  const {
    orders,
    selectedOrderId,
    setSelectedOrderId,
    allocateOrder,
    batchAllocateAll
  } = useWarehouse();

  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredOrders = orders.filter(order => {
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || order.priority === priorityFilter;
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchFilter.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      order.items.some(i => i.productName.toLowerCase().includes(searchFilter.toLowerCase()) || i.sku.toLowerCase().includes(searchFilter.toLowerCase()));

    return matchesStatus && matchesPriority && matchesSearch;
  });

  const statuses: Array<OrderStatus | 'All'> = [
    'All',
    'Created',
    'Allocated',
    'Picking',
    'Packing',
    'Quality Check',
    'Ready',
    'Dispatched',
    'Exception'
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Order Management & Fulfillment Queue</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitor real-time fulfillment pipeline, prioritize rush SLAs, and manage stock allocations.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={batchAllocateAll}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors border border-slate-200 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Auto-Allocate All</span>
          </button>

          <button
            onClick={() => setShowCreateModal(true)}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Customer Order</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
        {/* Status Tab Pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs">
          {statuses.map(st => {
            const count = st === 'All' ? orders.length : orders.filter(o => o.status === st).length;
            const isSelected = statusFilter === st;
            return (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-md font-medium transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                }`}
              >
                <span>{st}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono-code ${
                  isSelected ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by Order #, Customer, or SKU..."
              value={searchFilter}
              onChange={e => setSearchFilter(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs focus:bg-white focus:outline-hidden"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-slate-400 text-xs shrink-0">Priority:</span>
            <select
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
              className="p-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-medium cursor-pointer"
            >
              <option value="All">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Master Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Garment Items</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">SLA Risk</th>
                <th className="py-3 px-4">Fulfillment Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 text-xs">
                    No orders matching selected criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map(order => {
                  const totalGarmentQty = order.items.reduce((s, i) => s + i.quantity, 0);
                  const totalAllocatedQty = order.items.reduce((s, i) => s + i.allocatedQuantity, 0);
                  const isShort = totalAllocatedQty < totalGarmentQty && order.status === 'Allocated';

                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                      onClick={() => setSelectedOrderId(order.id)}
                    >
                      {/* Order Number */}
                      <td className="py-3.5 px-4 font-mono-code font-bold text-slate-900">
                        {order.orderNumber}
                        <div className="text-[10px] text-slate-400 font-sans font-normal">{order.orderDate}</div>
                      </td>

                      {/* Customer */}
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-800">{order.customerName}</div>
                        <div className="text-[11px] text-slate-500">{order.customerType}</div>
                      </td>

                      {/* Items */}
                      <td className="py-3.5 px-4">
                        <div className="text-slate-800 font-medium">
                          {order.items.length} {order.items.length === 1 ? 'line item' : 'line items'} ({totalGarmentQty} units)
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono-code truncate max-w-xs">
                          {order.items.map(i => `${i.color} ${i.size}`).join(', ')}
                        </div>
                      </td>

                      {/* Priority */}
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold ${
                          order.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                          order.priority === 'High' ? 'bg-amber-100 text-amber-800' :
                          order.priority === 'Medium' ? 'bg-blue-100 text-blue-800' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {order.priority}
                        </span>
                      </td>

                      {/* SLA */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span className={`font-mono-code text-[11px] font-semibold ${
                            order.slaRiskLevel === 'Breached' ? 'text-red-600' :
                            order.slaRiskLevel === 'At Risk' ? 'text-amber-700' :
                            'text-slate-600'
                          }`}>
                            {order.slaMinutesRemaining > 0 ? `${order.slaMinutesRemaining}m left` : 'Breached'}
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            order.status === 'Created' ? 'bg-slate-100 text-slate-700 border border-slate-200' :
                            order.status === 'Allocated' ? (isShort ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-blue-100 text-blue-800') :
                            order.status === 'Picking' ? 'bg-purple-100 text-purple-800' :
                            order.status === 'Packing' ? 'bg-indigo-100 text-indigo-800' :
                            order.status === 'Quality Check' ? 'bg-teal-100 text-teal-800' :
                            order.status === 'Ready' ? 'bg-emerald-100 text-emerald-800' :
                            order.status === 'Dispatched' ? 'bg-slate-900 text-white' :
                            'bg-red-100 text-red-800 border border-red-200'
                          }`}>
                            {order.status}
                          </span>
                          {isShort && (
                            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200" title="Shortage partial allocation">
                              Short ({totalAllocatedQty}/{totalGarmentQty})
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-right" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          {order.status === 'Created' ? (
                            <button
                              onClick={() => allocateOrder(order.id)}
                              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                            >
                              <Sparkles className="w-3 h-3 text-amber-400" />
                              <span>Allocate</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => setSelectedOrderId(order.id)}
                              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                            >
                              <Eye className="w-3 h-3" />
                              <span>View</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Order Details Modal */}
      {selectedOrderId && (
        <OrderDetailsModal
          orderId={selectedOrderId}
          onClose={() => setSelectedOrderId(null)}
        />
      )}

      {/* Create Order Modal */}
      {showCreateModal && (
        <CreateOrderModal
          onClose={() => setShowCreateModal(false)}
        />
      )}
    </div>
  );
};
