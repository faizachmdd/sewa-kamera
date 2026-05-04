import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (error) throw error;
        setCustomers(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCustomers();
  }, []);


  if (loading) return <div>Memuat data...</div>;

  return (
    <>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="font-headline-lg text-on-background">Daftar Pelanggan</h2>
          <p className="text-slate-500 text-body-md mt-1">Data pelanggan yang terdaftar di platform Lensify.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-[0_4px_24px_rgba(0,82,204,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nama Pelanggan</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tanggal Daftar</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status Akun</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {customers.map((user) => {
                const date = new Date(user.created_at);
                const initials = user.username.substring(0, 2).toUpperCase();

                return (
                  <tr key={user.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-8 py-4 text-xs font-bold text-slate-500">#{user.id}</td>
                    <td className="px-8 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs bg-blue-100 text-blue-700">
                          {initials}
                        </div>
                        <p className="text-sm font-bold text-slate-800">{user.username}</p>
                      </div>
                    </td>
                    <td className="px-8 py-4">
                      <p className="text-sm font-medium text-slate-700">{user.email}</p>
                    </td>
                    <td className="px-8 py-4">
                      <p className="text-sm text-slate-700 font-medium">{date.toLocaleDateString('id-ID')}</p>
                    </td>
                    <td className="px-8 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-700">
                        Aktif
                      </span>
                    </td>
                  </tr>
                );
              })}
              {customers.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-8 py-8 text-center text-slate-500 font-medium">Belum ada pelanggan terdaftar.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Customers;
