import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { mockStore } from '../../mock/mockStore';
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  Users,
  UtensilsCrossed,
  ArrowUpRight,
  TrendingUp,
  Banknote,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

const AdminDashboard = () => {
  const [data, setData] = useState(() => mockStore.getOverview());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    adminService.getOverview()
      .then(res => {
        if (res && res.kpis) setData(res);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex justify-center items-center text-gray-400">
        <div className="w-8 h-8 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const kpis = data?.kpis || {};
  const recentOrders = data?.recent_orders || [];
  const topSelling = data?.top_selling || [];
  const salesChart = data?.sales_chart || [];

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white font-['Cinzel']">
            Dashboard Overview
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Real-time business performance for Royal Lounge Restaurant, Noakhali.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/admin/orders"
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <span>Manage Orders</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Sales */}
        <div className="bg-[#13151f] border border-gray-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">Total Sales</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Banknote className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-black text-white">৳{kpis.total_sales?.toLocaleString() || 0}</span>
            <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Today: ৳{kpis.today_sales?.toLocaleString() || 0}
            </p>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-[#13151f] border border-gray-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">Total Orders</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-black text-white">{kpis.total_orders || 0}</span>
            <p className="text-[11px] text-amber-400 mt-1">
              Today's orders: <strong>{kpis.today_orders || 0}</strong>
            </p>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-[#13151f] border border-gray-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">Pending Action</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-black text-amber-400">{kpis.pending_orders || 0}</span>
            <p className="text-[11px] text-gray-400 mt-1">
              Delivered: {kpis.completed_orders || 0}
            </p>
          </div>
        </div>

        {/* Customers & Food Items */}
        <div className="bg-[#13151f] border border-gray-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">Menu & Customers</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-black text-white">{kpis.total_foods || 0} Dishes</span>
            <p className="text-[11px] text-gray-400 mt-1">
              Registered customers: {kpis.total_customers || 0}
            </p>
          </div>
        </div>

      </div>

      {/* 7-Day Revenue Trend Bar Chart & Top Selling */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Sales Chart (Visual Bar Representation) */}
        <div className="lg:col-span-2 bg-[#13151f] border border-gray-800 rounded-3xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">Daily Revenue Trend</h3>
              <p className="text-xs text-gray-400">Last 7 calendar days</p>
            </div>
          </div>

          <div className="h-56 flex items-end justify-between gap-2 pt-6">
            {salesChart.map((point) => {
              const maxVal = Math.max(...salesChart.map(p => p.revenue), 1000);
              const heightPct = Math.max(10, (point.revenue / maxVal) * 100);
              return (
                <div key={point.date} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <span className="text-[10px] font-bold text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    ৳{point.revenue}
                  </span>
                  <div
                    style={{ height: `${heightPct}%` }}
                    className="w-full bg-gradient-to-t from-amber-600 to-yellow-400 rounded-t-lg group-hover:brightness-125 transition-all"
                  />
                  <span className="text-[10px] text-gray-500">
                    {point.date.slice(5)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="bg-[#13151f] border border-gray-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white">Top Performing Dishes</h3>
          <p className="text-xs text-gray-400">Highest volume items ordered</p>

          <div className="space-y-3 pt-2">
            {topSelling.length === 0 ? (
              <p className="text-xs text-gray-500 py-6 text-center">No sales recorded yet</p>
            ) : (
              topSelling.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[#1a1c29] border border-gray-800">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-amber-400/10 text-amber-400 text-xs font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white line-clamp-1">{item.food_name}</p>
                      <p className="text-[10px] text-gray-400">{item.total_qty} units sold</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-400">৳{item.total_revenue}</span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Recent Orders Table */}
      <div className="bg-[#13151f] border border-gray-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Recent Customer Orders</h3>
            <p className="text-xs text-gray-400">Latest orders placed on the platform</p>
          </div>
          <Link to="/admin/orders" className="text-xs font-semibold text-amber-400 hover:underline">
            View All Orders
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/80">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-500">
                    No orders have been placed yet.
                  </td>
                </tr>
              ) : (
                recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-amber-400">
                      #{o.order_number}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-white">{o.customer_name}</p>
                      <p className="text-[10px] text-gray-500">{o.customer_phone}</p>
                    </td>
                    <td className="py-3 px-4 font-bold text-white">
                      ৳{o.total_amount}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        o.payment_status === 'paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-800 text-gray-400'
                      }`}>
                        {o.payment_method} • {o.payment_status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        o.order_status === 'delivered'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : o.order_status === 'cancelled'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {o.order_status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-400">
                      {o.created_at}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        to="/admin/orders"
                        className="px-3 py-1 rounded-lg bg-gray-800 hover:bg-amber-400 hover:text-black text-gray-300 font-semibold transition-colors"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
