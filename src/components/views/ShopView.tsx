import { Card, CardContent, CardHeader, Badge } from '../ui/Layout';
import { Wrench, ArrowRight, Settings, AlertCircle, Clock, Truck } from 'lucide-react';
import { formatCurrency } from '../../utils';

export function ShopView() {
  const osList = [
    { id: '1042', vehicle: 'Honda Civic Touring', plate: 'ABC-1234', client: 'Roberto Tavares', status: 'em_andamento', date: 'Hoje, 09:30', tech: 'Marcos Silva', val: 1250 },
    { id: '1043', vehicle: 'BMW 320i', plate: 'FZT-9A99', client: 'Estoque Interno', status: 'aguardando_peca', date: 'Hoje, 11:15', tech: 'João Auto', val: 890 },
    { id: '1044', vehicle: 'Jeep Compass', plate: 'PXY-1234', client: 'Mariana Costa', status: 'concluido', date: 'Ontem, 16:45', tech: 'Marcos Silva', val: 450 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Oficina Mecânica & Peças</h2>
          <p className="text-slate-400">Controle de Ordens de Serviço (O.S.), mecânicos e estoque de inventário de peças.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white/5 border border-white/10 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
             Gestão de Peças
           </button>
           <button className="bg-amber-500 text-[#141417] px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-amber-400 flex items-center gap-2 transition-colors">
             <Wrench size={16}/> Nova O.S.
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <Card className="bg-[#141417]">
           <CardContent className="p-5">
             <div className="flex items-center justify-between mb-2">
               <span className="text-slate-400 text-sm">O.S. em Andamento</span>
               <Settings size={18} className="text-amber-500 animate-spin-slow"/>
             </div>
             <h3 className="text-3xl font-bold text-white">12</h3>
           </CardContent>
         </Card>
         <Card className="bg-[#141417]">
           <CardContent className="p-5">
             <div className="flex items-center justify-between mb-2">
               <span className="text-slate-400 text-sm">Aguardando Peças</span>
               <Truck size={18} className="text-purple-400"/>
             </div>
             <h3 className="text-2xl font-bold text-white">3</h3>
           </CardContent>
         </Card>
         <Card className="bg-[#141417]">
           <CardContent className="p-5">
             <div className="flex items-center justify-between mb-2">
               <span className="text-slate-400 text-sm">O.S. Atrasadas</span>
               <AlertCircle size={18} className="text-red-500"/>
             </div>
             <h3 className="text-2xl font-bold text-white">1</h3>
           </CardContent>
         </Card>
         <Card className="bg-[#141417]">
           <CardContent className="p-5">
             <div className="flex items-center justify-between mb-2">
               <span className="text-slate-400 text-sm">Faturamento Diário</span>
               <span className="text-green-400 font-bold">$</span>
             </div>
             <h3 className="text-2xl font-bold text-white">{formatCurrency(4850)}</h3>
           </CardContent>
         </Card>
      </div>

      <Card>
         <CardHeader>Painel de OS (Visão do Chefe de Oficina)</CardHeader>
         <CardContent className="p-0">
            <table className="w-full text-left text-sm whitespace-nowrap">
               <thead className="bg-white/5 text-slate-400 border-b border-white/5">
                 <tr>
                   <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">O.S. / Data</th>
                   <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Veículo / Placa</th>
                   <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Cliente</th>
                   <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Mecânico Resp.</th>
                   <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider text-right">Status</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-white/5">
                 {osList.map(os => (
                   <tr key={os.id} className="hover:bg-white/5 transition-colors cursor-pointer group">
                     <td className="px-6 py-4">
                        <div className="font-bold text-slate-200">#{os.id}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><Clock size={10}/> {os.date}</div>
                     </td>
                     <td className="px-6 py-4">
                        <div className="font-medium text-slate-200">{os.vehicle}</div>
                        <div className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded mt-1 inline-block border border-amber-500/20">{os.plate}</div>
                     </td>
                     <td className="px-6 py-4 text-slate-300">{os.client}</td>
                     <td className="px-6 py-4 text-slate-400">
                        <div className="flex items-center gap-2">
                           <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[8px] font-bold text-slate-300">
                              {os.tech.split(' ').map(n => n[0]).join('')}
                           </div>
                           {os.tech}
                        </div>
                     </td>
                     <td className="px-6 py-4 text-right">
                        {os.status === 'em_andamento' && <Badge variant="blue">EM ANDAMENTO</Badge>}
                        {os.status === 'aguardando_peca' && <Badge variant="yellow">AGUARDANDO PEÇA</Badge>}
                        {os.status === 'concluido' && <Badge variant="green">CONCLUÍDO</Badge>}
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
         </CardContent>
      </Card>
    </div>
  );
}
