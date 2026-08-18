import React, { useState } from 'react';
import {
  X,
  Layers,
  AlertTriangle,
  Plus,
  Minus,
  RefreshCw,
  MapPin,
  Tag,
  Sparkles,
  Truck
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

interface ProductMatrixModalProps {
  productId: string;
  onClose: () => void;
}

export const ProductMatrixModal: React.FC<ProductMatrixModalProps> = ({ productId, onClose }) => {
  const { products, updateVariantStock, reorderVariant, addToast } = useWarehouse();

  const product = products.find(p => p.id === productId);
  const [selectedColorFilter, setSelectedColorFilter] = useState<string>('All');

  if (!product) return null;

  // Extract all unique colors and sizes
  const colors: string[] = Array.from(new Set(product.variants.map(v => v.color)));
  const sizes: string[] = Array.from(new Set(product.variants.map(v => v.size)));

  const totalAvailable = product.variants.reduce((s, v) => s + v.available, 0);
  const totalReserved = product.variants.reduce((s, v) => s + v.reserved, 0);
  const totalDamaged = product.variants.reduce((s, v) => s + v.damaged, 0);

  const getVariant = (color: string, size: string) => {
    return product.variants.find(v => v.color === color && v.size === size);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-4 px-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-slate-800 rounded text-slate-300 font-mono-code text-xs font-bold">
              {product.baseSku}
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-white">{product.name}</h3>
              <p className="text-xs text-slate-400 font-mono-code">{product.brand} · {product.category}</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Top Product Summary */}
          <div className="flex flex-col md:flex-row gap-5 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-24 h-28 object-cover rounded-lg border border-slate-200 shrink-0"
            />
            <div className="flex-1 space-y-2">
              <p className="text-slate-600 leading-relaxed text-xs">{product.description}</p>
              <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                <span className="text-slate-500">Fabric: <strong className="text-slate-800">{product.material}</strong></span>
                <span className="text-slate-500">SKU Variants: <strong className="text-slate-800 font-mono-code">{product.variants.length}</strong></span>
              </div>

              {/* Quick Stock Metrics */}
              <div className="grid grid-cols-3 gap-3 pt-2 text-center">
                <div className="p-2 bg-white rounded-md border border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Available Units</div>
                  <div className="text-base font-bold text-slate-900 font-mono-code">{totalAvailable}</div>
                </div>
                <div className="p-2 bg-white rounded-md border border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Reserved in Orders</div>
                  <div className="text-base font-bold text-amber-700 font-mono-code">{totalReserved}</div>
                </div>
                <div className="p-2 bg-white rounded-md border border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Quarantine Damaged</div>
                  <div className="text-base font-bold text-red-600 font-mono-code">{totalDamaged}</div>
                </div>
              </div>
            </div>
          </div>

          {/* THE FASHION SIZE x COLOR MATRIX (Core requirement!) */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-slate-700" />
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Color × Size Inventory Matrix
                </h4>
              </div>
              <span className="text-[11px] text-slate-500">
                Live SKU allocation, safety thresholds, and active bin locations
              </span>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <table className="w-full text-center text-xs">
                <thead className="bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider">
                  <tr>
                    <th className="py-2.5 px-4 text-left font-mono-code">Color Variant</th>
                    {sizes.map(sz => (
                      <th key={sz} className="py-2.5 px-3 font-mono-code">
                        Size {sz}
                      </th>
                    ))}
                    <th className="py-2.5 px-3 text-right">Color Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {colors.map(col => {
                    const rowVariants = product.variants.filter(v => v.color === col);
                    const rowColorHex = rowVariants[0]?.colorHex || '#000000';
                    const rowTotalAvail = rowVariants.reduce((s, v) => s + v.available, 0);

                    return (
                      <tr key={col} className="hover:bg-slate-50/70 transition-colors">
                        {/* Color Name & Swatch */}
                        <td className="py-3 px-4 text-left">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-2xs shrink-0"
                              style={{ backgroundColor: rowColorHex }}
                            />
                            <span className="font-bold text-slate-900">{col}</span>
                          </div>
                        </td>

                        {/* Size Cells */}
                        {sizes.map(sz => {
                          const v = getVariant(col, sz);
                          if (!v) {
                            return (
                              <td key={sz} className="py-3 px-3 text-slate-300 font-mono-code bg-slate-50/50">
                                —
                              </td>
                            );
                          }

                          const isCriticallyLow = v.available <= 5;
                          const isLow = v.available > 5 && v.available <= v.safetyThreshold;

                          return (
                            <td key={sz} className={`py-2 px-2 border-l border-slate-100 ${
                              isCriticallyLow ? 'bg-red-50/70' : isLow ? 'bg-amber-50/60' : ''
                            }`}>
                              <div className="flex flex-col items-center gap-1">
                                <div className="flex items-center gap-1">
                                  <span className={`text-sm font-bold font-mono-code ${
                                    isCriticallyLow ? 'text-red-700' : isLow ? 'text-amber-800' : 'text-slate-900'
                                  }`}>
                                    {v.available}
                                  </span>
                                  {isCriticallyLow && (
                                    <span className="text-[10px] text-red-600" title="Critically Low Stock">🔴</span>
                                  )}
                                  {isLow && (
                                    <span className="text-[10px] text-amber-600" title="Below Safety Minimum">⚠️</span>
                                  )}
                                </div>

                                <div className="text-[10px] text-slate-400 font-mono-code">
                                  Bin: <span className="text-slate-700 font-semibold">{v.binLocation}</span>
                                </div>

                                {v.reserved > 0 && (
                                  <div className="text-[9px] text-amber-700 font-mono-code">
                                    Res: {v.reserved}
                                  </div>
                                )}

                                {/* Stock Adjuster Buttons */}
                                <div className="flex items-center gap-1 mt-0.5">
                                  <button
                                    onClick={() => updateVariantStock(v.sku, -1)}
                                    disabled={v.available === 0}
                                    className="w-4 h-4 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-[10px] disabled:opacity-30 cursor-pointer"
                                    title="Deduct 1 unit (Cycle Audit)"
                                  >
                                    -
                                  </button>
                                  <button
                                    onClick={() => reorderVariant(v.sku, 10)}
                                    className="px-1 py-0.2 rounded bg-slate-900 hover:bg-slate-800 text-white flex items-center text-[9px] font-bold cursor-pointer"
                                    title="Quick Replenish +10 units"
                                  >
                                    +10
                                  </button>
                                </div>
                              </div>
                            </td>
                          );
                        })}

                        {/* Row Total */}
                        <td className="py-3 px-3 text-right font-mono-code font-bold text-slate-900 border-l border-slate-200">
                          {rowTotalAvail} units
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Location & Safety Threshold Details */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              SKU Inventory Ledger & Bin Mapping
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-48 overflow-y-auto">
              {product.variants.map(v => (
                <div key={v.sku} className="p-2.5 bg-white rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900 font-mono-code text-[11px]">{v.sku}</div>
                    <div className="text-[11px] text-slate-500">{v.color} / {v.size} · Bin {v.binLocation}</div>
                  </div>
                  <div className="text-right font-mono-code">
                    <div className="font-bold text-slate-800">{v.available} in stock</div>
                    <div className="text-[10px] text-slate-400">Min: {v.safetyThreshold}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-slate-500 text-[11px]">
            Unit Wholesale: ${product.variants[0]?.unitCost.toFixed(2)} · Retail MSRP: ${product.variants[0]?.retailPrice.toFixed(2)}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
