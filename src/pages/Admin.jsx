import React, { useState, useEffect } from 'react';
import { PackageOpen, Plus, Edit2, Trash2, ShieldAlert } from 'lucide-react';
import { mockData } from '../data/mockData';

const Admin = () => {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('forcaBrasil_adminProducts');
    return saved ? JSON.parse(saved) : mockData;
  });

  const [formData, setFormData] = useState({ id: '', name: '', price: '', category: 'Vestuário', image: '', description: '' });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    localStorage.setItem('forcaBrasil_adminProducts', JSON.stringify(products));
  }, [products]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setProducts(products.map(p => p.id === formData.id ? { ...formData, price: Number(formData.price) } : p));
      setIsEditing(false);
    } else {
      const newProduct = { ...formData, id: Date.now(), price: Number(formData.price) };
      setProducts([...products, newProduct]);
    }
    setFormData({ id: '', name: '', price: '', category: 'Vestuário', image: '', description: '' });
  };

  const editProduct = (product) => {
    setIsEditing(true);
    setFormData(product);
  };

  const deleteProduct = (id) => {
    if(window.confirm('Excluir equipamento do arsenal logístico?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="bg-superficie min-h-screen p-4 md:p-8 flex-1">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex items-center gap-4 mb-8">
           <ShieldAlert size={40} className="text-escarlate" />
           <div>
              <h1 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">Comando Central</h1>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Painel Administrativo da Frota</p>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-sm shadow-sm border border-gray-200 sticky top-8">
              <h2 className="text-lg font-black text-militar uppercase mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                 <Plus size={20} /> {isEditing ? 'Editar Equipamento' : 'Novo Equipamento'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nome</label>
                   <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full border border-gray-300 bg-gray-50 px-3 py-2 rounded-sm focus:outline-none focus:border-militar focus:bg-white text-sm" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Preço (R$)</label>
                      <input required type="number" step="0.01" name="price" value={formData.price} onChange={handleInputChange} className="w-full border border-gray-300 bg-gray-50 px-3 py-2 rounded-sm focus:outline-none focus:border-militar focus:bg-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Categoria</label>
                      <select name="category" value={formData.category} onChange={handleInputChange} className="w-full border border-gray-300 bg-gray-50 px-3 py-2 rounded-sm focus:outline-none focus:border-militar focus:bg-white text-sm">
                         <option value="Vestuário">Vestuário</option>
                         <option value="Cutelaria">Cutelaria</option>
                         <option value="Equipamentos">Equipamentos</option>
                      </select>
                    </div>
                 </div>
                 <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">URL da Imagem</label>
                   <input required type="text" name="image" value={formData.image} onChange={handleInputChange} className="w-full border border-gray-300 bg-gray-50 px-3 py-2 rounded-sm focus:outline-none focus:border-militar focus:bg-white text-sm" placeholder="https://..." />
                 </div>
                 <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Descrição</label>
                   <textarea required name="description" value={formData.description} onChange={handleInputChange} rows="3" className="w-full border border-gray-300 bg-gray-50 px-3 py-2 rounded-sm focus:outline-none focus:border-militar focus:bg-white text-sm"></textarea>
                 </div>

                 <div className="flex gap-2 pt-4">
                    <button type="submit" className="flex-1 bg-militar text-white font-bold py-3 text-sm rounded-sm hover:bg-[#2c3a26] transition-colors uppercase tracking-wider">{isEditing ? 'Salvar' : 'Adicionar'}</button>
                    {isEditing && (
                      <button type="button" onClick={() => { setIsEditing(false); setFormData({ id: '', name: '', price: '', category: 'Vestuário', image: '', description: '' }) }} className="px-4 border border-gray-300 text-gray-600 font-bold py-3 text-sm rounded-sm hover:bg-gray-100 transition-colors uppercase">Cancelar</button>
                    )}
                 </div>
              </form>
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-sm shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                 <h2 className="text-lg font-black text-gray-800 uppercase flex items-center gap-2">
                   <PackageOpen size={20} className="text-militar" /> Arsenal Registrado
                 </h2>
                 <span className="bg-militar text-white text-xs font-bold px-2 py-1 rounded-sm uppercase tracking-wider">{products.length} ITENS</span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                   <thead className="bg-white text-xs text-gray-500 uppercase font-black tracking-wider border-b border-gray-200">
                      <tr>
                         <th className="px-6 py-4">Equipamento</th>
                         <th className="px-6 py-4">Categoria</th>
                         <th className="px-6 py-4">Preço</th>
                         <th className="px-6 py-4 text-right">Ações</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                      {products.map(p => (
                         <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                               <div className="flex items-center gap-3">
                                  <img src={p.image} alt="Thumb" className="w-10 h-10 rounded-sm object-cover border border-gray-200" />
                                  <span className="font-bold text-gray-800">{p.name}</span>
                               </div>
                            </td>
                            <td className="px-6 py-4 text-gray-500 font-medium">{p.category}</td>
                            <td className="px-6 py-4 font-black text-militar">R$ {p.price.toFixed(2)}</td>
                            <td className="px-6 py-4 text-right">
                               <button onClick={() => editProduct(p)} className="text-gray-400 hover:text-militar p-2 transition-colors"><Edit2 size={16} /></button>
                               <button onClick={() => deleteProduct(p.id)} className="text-gray-400 hover:text-escarlate p-2 transition-colors ml-1"><Trash2 size={16} /></button>
                            </td>
                         </tr>
                      ))}
                      {products.length === 0 && (
                        <tr>
                          <td colSpan="4" className="px-6 py-12 text-center text-gray-400 font-medium">Nenhum equipamento logado no banco.</td>
                        </tr>
                      )}
                   </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Admin;
