/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Medicine, StockTransaction } from '../types';
import { 
  FileText, 
  Download, 
  Printer, 
  BarChart, 
  TrendingUp, 
  TrendingDown, 
  Archive, 
  PieChart,
  Calendar
} from 'lucide-react';
import { downloadCSV } from '../lib/exportUtils';
import { motion, AnimatePresence } from 'motion/react';

interface ReportsProps {
  medicines: Medicine[];
  transactions: StockTransaction[];
}

export const Reports: React.FC<ReportsProps> = ({ medicines, transactions }) => {
  const [reportType, setReportType] = useState<'stock' | 'sales'>('stock');

  const handleExportCSV = () => {
    if (reportType === 'stock') {
      const headers = ['id', 'name', 'category', 'stock', 'minStock', 'unit', 'price', 'expiryDate'];
      const data = medicines.map(m => ({
        ...m,
        expiryDate: new Date(m.expiryDate).toLocaleDateString('id-ID')
      }));
      downloadCSV(data, 'Laporan_Stok_Benda_Farma.csv', headers);
    } else {
      const sales = transactions.filter(t => t.type === 'OUT');
      const headers = ['id', 'medicineName', 'quantity', 'date', 'ref'];
      const data = sales.map(s => ({
        ...s,
        date: new Date(s.date).toLocaleDateString('id-ID')
      }));
      downloadCSV(data, 'Laporan_Penjualan_Benda_Farma.csv', headers);
    }
  };

  const handlePrint = () => {
    // Gunakan sedikit delay untuk memastikan stabilitas di dalam iframe
    const printButton = document.getElementById('btn-print-main');
    if (printButton) {
      printButton.innerText = 'Menyiapkan...';
      printButton.classList.add('opacity-70');
    }

    setTimeout(() => {
      try {
        window.focus();
        window.print();
      } catch (e) {
        console.error('Gagal mencetak:', e);
        alert('Browser Anda memblokir fungsi cetak di dalam preview. Silakan klik ikon "Open in new window" di pojok kanan atas editor, lalu cetak dari tab tersebut.');
      } finally {
        if (printButton) {
          printButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-printer w-5 h-5"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect width="12" height="8" x="6" y="14"></rect></svg> Cetak Laporan (PDF)`;
          printButton.classList.remove('opacity-70');
        }
      }
    }, 500);
  };

  const totalSalesCount = transactions.filter(t => t.type === 'OUT').length;
  const totalSalesQty = transactions.filter(t => t.type === 'OUT').reduce((sum, t) => sum + t.quantity, 0);
  const totalIncomingQty = transactions.filter(t => t.type === 'IN').reduce((sum, t) => sum + t.quantity, 0);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-sans">Pusat Laporan</h1>
          <p className="text-slate-500 mt-1">Analisis dan ekspor data operasional Apotek Benda Farma.</p>
        </div>
        
        <div className="flex gap-3 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm self-start md:self-end">
          <button 
            onClick={() => setReportType('stock')}
            className={`px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${
              reportType === 'stock' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <Archive className="w-4 h-4" /> Laporan Stok
          </button>
          <button 
            onClick={() => setReportType('sales')}
            className={`px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${
              reportType === 'sales' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <TrendingUp className="w-4 h-4" /> Laporan Penjualan
          </button>
        </div>
      </div>

      {/* Summary Cards for Analytics feeling */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
                  <PieChart className="w-6 h-6" />
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Jenis Obat</p>
                  <h4 className="text-xl font-black text-slate-800">{medicines.length} Produk</h4>
               </div>
            </div>
         </div>
         <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-red-50 text-red-600 rounded-2xl group-hover:scale-110 transition-transform">
                  <TrendingDown className="w-6 h-6" />
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Penjualan (Bulan Ini)</p>
                  <h4 className="text-xl font-black text-slate-800">{totalSalesQty} Item</h4>
               </div>
            </div>
         </div>
         <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-6 h-6" />
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Penerimaan Stok</p>
                  <h4 className="text-xl font-black text-slate-800">{totalIncomingQty} Item</h4>
               </div>
            </div>
         </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col md:flex-row justify-end items-center gap-3 no-print">
        <p className="text-[10px] text-slate-400 italic md:mr-4 text-center md:text-right">
          Tips: Untuk hasil PDF terbaik, buka aplikasi di <span className="font-bold">Tab Baru</span>.
        </p>
        <div className="flex gap-3">
          <button 
            id="btn-print-main"
            onClick={handlePrint}
            className="bg-white border border-slate-200 text-slate-600 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
          >
            <Printer className="w-5 h-5" /> Cetak Laporan (PDF)
          </button>
          <button 
            onClick={handleExportCSV}
            className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
          >
            <Download className="w-5 h-5" /> Ekspor Excel (CSV)
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden min-h-[500px]">
        <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center gap-3">
           <FileText className="w-6 h-6 text-emerald-600" />
           <h3 className="text-xl font-bold text-slate-800">
             {reportType === 'stock' ? 'Review Persediaan Gudang' : 'Tinjauan Penjualan Produk'}
           </h3>
        </div>

        <div className="overflow-x-auto print-m-0">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/30 border-b border-slate-100">
                {reportType === 'stock' ? (
                  <>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Nama Obat</th>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Kategori</th>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Stok</th>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Harga Jual</th>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Tgl Kadaluwarsa</th>
                  </>
                ) : (
                  <>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Tanggal</th>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Nama Obat</th>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Jumlah Penjualan</th>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">No. Ref</th>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Status</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence mode="wait">
                {reportType === 'stock' ? (
                  medicines.map((med) => (
                    <motion.tr 
                      key={med.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-8 py-6 font-bold text-slate-800">{med.name}</td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase">
                          {med.category}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`font-bold ${med.stock <= med.minStock ? 'text-amber-600' : 'text-slate-600'}`}>
                          {med.stock} {med.unit}
                        </span>
                      </td>
                      <td className="px-8 py-6 font-mono text-sm">Rp {med.price.toLocaleString('id-ID')}</td>
                      <td className="px-8 py-6 text-slate-500 font-medium">
                        {new Date(med.expiryDate).toLocaleDateString('id-ID')}
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  transactions.filter(t => t.type === 'OUT').map((trx) => (
                    <motion.tr 
                      key={trx.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2 text-slate-500">
                          <Calendar className="w-4 h-4 opacity-50" />
                          <span className="font-medium">{new Date(trx.date).toLocaleDateString('id-ID')}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 font-bold text-slate-800">{trx.medicineName}</td>
                      <td className="px-8 py-6 font-black text-red-600">-{trx.quantity} Unit</td>
                      <td className="px-8 py-6 font-mono text-xs text-slate-400 font-bold">{trx.ref || '-'}</td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-[10px] font-black uppercase">Berhasil</span>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
          
          {(reportType === 'stock' ? medicines : transactions.filter(t => t.type === 'OUT')).length === 0 && (
             <div className="p-20 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                   <Archive className="w-8 h-8 text-slate-200" />
                </div>
                <h4 className="text-slate-800 font-bold italic">Tidak Ada Data Tersedia</h4>
                <p className="text-slate-400 text-sm">Data laporan akan muncul secara otomatis mengikuti pergerakan inventaris.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
