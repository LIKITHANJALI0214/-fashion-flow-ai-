import React from 'react';
import {
  X,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Sparkles,
  Package,
  User,
  MapPin,
  Calendar,
  Layers,
  ArrowRight,
  Printer,
  Truck,
  ShieldCheck,
  Send
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';
import { OrderStatus } from '../../types';

interface OrderDetailsModalProps {
  orderId: string;
  onClose: () => void;
}

export const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({ orderId, onClose }) => {
  const {
    orders,
    allocateOrder,
    updateOrderStatus,
    packOrderItems,
    qcApproveOrder,
    addToast
  } = useWarehouse();

  const order = orders.find(o => o.id === orderId);

  if (!order) return null;

  const fulfillmentSteps: OrderStatus[] = [
    'Created',
    'Allocated',
    'Picking',
    'Packing',
    'Quality Check',
    'Ready',
    'Dispatched'
  ];

  const getStepStatus = (step: OrderStatus) => {
    if (order.status === 'Exception') {
      return step === 'Created' || step === 'Allocated' ? 'completed' : 'error';
    }
    const currentIndex = fulfillmentSteps.indexOf(order.status);
    const stepIndex = fulfillmentSteps.indexOf(step);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'upcoming';
  };

  const handlePrintSlip = () => {
    addToast('Packing Slip Sent to Printer', `Dispatched to Station #01 thermal label printer for #${order.orderNumber}`, 'info');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-4 px-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="font-mono-code font-bold text-base tracking-tight">{order.orderNumber}</div>
            <span className={`px-2 py-0.5 text-xs font-bold rounded ${
              order.priority === 'Critical' ? 'bg-red-600 text-white' :
              order.priority === 'High' ? 'bg-amber-500 text-slate-900' :
              order.priority === 'Medium' ? 'bg-blue-500 text-white' :
              'bg-slate-700 text-slate-200'
            }`}>
              {order.priority} Priority
            </span>
            <span className={`px-2 py-0.5 text-xs font-medium rounded ${
              order.status === 'Dispatched' ? 'bg-emerald-500/20 text-emerald-300' :
              order.status === 'Exception' ? 'bg-red-500/20 text-red-300' :
              'bg-slate-800 text-slate-300'
            }`}>
              {order.status}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintSlip}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Print Packing Slip & Barcode"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Customer & SLA summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Customer</span>
              <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                {order.customerName}
              </div>
              <div className="text-slate-500">{order.customerEmail}</div>
              <span className="inline-block mt-1 px-1.5 py-0.5 text-[9px] font-semibold bg-slate-200 text-slate-700 rounded">
                {order.customerType}
              </span>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Destination</span>
              <div className="text-slate-700 flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{order.shippingAddress}</span>
              </div>
              {order.carrier && (
                <div className="text-slate-500 mt-1 font-mono-code">Carrier: {order.carrier} · {order.trackingNumber}</div>
              )}
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">SLA & Timing</span>
              <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Target: {order.slaTarget}</span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded font-mono-code ${
                  order.slaRiskLevel === 'Breached' ? 'bg-red-100 text-red-700' :
                  order.slaRiskLevel === 'At Risk' ? 'bg-amber-100 text-amber-800' :
                  'bg-emerald-100 text-emerald-800'
                }`}>
                  {order.slaMinutesRemaining > 0 ? `${order.slaMinutesRemaining}m remaining (${order.slaRiskLevel})` : `Breached by ${Math.abs(order.slaMinutesRemaining)}m`}
                </span>
              </div>
            </div>
          </div>

          {/* Fulfillment Pipeline Progression */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              Fulfillment Pipeline Timeline
            </h4>
            <div className="flex items-center justify-between relative">
              <div className="absolute top-3.5 left-4 right-4 h-0.5 bg-slate-200 -z-0" />
              {fulfillmentSteps.map((step, idx) => {
                const status = getStepStatus(step);
                return (
                  <div key={step} className="flex flex-col items-center relative z-10 text-center px-1">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                      status === 'completed' ? 'bg-slate-900 text-white' :
                      status === 'current' ? 'bg-amber-500 text-white ring-4 ring-amber-100' :
                      status === 'error' ? 'bg-red-500 text-white' :
                      'bg-slate-200 text-slate-500'
                    }`}>
                      {status === 'completed' ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>
                    <span className={`text-[10px] font-semibold mt-1.5 whitespace-nowrap ${
                      status === 'current' ? 'text-slate-900 font-bold' : 'text-slate-500'
                    }`}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Smart Decision Engine Panel (The Key Highlight!) */}
          {order.smartDecision && (
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-amber-500 text-white rounded">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-bold text-amber-950 text-xs">Smart Allocation Decision Engine</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-200/80 text-amber-900 rounded">
                  Stock Shortage Managed
                </span>
              </div>

              <div className="text-xs text-slate-700 bg-white p-3 rounded-lg border border-amber-200/60 space-y-1.5">
                <div className="flex items-center gap-4 font-mono-code text-xs">
                  <span>Required: <strong className="text-slate-900">{order.smartDecision.requiredQty} units</strong></span>
                  <span>Available in Active Bin: <strong className="text-emerald-700">{order.smartDecision.availableQty} units</strong></span>
                  <span>Shortage: <strong className="text-red-600">{order.smartDecision.requiredQty - order.smartDecision.availableQty} units</strong></span>
                </div>
                <p className="text-[11px] text-slate-600 pt-1">
                  <strong>Decision:</strong> {order.smartDecision.recommendation}
                </p>
                {order.smartDecision.actionTaken && (
                  <p className="text-[10px] text-emerald-700 font-medium font-mono-code">
                    ✔ Action Recorded: {order.smartDecision.actionTaken}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Items Table */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Garment Order Items ({order.items.length})
              </h4>
              <span className="text-xs font-bold text-slate-900 font-mono-code">
                Total: ${order.totalAmount.toFixed(2)}
              </span>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                  <tr>
                    <th className="py-2 px-3">Product</th>
                    <th className="py-2 px-3">SKU</th>
                    <th className="py-2 px-3">Color & Size</th>
                    <th className="py-2 px-3">Bin Location</th>
                    <th className="py-2 px-3 text-center">Req / Alloc / Picked</th>
                    <th className="py-2 px-3 text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {order.items.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2.5">
                          <img src={item.imageUrl} alt={item.productName} className="w-8 h-8 rounded object-cover border border-slate-200 shrink-0" />
                          <div className="font-semibold text-slate-900">{item.productName}</div>
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-mono-code text-slate-600 text-[11px]">{item.sku}</td>
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full border border-slate-300 shrink-0"
                            style={{ backgroundColor: item.colorHex }}
                            title={item.color}
                          />
                          <span className="text-slate-700">{item.color}</span>
                          <span className="px-1.5 py-0.2 bg-slate-100 text-slate-800 font-bold rounded font-mono-code text-[10px]">
                            {item.size}
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-800 font-mono-code font-semibold rounded border border-slate-200 text-[11px]">
                          {item.binLocation}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-center font-mono-code">
                        <span className="text-slate-900 font-bold">{item.quantity}</span>
                        <span className="text-slate-400"> / </span>
                        <span className={item.allocatedQuantity < item.quantity ? 'text-red-600 font-bold' : 'text-emerald-700 font-bold'}>
                          {item.allocatedQuantity}
                        </span>
                        <span className="text-slate-400"> / </span>
                        <span className="text-slate-700">{item.pickedQuantity}</span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-code font-semibold text-slate-900">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Modal Footer with Workflow Action Controls */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <div className="text-slate-500 text-[11px]">
            {order.assignedPicker && <span>Picker: {order.assignedPicker} · </span>}
            {order.assignedPacker && <span>Packer: {order.assignedPacker}</span>}
          </div>

          <div className="flex items-center gap-2">
            {order.status === 'Created' && (
              <button
                onClick={() => allocateOrder(order.id)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Run Smart Allocation</span>
              </button>
            )}

            {order.status === 'Allocated' && (
              <button
                onClick={() => updateOrderStatus(order.id, 'Picking')}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Dispatch to Pick Wave</span>
              </button>
            )}

            {order.status === 'Picking' && (
              <button
                onClick={() => updateOrderStatus(order.id, 'Packing')}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Package className="w-3.5 h-3.5" />
                <span>Deliver to Packing Station</span>
              </button>
            )}

            {order.status === 'Packing' && (
              <button
                onClick={() => packOrderItems(order.id, 'Box B (Apparel Medium)')}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Pack & Route to QC</span>
              </button>
            )}

            {order.status === 'Quality Check' && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => qcApproveOrder(order.id, false, 'Stitching defect detected')}
                  className="px-3 py-2 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 rounded-md text-xs font-semibold cursor-pointer"
                >
                  Flag Defect
                </button>
                <button
                  onClick={() => qcApproveOrder(order.id, true)}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>QC Sign-off & Approve</span>
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              className="px-3 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 rounded-md text-xs font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
