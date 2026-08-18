import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  FashionProduct,
  Order,
  SmartRecommendation,
  PickingBatch,
  ExceptionRecord,
  DispatchPackage,
  WarehouseMetrics,
  UserRole,
  OrderStatus,
  OrderPriority
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_RECOMMENDATIONS,
  INITIAL_PICKING_BATCHES,
  INITIAL_EXCEPTIONS,
  INITIAL_DISPATCH_PACKAGES,
  INITIAL_METRICS
} from '../data/mockData';

interface WarehouseContextType {
  // Master Data
  products: FashionProduct[];
  orders: Order[];
  recommendations: SmartRecommendation[];
  pickingBatches: PickingBatch[];
  exceptions: ExceptionRecord[];
  dispatchPackages: DispatchPackage[];
  metrics: WarehouseMetrics;

  // Settings & Navigation
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  selectedDc: string;
  setSelectedDc: (dc: string) => void;
  selectedOrderId: string | null;
  setSelectedOrderId: (id: string | null) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;

  // Toast / System Notifications
  notifications: Array<{
    id: string;
    title: string;
    message: string;
    type: 'success' | 'warning' | 'error' | 'info';
    time: string;
    read: boolean;
  }>;
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;
  addToast: (title: string, message: string, type?: 'success' | 'warning' | 'error' | 'info') => void;

  // Smart Engine Actions
  allocateOrder: (orderId: string) => void;
  batchAllocateAll: () => void;
  executeRecommendation: (recId: string) => void;
  dismissRecommendation: (recId: string) => void;
  
  // Inventory Actions
  updateVariantStock: (sku: string, deltaAvailable: number, deltaDamaged?: number) => void;
  reorderVariant: (sku: string, qty: number) => void;
  
  // Order Actions
  createOrder: (order: Partial<Order>) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  
  // Picking & Packing Actions
  togglePickStepStatus: (batchId: string, stepNumber: number, status: 'picked' | 'missing' | 'damaged') => void;
  completePickBatch: (batchId: string) => void;
  packOrderItems: (orderId: string, boxType: string) => void;
  qcApproveOrder: (orderId: string, passed: boolean, notes?: string) => void;
  dispatchOrder: (packageId: string) => void;
  
  // Exception Center Actions
  resolveException: (exceptionId: string, resolution: string) => void;
  escalateException: (exceptionId: string) => void;
  
  // Live Simulation & Reset
  simulateLiveOperations: () => void;
  resetToDemoState: () => void;
}

const WarehouseContext = createContext<WarehouseContextType | undefined>(undefined);

export const WarehouseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<FashionProduct[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [recommendations, setRecommendations] = useState<SmartRecommendation[]>(INITIAL_RECOMMENDATIONS);
  const [pickingBatches, setPickingBatches] = useState<PickingBatch[]>(INITIAL_PICKING_BATCHES);
  const [exceptions, setExceptions] = useState<ExceptionRecord[]>(INITIAL_EXCEPTIONS);
  const [dispatchPackages, setDispatchPackages] = useState<DispatchPackage[]>(INITIAL_DISPATCH_PACKAGES);
  const [metrics, setMetrics] = useState<WarehouseMetrics>(INITIAL_METRICS);

  const [currentRole, setCurrentRole] = useState<UserRole>('Warehouse Manager');
  const [selectedDc, setSelectedDc] = useState<string>('DC-East (Main Fashion Hub - Chicago)');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const [notifications, setNotifications] = useState<Array<{
    id: string;
    title: string;
    message: string;
    type: 'success' | 'warning' | 'error' | 'info';
    time: string;
    read: boolean;
  }>>([
    {
      id: 'NOTIF-1',
      title: 'Low Stock Alert',
      message: 'Black T-Shirt / M has fallen below safety threshold (5 units left).',
      type: 'warning',
      time: '10m ago',
      read: false
    },
    {
      id: 'NOTIF-2',
      title: 'SLA Risk: Order #ORD-1024',
      message: 'VIP Order #ORD-1024 has 42 mins remaining before SLA breach.',
      type: 'error',
      time: '20m ago',
      read: false
    },
    {
      id: 'NOTIF-3',
      title: 'Smart Decision Applied',
      message: 'Batch Wave WAVE-A-09 consolidated 2 orders, saving 8 mins of travel.',
      type: 'success',
      time: '45m ago',
      read: false
    }
  ]);

  const addToast = (title: string, message: string, type: 'success' | 'warning' | 'error' | 'info' = 'info') => {
    const newNotif = {
      id: `NOTIF-${Date.now()}`,
      title,
      message,
      type,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev.slice(0, 15)]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Re-calculate live metrics whenever orders or inventory changes
  useEffect(() => {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status !== 'Dispatched').length;
    const ordersAtRisk = orders.filter(o => o.slaRiskLevel === 'At Risk' || o.slaRiskLevel === 'Breached').length;
    const readyToDispatch = orders.filter(o => o.status === 'Ready' || o.status === 'Quality Check').length;

    let lowStockCount = 0;
    products.forEach(p => {
      p.variants.forEach(v => {
        if (v.available <= v.safetyThreshold) {
          lowStockCount++;
        }
      });
    });

    const activeExceptions = exceptions.filter(e => e.status !== 'Resolved').length;
    const baseHealth = Math.max(60, 100 - (ordersAtRisk * 6) - (activeExceptions * 3) - (lowStockCount * 2));

    setMetrics(prev => ({
      ...prev,
      healthScore: baseHealth,
      healthLabel: baseHealth >= 80 ? 'Healthy' : baseHealth >= 65 ? 'Moderate Attention' : 'Critical SLA Risk',
      kpis: {
        totalOrders,
        pendingOrders,
        lowStockItemsCount: lowStockCount,
        ordersAtRiskCount: ordersAtRisk,
        readyToDispatchCount: readyToDispatch
      }
    }));
  }, [orders, products, exceptions]);

  // SMART DECISION ENGINE: Allocate stock to an order with priority & shortage logic
  const allocateOrder = (orderId: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    let hadShortage = false;
    let totalShortageQty = 0;
    let updatedProducts = [...products];

    const updatedItems = targetOrder.items.map(item => {
      // Find variant in products
      let availableInStock = 0;
      for (const prod of updatedProducts) {
        const variant = prod.variants.find(v => v.sku === item.sku);
        if (variant) {
          availableInStock = variant.available;
          break;
        }
      }

      if (availableInStock >= item.quantity) {
        // Full allocation
        updatedProducts = updatedProducts.map(prod => ({
          ...prod,
          variants: prod.variants.map(v => 
            v.sku === item.sku 
              ? { ...v, available: v.available - item.quantity, reserved: v.reserved + item.quantity }
              : v
          )
        }));
        return {
          ...item,
          allocatedQuantity: item.quantity
        };
      } else {
        // Partial allocation - Shortage detected!
        hadShortage = true;
        const allocated = Math.max(0, availableInStock);
        totalShortageQty += (item.quantity - allocated);

        updatedProducts = updatedProducts.map(prod => ({
          ...prod,
          variants: prod.variants.map(v => 
            v.sku === item.sku 
              ? { ...v, available: 0, reserved: v.reserved + allocated }
              : v
          )
        }));

        return {
          ...item,
          allocatedQuantity: allocated
        };
      }
    });

    setProducts(updatedProducts);

    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          items: updatedItems,
          status: hadShortage ? 'Allocated' : 'Allocated',
          smartDecision: hadShortage ? {
            shortageDetected: true,
            requiredQty: targetOrder.items.reduce((sum, i) => sum + i.quantity, 0),
            availableQty: updatedItems.reduce((sum, i) => sum + i.allocatedQuantity, 0),
            recommendation: `Allocated available units. Created replenishment task for ${totalShortageQty} shortage units.`,
            actionTaken: `Allocated ${updatedItems.reduce((sum, i) => sum + i.allocatedQuantity, 0)} units.`
          } : undefined
        };
      }
      return o;
    }));

    if (hadShortage) {
      // Create an Exception record automatically
      const newExp: ExceptionRecord = {
        id: `EXP-${Date.now().toString().slice(-4)}`,
        exceptionNumber: `EXP-${Date.now().toString().slice(-4)}`,
        category: 'Stock Shortage',
        orderId: targetOrder.id,
        orderNumber: targetOrder.orderNumber,
        problem: `Order #${targetOrder.orderNumber} has ${totalShortageQty} unfulfilled units due to low stock.`,
        impact: `Order partially allocated. SLA deadline: ${targetOrder.slaTarget}.`,
        recommendedAction: `Split ship available items or pull emergency stock from Reserve Bay.`,
        status: 'Open',
        reportedBy: 'Smart Allocation Engine',
        reportedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setExceptions(prev => [newExp, ...prev]);

      addToast(
        'Smart Decision: Partial Stock Allocation',
        `Order #${targetOrder.orderNumber} allocated partial available stock. Shortage logged to Exception Center.`,
        'warning'
      );
    } else {
      addToast(
        'Order Allocated Successfully',
        `Order #${targetOrder.orderNumber} 100% reserved and routed to Picking Queue.`,
        'success'
      );
    }
  };

  const batchAllocateAll = () => {
    // Sort by priority (Critical > High > Medium > Low)
    const priorityWeight: Record<OrderPriority, number> = {
      Critical: 4,
      High: 3,
      Medium: 2,
      Low: 1
    };

    const pending = orders
      .filter(o => o.status === 'Created')
      .sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);

    if (pending.length === 0) {
      addToast('No Pending Orders', 'All orders are already allocated or in progress.', 'info');
      return;
    }

    pending.forEach(o => {
      allocateOrder(o.id);
    });

    addToast('Batch Allocation Complete', `Smart Engine allocated ${pending.length} orders by priority ranking.`, 'success');
  };

  const executeRecommendation = (recId: string) => {
    const rec = recommendations.find(r => r.id === recId);
    if (!rec) return;

    if (rec.actionType === 'reallocate_workers') {
      // Shift picking bottlenecks
      setMetrics(prev => ({
        ...prev,
        bottlenecks: {
          ...prev.bottlenecks,
          picking: 28, // Reduced from 42%
          packing: 24,
          inventory: 24,
          dispatch: 24
        },
        healthScore: Math.min(100, prev.healthScore + 6)
      }));
      addToast('Workforce Reallocated', 'Pickers shifted to Zone B. Expected delay reduced by 35 mins.', 'success');
    } else if (rec.actionType === 'reorder_stock') {
      if (rec.affectedSku) {
        reorderVariant(rec.affectedSku, 50);
      }
      addToast('Emergency PO Generated', 'Purchase Order #PO-9821 sent to supplier for 50 units (24h Express).', 'success');
    } else if (rec.actionType === 'prioritize_order') {
      if (rec.affectedOrderId) {
        setOrders(prev => prev.map(o => o.id === rec.affectedOrderId ? { ...o, priority: 'Critical', slaRiskLevel: 'Safe' } : o));
      }
      addToast('Order Priority Boosted', 'Order ORD-1024 moved to Express Cart #01 in Zone A wave.', 'success');
    } else {
      addToast('Smart Action Applied', rec.recommendedAction, 'success');
    }

    setRecommendations(prev => prev.map(r => r.id === recId ? { ...r, status: 'applied' } : r));
  };

  const dismissRecommendation = (recId: string) => {
    setRecommendations(prev => prev.map(r => r.id === recId ? { ...r, status: 'dismissed' } : r));
    addToast('Recommendation Dismissed', 'Action logged to operations audit trail.', 'info');
  };

  const updateVariantStock = (sku: string, deltaAvailable: number, deltaDamaged: number = 0) => {
    setProducts(prev => prev.map(prod => ({
      ...prod,
      variants: prod.variants.map(v => {
        if (v.sku === sku) {
          const newAvail = Math.max(0, v.available + deltaAvailable);
          const newDamaged = Math.max(0, v.damaged + deltaDamaged);
          return {
            ...v,
            available: newAvail,
            damaged: newDamaged
          };
        }
        return v;
      })
    })));

    addToast('Inventory Updated', `Stock adjusted for SKU: ${sku}`, 'info');
  };

  const reorderVariant = (sku: string, qty: number) => {
    setProducts(prev => prev.map(prod => ({
      ...prod,
      variants: prod.variants.map(v => {
        if (v.sku === sku) {
          return {
            ...v,
            available: v.available + qty
          };
        }
        return v;
      })
    })));

    addToast('Stock Replenished', `+${qty} units received and stocked in active bin for ${sku}`, 'success');
  };

  const createOrder = (orderData: Partial<Order>) => {
    const newOrderNumber = `ORD-${1030 + orders.length + 1}`;
    const newOrder: Order = {
      id: newOrderNumber,
      orderNumber: newOrderNumber,
      customerName: orderData.customerName || 'Sophia Taylor',
      customerEmail: orderData.customerEmail || 'sophia.t@fashionhouse.com',
      customerType: orderData.customerType || 'Express Consumer',
      shippingAddress: orderData.shippingAddress || '100 Michigan Ave, Chicago, IL 60601',
      items: orderData.items || [],
      priority: orderData.priority || 'High',
      orderDate: new Date().toLocaleString([], { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
      slaTarget: new Date(Date.now() + 4 * 3600 * 1000).toLocaleString([], { hour: '2-digit', minute: '2-digit' }),
      slaMinutesRemaining: 240,
      slaRiskLevel: 'Safe',
      status: 'Created',
      totalAmount: orderData.totalAmount || 180.00,
      notes: orderData.notes
    };

    setOrders(prev => [newOrder, ...prev]);
    addToast('New Order Created', `Order #${newOrderNumber} created and queued for allocation check.`, 'info');
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    addToast('Order Status Updated', `Order #${orderId} moved to ${status}.`, 'info');
  };

  const togglePickStepStatus = (batchId: string, stepNumber: number, status: 'picked' | 'missing' | 'damaged') => {
    setPickingBatches(prev => prev.map(b => {
      if (b.id === batchId) {
        const updatedSteps = b.steps.map(s => {
          if (s.stepNumber === stepNumber) {
            return {
              ...s,
              status,
              pickedAt: status === 'picked' ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : undefined
            };
          }
          return s;
        });

        const pickedCount = updatedSteps.filter(s => s.status === 'picked').length;
        return {
          ...b,
          steps: updatedSteps,
          pickedItems: pickedCount,
          status: pickedCount === updatedSteps.length ? 'Completed' : 'In Progress'
        };
      }
      return b;
    }));

    if (status === 'picked') {
      addToast('Item Verified & Picked', `Item scanned into cart bin.`, 'success');
    } else if (status === 'damaged') {
      addToast('Damaged Item Flagged', 'Item quarantined. Exception logged.', 'error');
    } else if (status === 'missing') {
      addToast('Bin Discrepancy Flagged', 'Cycle count task created for bin.', 'warning');
    }
  };

  const completePickBatch = (batchId: string) => {
    const batch = pickingBatches.find(b => b.id === batchId);
    if (!batch) return;

    // Advance orders to Packing
    setOrders(prev => prev.map(o => {
      if (batch.orderIds.includes(o.orderNumber) || batch.orderIds.includes(o.id)) {
        return {
          ...o,
          status: 'Packing',
          assignedPacker: 'Station #01 (Maya Lin)'
        };
      }
      return o;
    }));

    setPickingBatches(prev => prev.map(b => b.id === batchId ? { ...b, status: 'Completed' } : b));
    addToast('Pick Wave Completed', `Wave ${batch.batchNumber} delivered to Packing Station #01.`, 'success');
  };

  const packOrderItems = (orderId: string, boxType: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Quality Check' } : o));

    // Create a dispatch package record
    const newPkg: DispatchPackage = {
      id: `DSP-${Date.now().toString().slice(-4)}`,
      orderId: targetOrder.id,
      orderNumber: targetOrder.orderNumber,
      customerName: targetOrder.customerName,
      shippingAddress: targetOrder.shippingAddress,
      carrier: 'FedEx Express',
      trackingNumber: `FDX-${Math.floor(100000000 + Math.random() * 900000000)}US`,
      boxType: boxType as any,
      itemCount: targetOrder.items.reduce((s, i) => s + i.quantity, 0),
      weightKg: Number((targetOrder.items.length * 0.65).toFixed(2)),
      qcPassedBy: 'Awaiting QC Specialist Signoff',
      qcTimestamp: 'In QC Staging',
      dispatchStatus: 'Ready for QC'
    };

    setDispatchPackages(prev => [newPkg, ...prev]);
    addToast('Items Packed', `Order #${targetOrder.orderNumber} boxed in ${boxType}. Sent to Quality Check.`, 'success');
  };

  const qcApproveOrder = (orderId: string, passed: boolean, notes?: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    if (passed) {
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Ready' } : o));
      setDispatchPackages(prev => prev.map(p => p.orderId === orderId ? {
        ...p,
        dispatchStatus: 'Ready for Dispatch',
        qcPassedBy: 'Lead QC Specialist (Elena Rostova)',
        qcTimestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      } : p));
      addToast('QC Sign-off Approved', `Order #${targetOrder.orderNumber} certified for dispatch.`, 'success');
    } else {
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Exception' } : o));
      const newExp: ExceptionRecord = {
        id: `EXP-${Date.now().toString().slice(-4)}`,
        exceptionNumber: `EXP-${Date.now().toString().slice(-4)}`,
        category: 'Quality Issue',
        orderId: targetOrder.id,
        orderNumber: targetOrder.orderNumber,
        problem: `Quality check failed: ${notes || 'Fabric defect or sizing tag mismatch.'}`,
        impact: 'Order blocked from shipping.',
        recommendedAction: 'Re-route to garment rework station or pull fresh item.',
        status: 'Open',
        reportedBy: 'QC Specialist',
        reportedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setExceptions(prev => [newExp, ...prev]);
      addToast('QC Check Failed', `Order #${targetOrder.orderNumber} routed to Exception Center.`, 'error');
    }
  };

  const dispatchOrder = (packageId: string) => {
    const pkg = dispatchPackages.find(p => p.id === packageId);
    if (!pkg) return;

    setDispatchPackages(prev => prev.map(p => p.id === packageId ? {
      ...p,
      dispatchStatus: 'Dispatched',
      dispatchTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } : p));

    setOrders(prev => prev.map(o => o.id === pkg.orderId ? {
      ...o,
      status: 'Dispatched',
      carrier: pkg.carrier,
      trackingNumber: pkg.trackingNumber
    } : o));

    setMetrics(prev => ({
      ...prev,
      todayOperations: {
        ...prev.todayOperations,
        ordersDispatched: prev.todayOperations.ordersDispatched + 1
      }
    }));

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    } catch {
      // Confetti fallback
    }

    addToast('Package Dispatched', `Manifest confirmed. Carrier tracking: ${pkg.trackingNumber}`, 'success');
  };

  const resolveException = (exceptionId: string, resolution: string) => {
    setExceptions(prev => prev.map(e => e.id === exceptionId ? {
      ...e,
      status: 'Resolved',
      resolvedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      resolutionNotes: resolution
    } : e));

    addToast('Exception Resolved', `Exception #${exceptionId} marked as resolved: ${resolution}`, 'success');
  };

  const escalateException = (exceptionId: string) => {
    setExceptions(prev => prev.map(e => e.id === exceptionId ? { ...e, status: 'Escalated' } : e));
    addToast('Exception Escalated', `Exception #${exceptionId} flagged to Operations Director.`, 'warning');
  };

  // Interactive Live Rush Simulation
  const simulateLiveOperations = () => {
    // 1. Advance an order in picking to ready
    const pickingOrder = orders.find(o => o.status === 'Picking');
    if (pickingOrder) {
      setOrders(prev => prev.map(o => o.id === pickingOrder.id ? { ...o, status: 'Packing' } : o));
    }

    // 2. Add a new incoming fashion order
    const randomCustomer = ['Lucas Moreau', 'Camille Laurent', 'Hanna Lindstrom', 'Julian Thorne'][Math.floor(Math.random() * 4)];
    createOrder({
      customerName: randomCustomer,
      priority: Math.random() > 0.5 ? 'Critical' : 'High',
      customerType: 'VIP Retail',
      items: [
        {
          id: `ITEM-SIM-${Date.now()}`,
          sku: 'TSH-CL01-BLK-M',
          productId: 'PROD-001',
          productName: 'Classic Heavyweight T-Shirt',
          color: 'Black',
          colorHex: '#18181B',
          size: 'M',
          quantity: 4,
          allocatedQuantity: 0,
          pickedQuantity: 0,
          packedQuantity: 0,
          binLocation: 'A-12-B',
          unitPrice: 32.00,
          imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80'
        }
      ],
      totalAmount: 128.00,
      notes: 'Live rush simulation order.'
    });

    addToast('⚡ Live Rush Simulated', 'New VIP order received, queue updated & bottleneck re-analyzed.', 'info');
  };

  const resetToDemoState = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setRecommendations(INITIAL_RECOMMENDATIONS);
    setPickingBatches(INITIAL_PICKING_BATCHES);
    setExceptions(INITIAL_EXCEPTIONS);
    setDispatchPackages(INITIAL_DISPATCH_PACKAGES);
    setMetrics(INITIAL_METRICS);
    addToast('System State Reset', 'Restored pristine demonstration data.', 'info');
  };

  return (
    <WarehouseContext.Provider
      value={{
        products,
        orders,
        recommendations,
        pickingBatches,
        exceptions,
        dispatchPackages,
        metrics,
        currentRole,
        setCurrentRole,
        selectedDc,
        setSelectedDc,
        selectedOrderId,
        setSelectedOrderId,
        selectedProductId,
        setSelectedProductId,
        notifications,
        markNotificationAsRead,
        clearNotifications,
        addToast,
        allocateOrder,
        batchAllocateAll,
        executeRecommendation,
        dismissRecommendation,
        updateVariantStock,
        reorderVariant,
        createOrder,
        updateOrderStatus,
        togglePickStepStatus,
        completePickBatch,
        packOrderItems,
        qcApproveOrder,
        dispatchOrder,
        resolveException,
        escalateException,
        simulateLiveOperations,
        resetToDemoState
      }}
    >
      {children}
    </WarehouseContext.Provider>
  );
};

export const useWarehouse = () => {
  const context = useContext(WarehouseContext);
  if (!context) {
    throw new Error('useWarehouse must be used within a WarehouseProvider');
  }
  return context;
};
