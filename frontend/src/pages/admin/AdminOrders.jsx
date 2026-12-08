import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { mockStore } from '../../mock/mockStore';
import {
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  XCircle,
  Truck,
  ChefHat,
  Banknote,
  Calendar,
  X,
  Phone,
  MapPin,
  RefreshCw
} from 'lucide-react';

const AdminOrders = () => {
  const [orders, setOrders] = useState(() => mockStore.getOrders());
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = () => {
    const params = {};
    if (search.trim()) params.search = search.trim();
    if (statusFilter !== 'all') params.status = statusFilter;
    if (paymentFilter !== 'all') params.payment_status = paymentFilter;

    adminService.getOrders(params)
      .then((data) => {
        if (data && data.length > 0) {
          setOrders(data);
        } else {
          setOrders(mockStore.getOrders(params));
        }
        setLoading(false);
      })
      .catch(() => {
        setOrders(mockStore.getOrders(params));
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter, paymentFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchOrders();
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const updated = await adminService.updateOrderStatus(orderId, newStatus);
      setOrders(orders.map((o) => (o.id === orderId ? { ...o, order_status: updated.order_status } : o)));
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder({ ...selectedOrder, order_status: updated.order_status });
      }
      setUpdatingId(null);
    } catch (err) {
      console.error(err);
      setUpdatingId(null);
    }
  };

  const handleTogglePayment = async (orderId, currentPaymentStatus) => {
    const nextStatus = currentPaymentStatus === 'paid' ? 'pending' : 'paid';
    setUpdatingId(orderId);
    try {
      const updated = await adminService.updatePaymentStatus(orderId, nextStatus);
      setOrders(orders.map((o) => (o.id === orderId ? { ...o, payment_status: updated.payment_status } : o)));
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder({ ...selectedOrder, payment_status: updated.payment_status });
      }
      setUpdatingId(null);
    } catch (err) {
      console.error(err);
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white font-['Cinzel']">
            Order Management
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Real-time control over customer orders, live statuses, and payment states.
          </p>
        </div>
        <button
          onClick={fetchOrders}
          className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[#1a1c28] hover:bg-[#252839] border border-gray-700 text-gray-200 text-xs font-semibold flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh Orders
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-[#13151f] border border-gray-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Order ID, Name, Phone..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-xs text-white placeholder-gray-500 focus:border-amber-400 focus:outline-hidden"
          />
        </form>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-xs text-white focus:outline-hidden"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="preparing">Preparing</option>
              <option value="out_for_delivery">Out for Delivery</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Payment:</span>
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-xs text-white focus:outline-hidden"
            >
              <option value="all">All Payment States</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-[#13151f] border border-gray-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#171926] text-gray-400 uppercase tracking-wider border-b border-gray-800">
                <th className="py-3.5 px-4">Order ID</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Type & Area</th>
                <th className="py-3.5 px-4">Total</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Order Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/80">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-500">
                    <div className="w-6 h-6 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Loading orders...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-500">
                    No orders found matching the filter.
                  </td>
                </tr>
              ) : (
                orders.map((o) => (
                  <tr key={o.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-amber-400">
                      #{o.order_number}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-white">{o.customer_name}</p>
                      <p className="text-[10px] text-gray-400 flex items-center gap-1">
                        <Phone className="w-2.5 h-2.5" /> {o.customer_phone}
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-gray-300 capitalize">{o.delivery_type}</span>
                      <p className="text-[10px] text-gray-500">{o.delivery_area}</p>
                    </td>
                    <td className="py-3 px-4 font-bold text-white">
                      ৳{o.total_amount}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleTogglePayment(o.id, o.payment_status)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-all ${
                          o.payment_status === 'paid'
                            ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                        }`}
                        title="Click to toggle Paid/Pending"
                      >
                        {o.payment_method.toUpperCase()} • {o.payment_status}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={o.order_status}
                        onChange={(e) => handleUpdateStatus(o.id, e.target.value)}
                        disabled={updatingId === o.id}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase border border-gray-700 bg-[#1a1c29] focus:outline-hidden cursor-pointer ${
                          o.order_status === 'delivered'
                            ? 'text-emerald-400'
                            : o.order_status === 'cancelled'
                            ? 'text-red-400'
                            : 'text-amber-400'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="preparing">Preparing</option>
                        <option value="out_for_delivery">Out for Delivery</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-[11px]">
                      {new Date(o.created_at).toLocaleDateString()} {new Date(o.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="p-1.5 rounded-lg bg-gray-800 hover:bg-amber-400 hover:text-black text-gray-300 transition-colors"
                        title="View Full Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#141620] border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase">Order Inspection</span>
                <h2 className="text-xl font-bold text-white font-mono">
                  #{selectedOrder.order_number}
                </h2>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Status Bar */}
            <div className="grid grid-cols-2 gap-4 bg-[#1b1d28] p-4 rounded-2xl">
              <div>
                <p className="text-xs text-gray-400">Order Status</p>
                <select
                  value={selectedOrder.order_status}
                  onChange={(e) => handleUpdateStatus(selectedOrder.id, e.target.value)}
                  className="mt-1 px-3 py-1.5 rounded-lg text-xs font-bold uppercase bg-[#141620] border border-gray-700 text-amber-400 focus:outline-hidden"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="preparing">Preparing</option>
                  <option value="out_for_delivery">Out for Delivery / Ready</option>
                  <option value="delivered">Delivered / Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <p className="text-xs text-gray-400">Payment Status</p>
                <button
                  onClick={() => handleTogglePayment(selectedOrder.id, selectedOrder.payment_status)}
                  className={`mt-1 px-3 py-1.5 rounded-lg text-xs font-bold uppercase border border-gray-700 ${
                    selectedOrder.payment_status === 'paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {selectedOrder.payment_method.toUpperCase()} • {selectedOrder.payment_status} (Click to toggle)
                </button>
              </div>
            </div>

            {/* Customer Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-300">
              <div className="space-y-1">
                <p className="text-gray-500 uppercase font-semibold">Customer Info</p>
                <p><strong className="text-white">{selectedOrder.customer_name}</strong></p>
                <p>{selectedOrder.customer_phone}</p>
                <p className="text-gray-400">{selectedOrder.customer_email || 'No email provided'}</p>
              </div>

              <div className="space-y-1">
                <p className="text-gray-500 uppercase font-semibold">Delivery Logistics</p>
                <p><strong className="text-white">{selectedOrder.delivery_type === 'delivery' ? 'Home Delivery' : 'Pickup'}</strong></p>
                <p>Area: {selectedOrder.delivery_area}</p>
                <p>{selectedOrder.delivery_address}</p>
                {selectedOrder.preferred_time_slot && (
                  <p className="text-amber-400">Slot: {selectedOrder.preferred_time_slot}</p>
                )}
                {selectedOrder.delivery_instructions && (
                  <p className="italic text-gray-400">Notes: "{selectedOrder.delivery_instructions}"</p>
                )}
              </div>
            </div>

            {/* Items List */}
            <div className="border-t border-gray-800 pt-4">
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Ordered Items
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedOrder.items?.map((item) => (
                  <div key={item.id} className="flex justify-between text-xs py-1 border-b border-gray-800/50">
                    <span className="text-gray-200">
                      <strong className="text-amber-400">{item.quantity}x</strong> {item.food_name} (@ ৳{item.unit_price})
                    </span>
                    <span className="font-bold text-white">৳{item.total_price}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-800 space-y-1 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>৳{selectedOrder.subtotal}</span>
                </div>
                {parseFloat(selectedOrder.discount_amount) > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Coupon ({selectedOrder.coupon_code}):</span>
                    <span>-৳{selectedOrder.discount_amount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charge:</span>
                  <span>৳{selectedOrder.delivery_charge}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-gray-800">
                  <span>Payable Total:</span>
                  <span className="text-amber-400 text-base font-black">৳{selectedOrder.total_amount}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-white text-xs font-semibold"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminOrders;
