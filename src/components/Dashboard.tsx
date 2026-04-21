/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Package, AlertCircle, ShoppingCart, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Medicine } from '../types';
import { motion } from 'motion/react';

interface DashboardProps {
  medicines: Medicine[];
  onStatClick: (tabId: string) => void;
  pharmacyName: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ medicines, onStatClick, pharmacyName }) => {
  const totalStock = medicines.reduce((acc, med) => acc + med.stock, 0);
  const lowStockCount = medicines.filter(med => med.stock <= med.minStock).length;
  const totalProducts = medicines.length;
  const totalValue = medicines.reduce((acc, med) => acc + (med.stock * med.price), 0);

  const chartData = medicines.slice(0, 5).map(med => ({
    name: med.name.split(' ')[0],
    stock: med.stock,
    minStock: med.minStock
  }));

  const stats = [
    { id: 'inventory', label: 'Total Produk', value: totalProducts, icon: Package, color: 'emerald', trend: '+2 hari ini' },
    { id: 'inventory', label: 'Total Stok', value: totalStock, icon: ShoppingCart, color: 'blue', trend: '-5 item terjual' },
    { id: 'low-stock', label: 'Stok Menipis', value: lowStockCount, icon: AlertCircle, color: 'amber', trend: 'Perlu restock', isAlert: lowStockCount > 0 },
    { id: 'reports', label: 'Estimasi Nilai', value: `Rp ${(totalValue / 1000000).toFixed(1)}jt`, icon: TrendingUp, color: 'purple', trend: '+12% bln ini' },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-sans">Ringkasan Gudang</h1>
          <p className="text-slate-500 mt-1">Status stok {pharmacyName} hari ini.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => onStatClick(stat.id)}
            className={`p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 group cursor-pointer active:scale-95`}
          >
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${stat.isAlert ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-500'}`}>
                {stat.trend.includes('-') ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Visualisasi Stok</h3>
              <p className="text-sm text-slate-500">Perbandingan stok produk utama</p>
            </div>
            <select className="bg-slate-50 border-none text-sm font-medium rounded-xl px-3 py-2 text-slate-600 cursor-pointer">
              <option>Top 5 Produk</option>
              <option>Berdasarkan Kategori</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                />
                <Bar dataKey="stock" radius={[6, 6, 0, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.stock < entry.minStock ? '#f59e0b' : '#10b981'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-800">Log Aktivitas</h3>
            <button className="text-emerald-600 text-sm font-bold hover:underline">Lihat Semua</button>
          </div>
          <div className="space-y-6 flex-1">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex-shrink-0 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <p className="text-sm text-slate-800 font-medium">
                    <span className="font-bold">Apoteker</span> menambahkan stok <span className="text-emerald-600 font-bold underline">Paracetamol</span>.
                  </p>
                  <p className="text-xs text-slate-400 mt-1">2 jam yang lalu</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
