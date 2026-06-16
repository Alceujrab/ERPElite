import { useState } from 'react';
import { Card, CardContent, CardHeader, Badge } from '../ui/Layout';
import { Search, Plus, UploadCloud, Link as LinkIcon, Camera } from 'lucide-react';
import { formatCurrency } from '../../utils';

export function InventoryView() {
  const [plateSearch, setPlateSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const mockInventory = [
    { id: '1', plate: 'PXY-1234', desc: 'Jeep Compass Longitude 2.0', year: '2023', price: 165000, portals: ['WebMotors', 'Olx'], status: 'disponivel' },
    { id: '2', plate: 'ABC-9876', desc: 'Honda Civic Touring', year: '2021', price: 125000, portals: ['WebMotors'], status: 'reservado' },
    { id: '3', plate: 'MTO-0011', desc: 'BMW S1000RR (Moto)', year: '2022', price: 110000, portals: [], status: 'oficina' }
  ];

  const handleFipeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 1500); // Simulate API call to "api brasil" / fipe
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Estoque Inteligente</h2>
          <p className="text-slate-400">Integração FIPE e Portais de Automóveis.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white/5 border border-white/10 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 flex items-center gap-2 transition-colors">
            <UploadCloud size={16}/> Importar XML/CSV
          </button>
          <button className="bg-amber-500 text-[#141417] px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-amber-400 flex items-center gap-2 transition-colors">
            <Plus size={16}/> Novo Veículo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader className="bg-white/5 border-b border-white/5">
               <div className="flex items-center gap-2">
                  <Search size={18} className="text-slate-400"/>
                  <span className="text-white">Cadastro Express (API Placa/FIPE)</span>
               </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFipeSearch} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1 tracking-widest">Buscar pela Placa</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="ABC-1234" 
                      value={plateSearch}
                      onChange={(e) => setPlateSearch(e.target.value.toUpperCase())}
                      className="flex-1 bg-transparent border-b border-white/10 px-3 py-2 text-sm text-white focus:border-amber-500 outline-none uppercase font-mono transition-colors" 
                    />
                    <button type="submit" disabled={isSearching} className="bg-amber-500 text-black px-4 rounded-lg text-xs font-bold uppercase disabled:opacity-50 tracking-tighter">
                      {isSearching ? '...' : 'Buscar'}
                    </button>
                  </div>
                </div>

                {/* Mock Auto-filled data */}
                <div className="pt-4 border-t border-white/10 space-y-3 opacity-60">
                   <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] uppercase text-slate-500 mb-1 font-bold">Marca</label>
                        <input disabled value="Toyota" className="w-full bg-white/5 border border-white/10 rounded px-2 py-1 text-sm text-slate-300" />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase text-slate-500 mb-1 font-bold">Modelo</label>
                        <input disabled value="Corolla XEi" className="w-full bg-white/5 border border-white/10 rounded px-2 py-1 text-sm text-slate-300" />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase text-slate-500 mb-1 font-bold">Ano</label>
                        <input disabled value="2022/2023" className="w-full bg-white/5 border border-white/10 rounded px-2 py-1 text-sm text-slate-300" />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase text-slate-500 mb-1 font-bold">Valor FIPE</label>
                        <input disabled value="R$ 135.400" className="w-full bg-white/5 border border-white/10 rounded px-2 py-1 text-sm text-amber-500 font-medium" />
                      </div>
                   </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card>
             <CardContent className="p-0">
               <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white/5 text-slate-400 border-b border-white/5">
                    <tr>
                      <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Veículo / Placa</th>
                      <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Ano</th>
                      <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Valor</th>
                      <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Portais (Recorrentes)</th>
                      <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {mockInventory.map(item => (
                      <tr key={item.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                           <div className="font-medium text-slate-200">{item.desc}</div>
                           <div className="text-xs text-slate-500 font-mono mt-0.5">{item.plate}</div>
                        </td>
                        <td className="px-6 py-4 text-slate-400">{item.year}</td>
                        <td className="px-6 py-4 font-medium text-slate-200">{formatCurrency(item.price)}</td>
                        <td className="px-6 py-4">
                           <div className="flex gap-1">
                             {item.portals.length ? item.portals.map(p => (
                               <span key={p} className="inline-flex items-center gap-1 text-[10px] bg-blue-500/20 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded">
                                 <LinkIcon size={10} /> {p}
                               </span>
                             )) : <span className="text-xs text-slate-500">Nenhum</span>}
                           </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <Badge variant={item.status === 'disponivel' ? 'green' : item.status === 'reservado' ? 'yellow' : 'red'}>
                              {item.status.toUpperCase()}
                           </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
