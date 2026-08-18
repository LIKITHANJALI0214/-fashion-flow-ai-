import React, { useState } from 'react';
import { X, Plus, Trash2, ShoppingBag, Sparkles } from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';
import { OrderPriority, OrderItem } from '../../types';

interface CreateOrderModalProps {
  onClose: () => void;
}

export const CreateOrderModal: React.FC<CreateOrderModalProps> = ({ onClose }) => {
  const { products, createOrder } = useWarehouse();

  const [customerName, setCustomerName] = useState('Sophia Laurent');
  const [customerEmail, setCustomerEmail] = useState('sophia.laurent@parisfashion.com');
  const [customerType, setCustomerType] = useState<'VIP Retail' | 'Express Consumer' | 'Standard Online' | 'B2B Wholesale'>('VIP Retail');
  const [priority, setPriority] = useState<OrderPriority>('High');
  const [shippingAddress, setShippingAddress] = useState('420 Michigan Ave, Chicago, IL 60611');
  const [notes, setNotes] = useState('Rush fulfillment requested.');

  // Selected items builder
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [selectedSku, setSelectedSku] = useState(products[0]?.variants[0]?.sku || '');
  const [itemQty, setItemQty] = useState(1);
  const [itemsList, setItemsList] = useState<OrderItem[]>([
    {
      id: `ITEM-${Date.now()}-1`,
      sku: 'TSH-CL01-BLK-M',
      productId: 'PROD-001',
      productName: 'Classic Heavyweight T-Shirt',
      color: 'Black',
      colorHex: '#18181B',
      size: 'M',
      quantity: 5,
      allocatedQuantity: 0,
      pickedQuantity: 0,
      packedQuantity: 0,
      binLocation: 'A-12-B',
      unitPrice: 32.00,
      imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80'
    }
  ]);

  const currentProd = products.find(p => p.id === selectedProductId);
  const currentVariant = currentProd?.variants.find(v => v.sku === selectedSku);

  const handleAddItem = () => {
    if (!currentProd || !currentVariant) return;

    const newItem: OrderItem = {
      id: `ITEM-${Date.now()}-${itemsList.length + 1}`,
      sku: currentVariant.sku,
      productId: currentProd.id,
      productName: currentProd.name,
      color: currentVariant.color,
      colorHex: currentVariant.colorHex,
      size: currentVariant.size,
      quantity: itemQty,
      allocatedQuantity: 0,
      pickedQuantity: 0,
      packedQuantity: 0,
      binLocation: currentVariant.binLocation,
      unitPrice: currentVariant.retailPrice,
      imageUrl: currentProd.imageUrl
    };

    setItemsList([...itemsList, newItem]);
    setItemQty(1);
  };

  const handleRemoveItem = (id: string) => {
    setItemsList(itemsList.filter(i => i.id !== id));
  };

  const totalAmount = itemsList.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemsList.length === 0) return;

    createOrder({
      customerName,
      customerEmail,
      customerType,
      priority,
      shippingAddress,
      items: itemsList,
      totalAmount,
      notes
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold tracking-tight">Create Customer Fashion Order</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {/* Customer & Priority Details */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Customer Name</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs focus:bg-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email</label>
              <input
                type="email"
                required
                value={customerEmail}
                onChange={e => setCustomerEmail(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs focus:bg-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Customer Tier</label>
              <select
                value={customerType}
                onChange={e => setCustomerType(e.target.value as any)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs focus:bg-white focus:outline-hidden cursor-pointer"
              >
                <option value="VIP Retail">VIP Retail</option>
                <option value="Express Consumer">Express Consumer</option>
                <option value="Standard Online">Standard Online</option>
                <option value="B2B Wholesale">B2B Wholesale</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Order Priority</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value as OrderPriority)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-semibold focus:bg-white focus:outline-hidden cursor-pointer"
              >
                <option value="Critical">🔴 Critical (Guaranteed 2h SLA)</option>
                <option value="High">🟠 High Priority (Same Day)</option>
                <option value="Medium">🔵 Medium (Standard 24h)</option>
                <option value="Low">⚪ Low (Backlog Batch)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Shipping Destination</label>
            <input
              type="text"
              required
              value={shippingAddress}
              onChange={e => setShippingAddress(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs focus:bg-white focus:outline-hidden"
            />
          </div>

          {/* Add Fashion Item Builder */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
            <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block">Add Garment to Order</span>
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-5">
                <select
                  value={selectedProductId}
                  onChange={e => {
                    setSelectedProductId(e.target.value);
                    const prod = products.find(p => p.id === e.target.value);
                    if (prod?.variants[0]) setSelectedSku(prod.variants[0].sku);
                  }}
                  className="w-full p-1.5 bg-white border border-slate-200 rounded text-xs"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="col-span-4">
                <select
                  value={selectedSku}
                  onChange={e => setSelectedSku(e.target.value)}
                  className="w-full p-1.5 bg-white border border-slate-200 rounded text-xs font-mono-code"
                >
                  {currentProd?.variants.map(v => (
                    <option key={v.sku} value={v.sku}>
                      {v.color} / {v.size} (Avail: {v.available})
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-2">
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={itemQty}
                  onChange={e => setItemQty(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full p-1.5 bg-white border border-slate-200 rounded text-xs font-mono-code text-center"
                />
              </div>

              <div className="col-span-1">
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="w-full h-full bg-slate-800 hover:bg-slate-900 text-white rounded flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Items Preview */}
          <div>
            <div className="flex items-center justify-between mb-1.5 text-xs">
              <span className="font-bold text-slate-700">Order Items ({itemsList.length})</span>
              <span className="font-bold font-mono-code text-slate-900">Total: ${totalAmount.toFixed(2)}</span>
            </div>

            <div className="border border-slate-200 rounded max-h-36 overflow-y-auto divide-y divide-slate-100">
              {itemsList.map(item => (
                <div key={item.id} className="p-2 flex items-center justify-between bg-white text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.colorHex }} />
                    <span className="font-semibold text-slate-800">{item.productName}</span>
                    <span className="font-mono-code text-[10px] text-slate-500">{item.color} / {item.size}</span>
                    <span className="font-mono-code font-bold text-slate-700">×{item.quantity}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono-code font-semibold">${(item.unitPrice * item.quantity).toFixed(2)}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 border border-slate-200 rounded text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={itemsList.length === 0}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Create & Queue Order</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
