/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Database, 
  Trash2, 
  Save, 
  ShieldCheck, 
  Download,
  Store
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SettingsProps {
  appName: string;
  onUpdateAppName: (name: string) => void;
  onClearData: () => void;
  onExportData: () => void;
  onChangePassword: (password: string) => void;
}

export const Settings: React.FC<SettingsProps> = ({ 
  appName, 
  onUpdateAppName, 
  onClearData, 
  onExportData,
  onChangePassword
}) => {
  const [tempAppName, setTempAppName] = useState(appName);
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'data'>('profile');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const [passStatus, setPassStatus] = useState<'idle' | 'saving' | 'success'>('idle');

  const handleUpdateName = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('saving');
    setTimeout(() => {
      onUpdateAppName(tempAppName);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 800);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword !== confirmPassword) {
       alert('Password baru tidak cocok!');
       return;
    }
    setPassStatus('saving');
    setTimeout(() => {
      onChangePassword(newPassword);
      setPassStatus('success');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPassStatus('idle'), 2000);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-sans">Pengaturan Sistem</h1>
        <p className="text-slate-500 mt-1">Konfigurasi identitas apotek dan manajemen data.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navigation / Vertical Tabs Sidebar */}
        <div className="md:col-span-1 space-y-2">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-bold ${
              activeTab === 'profile' 
                ? 'bg-white border border-emerald-100 text-emerald-700 shadow-sm' 
                : 'text-slate-500 hover:bg-white hover:border-slate-100'
            }`}
          >
             <Store className="w-5 h-5" /> Profil Apotek
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-bold ${
              activeTab === 'security' 
                ? 'bg-white border border-blue-100 text-blue-700 shadow-sm' 
                : 'text-slate-500 hover:bg-white hover:border-slate-100'
            }`}
          >
             <ShieldCheck className="w-5 h-5" /> Keamanan
          </button>
          <button 
            onClick={() => setActiveTab('data')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-bold ${
              activeTab === 'data' 
                ? 'bg-white border border-amber-100 text-amber-700 shadow-sm' 
                : 'text-slate-500 hover:bg-white hover:border-slate-100'
            }`}
          >
             <Database className="w-5 h-5" /> Manajemen Data
          </button>
        </div>

        {/* Content Area */}
        <div className="md:col-span-2">
          <AnimatePresence mode="wait">
            {activeTab === 'profile' && (
              <motion.section 
                key="profile"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6"
              >
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                       <Store className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Identitas Apotek</h3>
                 </div>
                 
                 <form onSubmit={handleUpdateName} className="space-y-4">
                    <div className="space-y-2">
                       <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Nama Apotek Utama</label>
                       <input
                         type="text"
                         value={tempAppName}
                         onChange={(e) => setTempAppName(e.target.value)}
                         className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 transition-all font-bold text-slate-700"
                         placeholder="Contoh: Apotek Benda Farma"
                       />
                    </div>
                    <button 
                      type="submit"
                      disabled={saveStatus !== 'idle'}
                      className={`flex items-center gap-2 px-8 py-3 rounded-2xl font-bold transition-all ${
                        saveStatus === 'success' ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-100'
                      }`}
                    >
                      {saveStatus === 'saving' ? (
                         <span className="flex items-center gap-2 italic opacity-70">
                            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Save className="w-4 h-4" /></motion.div>
                            Menyimpan...
                         </span>
                      ) : saveStatus === 'success' ? (
                         <span className="flex items-center gap-2"><Save className="w-4 h-4" /> Tersimpan!</span>
                      ) : (
                         <span className="flex items-center gap-2"><Save className="w-4 h-4" /> Simpan Perubahan</span>
                      )}
                    </button>
                 </form>
              </motion.section>
            )}

            {activeTab === 'security' && (
              <motion.section 
                key="security"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6"
              >
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                       <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Keamanan</h3>
                 </div>
                 
                 <form onSubmit={handleChangePassword} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                       <div className="space-y-2">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Password Baru</label>
                          <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 transition-all font-sans"
                            placeholder="••••••••"
                            required
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Konfirmasi Password</label>
                          <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 transition-all font-sans"
                            placeholder="••••••••"
                            required
                          />
                       </div>
                    </div>
                    <button 
                      type="submit"
                      disabled={passStatus !== 'idle'}
                      className={`flex items-center gap-2 px-8 py-3 rounded-2xl font-bold transition-all ${
                        passStatus === 'success' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-800 text-white hover:bg-slate-900 shadow-lg'
                      }`}
                    >
                      {passStatus === 'saving' ? 'Memperbarui...' : passStatus === 'success' ? 'Password Diperbarui!' : 'Perbarui Password'}
                    </button>
                 </form>
              </motion.section>
            )}

            {activeTab === 'data' && (
              <motion.section 
                key="data"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6"
              >
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                       <Database className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Manajemen Data</h3>
                 </div>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button 
                      onClick={onExportData}
                      className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 group transition-all text-left"
                    >
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-white rounded-2xl text-slate-400 group-hover:text-emerald-600 shadow-sm transition-colors">
                             <Download className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="text-base font-bold text-slate-800">Ekspor Database</p>
                             <p className="text-xs text-slate-500 mt-0.5">Unduh semua data obat (.csv)</p>
                          </div>
                       </div>
                    </button>

                    <button 
                      onClick={onClearData}
                      className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-red-200 hover:bg-red-50/30 group transition-all text-left"
                    >
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-white rounded-2xl text-slate-400 group-hover:text-red-600 shadow-sm transition-colors">
                             <Trash2 className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="text-base font-bold text-slate-800">Hapus Semua Data</p>
                             <p className="text-xs text-slate-500 mt-0.5">Mereset gudang ke awal</p>
                          </div>
                       </div>
                    </button>
                 </div>
              </motion.section>
            )}
          </AnimatePresence>

          <div className="p-6 bg-slate-100/50 rounded-3xl border border-slate-100 text-center mt-8">
             <p className="text-xs text-slate-400 font-medium italic">Versi Aplikasi 1.0.5 • © 2026 Apotek Benda Farma Management System</p>
          </div>
        </div>
      </div>
    </div>
  );
};
