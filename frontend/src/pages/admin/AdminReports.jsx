import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { mockStore } from '../../mock/mockStore';
import { BarChart3, TrendingUp, PieChart, Banknote, ShoppingBag } from 'lucide-react';

const AdminReports = () => {
  const [reports, setReports] = useState(() => mockStore.getReports());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    adminService.getReports()
      .then(data => {
        if (data && data.status_summary) setReports(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="py-20 text-center text-gray-500">Generating sales analytics...</div>;
  }

  const statusSummary = reports?.status_summary || [];
  const paymentSummary = reports?.payment_summary || [];
  const bestSellers = reports?.best_sellers || [];

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white font-['Cinzel']">
          Sales & Performance Analytics
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">
          Detailed sales breakdowns, payment distribution, and menu profitability.
        </p>
      </div>

      {/* Summaries Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Status Breakdown */}
        <div className="bg-[#13151f] border border-gray-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-amber-400" /> Order Status Distribution
          </h2>
          <div className="space-y-2.5">
            {statusSummary.length === 0 ? (
              <p className="text-xs text-gray-500 py-4">No order records found.</p>
            ) : (
              statusSummary.map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[#1a1c29] border border-gray-800">
                  <span className="text-xs font-semibold text-white uppercase">{s.order_status.replace('_', ' ')}</span>
                  <div className="text-right">
                    <span className="text-xs font-bold text-amber-400">৳{s.total_val || 0}</span>
                    <span className="text-[10px] text-gray-400 ml-2">({s.count} orders)</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Payment Methods Breakdown */}
        <div className="bg-[#13151f] border border-gray-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Banknote className="w-4 h-4 text-amber-400" /> Payment Methods Summary
          </h2>
          <div className="space-y-2.5">
            {paymentSummary.length === 0 ? (
              <p className="text-xs text-gray-500 py-4">No payment records found.</p>
            ) : (
              paymentSummary.map((p, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[#1a1c29] border border-gray-800">
                  <span className="text-xs font-semibold text-white uppercase">{p.payment_method === 'cod' ? 'Cash on Delivery' : 'SSLCOMMERZ Online'}</span>
                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-400">৳{p.total_val || 0}</span>
                    <span className="text-[10px] text-gray-400 ml-2">({p.count} transactions)</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Best Selling Items Full Table */}
      <div className="bg-[#13151f] border border-gray-800 rounded-3xl p-6 space-y-4 shadow-xl">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-amber-400" /> Best-Selling Menu Items
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#171926] text-gray-400 uppercase tracking-wider border-b border-gray-800">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Dish Name</th>
                <th className="py-3 px-4">Total Servings Sold</th>
                <th className="py-3 px-4">Gross Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/80">
              {bestSellers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-gray-500">No sales data recorded yet.</td>
                </tr>
              ) : (
                bestSellers.map((item, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-bold text-amber-400">
                      #{idx + 1}
                    </td>
                    <td className="py-3 px-4 font-semibold text-white">
                      {item.food_name}
                    </td>
                    <td className="py-3 px-4 text-gray-300">
                      <span className="font-bold text-white">{item.total_quantity}</span> portions
                    </td>
                    <td className="py-3 px-4 font-black text-amber-400">
                      ৳{item.total_revenue}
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

export default AdminReports;
