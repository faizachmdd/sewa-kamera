import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '', category: '', price_per_day: '', image_url: '', description: '', available: true
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const { error } = await supabase
          .from('products')
          .update(formData)
          .eq('id', editingId);
        
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('products')
          .insert([formData]);
        
        if (error) throw error;
      }
      setIsModalOpen(false);
      fetchProducts();
      setFormData({ name: '', category: '', price_per_day: '', image_url: '', description: '', available: true });
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan produk');
    }
  };

  const handleEdit = (product) => {
    setFormData(product);
    setEditingId(product.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus produk ini?')) return;
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert('Gagal menghapus produk');
    }
  };


  const formatter = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

  const getImageUrl = (url) => {
    if (!url) return 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000'; // Fallback
    if (url.startsWith('http')) return url;
    return `http://localhost:5000\${url.startsWith('/') ? '' : '/'}\${url}`;
  };

  if (loading) return <div>Memuat data...</div>;

  return (
    <>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="font-headline-lg text-on-background">Inventaris Gear</h2>
          <p className="text-slate-500 text-body-md mt-1">Kelola ketersediaan kamera, lensa, dan aksesoris.</p>
        </div>
        <button 
          onClick={() => {
            setFormData({ name: '', category: '', price_per_day: '', image_url: '', description: '', available: true });
            setEditingId(null);
            setIsModalOpen(true);
          }}
          className="bg-primary text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-label-md hover:bg-primary-container transition-all shadow-md active:scale-95"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Tambah Gear
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-[0_4px_24px_rgba(0,82,204,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nama Gear</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Kategori</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Harga / Hari</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3">
                      <img src={getImageUrl(product.image_url)} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                      <p className="text-sm font-bold text-slate-800">{product.name}</p>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className="inline-block px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">{product.category}</span>
                  </td>
                  <td className="px-8 py-4">
                    <p className="text-sm font-medium text-slate-700">{formatter.format(product.price_per_day)}</p>
                  </td>
                  <td className="px-8 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${product.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      <span className={`w-1 h-1 rounded-full ${product.available ? 'bg-green-700' : 'bg-red-700'}`}></span> 
                      {product.available ? 'Tersedia' : 'Tidak Tersedia'}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-right flex justify-end gap-2">
                    <button onClick={() => handleEdit(product)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-8 py-8 text-center text-slate-500 font-medium">Belum ada data gear.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h3 className="text-xl font-bold mb-6 text-slate-800">{editingId ? 'Edit Gear' : 'Tambah Gear Baru'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Nama Gear</label>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Kategori</label>
                <select required name="category" value={formData.category} onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none transition-all">
                  <option value="">Pilih Kategori</option>
                  <option value="Kamera">Kamera</option>
                  <option value="Lensa">Lensa</option>
                  <option value="Aksesori">Aksesori</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Harga per Hari (Rp)</label>
                <input required type="number" name="price_per_day" value={formData.price_per_day} onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">URL Gambar</label>
                <input type="text" name="image_url" value={formData.image_url || ''} onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Deskripsi</label>
                <textarea rows="3" name="description" value={formData.description || ''} onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none transition-all"></textarea>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="available" name="available" checked={formData.available} onChange={handleInputChange} className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500" />
                <label htmlFor="available" className="text-sm font-medium text-slate-700">Tersedia untuk disewa</label>
              </div>
              <div className="flex justify-end gap-3 pt-4 mt-6 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-50 font-medium rounded-lg transition-colors">Batal</button>
                <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-md shadow-blue-200">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Inventory;
