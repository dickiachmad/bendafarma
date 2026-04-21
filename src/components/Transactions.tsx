/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Calendar, Hash, Package, Search, X } from 'lucide-react';
import { StockTransaction } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface TransactionsProps {
  transactions: StockTransaction[];
  onAddTransaction: () => void;
}

export const Transactions: React.FC<TransactionsProps> = ({ transactions, onAddTransaction }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = transactions.filter(trx => {
    const matchesName = trx.medicineName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRef = trx.ref && trx.ref.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesName || matchesRef;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-sans">Riwayat Transaksi</h1>
          <p className="text-slate-500 mt-1">Log mutasi stok obat Apotek Benda Farma.</p>
        </div>
        <button
          onClick={onAddTransaction}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-200 active:scale-95"
        >
          <ArrowUpRight className="w-5 h-5" />
          <span>Catat Transaksi</span>
        </button>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Cari transaksi (nama obat atau no. ref)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-12 py-3 focus:ring-2 focus:ring-emerald-500 transition-all font-sans"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden min-h-[400px]">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[400px] text-center p-8">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <Calendar className="w-10 h-10 text-slate-200" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Belum Ada Transaksi</h3>
            <p className="text-slate-500 max-w-xs mt-1">Data mutasi stok akan muncul di sini setelah Anda mencatatnya.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Waktu & Tanggal</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Nama Obat</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif text-center">Tipe</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif text-center">Jumlah</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Referensi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <AnimatePresence mode="popLayout">
                  {[...filteredTransactions].reverse().map((trx, i) => (
                    <motion.tr
                      key={trx.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      layout
                      className="group hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-100 rounded-lg text-slate-400 group-hover:bg-white group-hover:text-emerald-600 transition-all">
                            <Calendar className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium text-slate-600">
                            {new Date(trx.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: '2-digit' })}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800">{trx.medicineName}</span>
                          <span className="text-[10px] font-mono text-slate-400">ID: {trx.medicineId}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-center">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tight ${
                            trx.type === 'IN' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                          }`}>
                            {trx.type === 'IN' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownLeft className="w-3 h-3" />}
                            {trx.type === 'IN' ? 'Masuk' : 'Keluar'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span className={`text-sm font-black ${trx.type === 'IN' ? 'text-emerald-600' : 'text-red-600'}`}>
                          {trx.type === 'IN' ? '+' : '-'}{trx.quantity}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 text-slate-600">
                          <Hash className="w-3 h-3 opacity-30" />
                          <span className="text-sm font-medium">{trx.ref || '-'}</span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
            {filteredTransactions.length === 0 && searchTerm && (
              <div className="p-20 text-center">
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                   <Search className="w-10 h-10 text-slate-200" />
                </div>
                <h3 className="text-slate-800 font-bold">Transaksi Tidak Ditemukan</h3>
                <p className="text-slate-500 text-sm mt-1">Gunakan kata kunci pencarian yang berbeda.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
