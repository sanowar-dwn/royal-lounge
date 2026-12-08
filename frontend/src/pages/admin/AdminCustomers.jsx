import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { mockStore } from '../../mock/mockStore';
import { Users, Search, Phone, Mail, Calendar, DollarSign } from 'lucide-react';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState(() => mockStore.getCustomers());
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    adminService.getCustomers()
      .then(data => {
        if (data && data.length > 0) setCustomers(data);
        else setCustomers(mockStore.getCustomers());
        setLoading(false);
      })
      .catch(() => {
        setCustomers(mockStore.getCustomers());
        setLoading(false);
      });
  }, []);

  const filtered = customers.filter(c =>
    c.full_name?.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search)
  );

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white font-['Cinzel']">
          Customer Management
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">
          Inspect registered platform users, order counts, and lifetime customer value.
        </p>
      </div>

      {/* Search */}
      <div className="bg-[#13151f] border border-gray-800 rounded-2xl p-4">
        <div className="relative w-full max-w-sm">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or phone..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-xs text-white placeholder-gray-500 focus:outline-hidden"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-[#13151f] border border-gray-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#171926] text-gray-400 uppercase tracking-wider border-b border-gray-800">
                <th className="py-3.5 px-4">Customer Name</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Phone</th>
                <th className="py-3.5 px-4">Total Orders</th>
                <th className="py-3.5 px-4">Total Spent</th>
                <th className="py-3.5 px-4">Joined Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/80">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500">Loading customers...</td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500">No customers found.</td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs uppercase">
                        {c.full_name ? c.full_name[0] : (c.username ? c.username[0] : 'U')}
                      </div>
                      <span>{c.full_name || c.username}</span>
                    </td>
                    <td className="py-3.5 px-4 text-gray-300">
                      {c.email}
                    </td>
                    <td className="py-3.5 px-4 text-gray-400">
                      {c.phone || '—'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-bold text-[11px]">
                        {c.total_orders} orders
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-amber-400">
                      ৳{c.total_spent.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-gray-400">
                      {c.date_joined}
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

export default AdminCustomers;
