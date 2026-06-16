import { Card, CardContent, CardHeader, Badge } from '../ui/Layout';
import { Search, Plus, FileText, User, CarFront, CheckCircle2, FileSignature, DollarSign, Wallet } from 'lucide-react';
import { formatCurrency } from '../../utils';

export function SalesView() {
  const ongoingSales = [
    { id: '10042', client: 'Roberto Tavares', vehicle: 'Jeep Compass Longitude', val: 145000, status: 'aguardando_assinatura', date: 'Hoje, 09:30', finance: 'Aprovado (Santander)' },
    { id: '10043', client: 'Fernanda Lima', vehicle: 'BMW 320i', val: 215000, status: 'em_financiamento', date: 'Hoje, 11:15', finance: 'Em Análise (Itaú)' },
    { id: '10044', client: 'Carlos Silva', vehicle: 'Hilux SRX', val: 280000, status: 'concluido', date: 'Ontem', finance: 'À Vista (PIX)' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Ponto de Venda & Faturamento</h2>
          <p className="text-slate-400">Formalização de negócios, emissão de contratos corporativos e simulação de financiamento.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-amber-500 text-[#141417] px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-amber-400 flex items-center gap-2 transition-colors">
            <Plus size={16}/> Iniciar Nova Venda
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Painel Esquerdo: Venda Rápida */}
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader className="bg-white/5 border-b border-white/5 flex items-center justify-between">
              <span className="text-white">Simulador de Faturamento</span>
              <DollarSign size={18} className="text-amber-500" />
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                  <div>
                     <label className="block text-[10px] uppercase text-slate-500 mb-1 font-bold tracking-widest">Selecionar Veículo (Placa/Modelo)</label>
                     <div className="relative">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input type="text" placeholder="Ex: FZT-9A99..." className="w-full bg-[#0A0A0B] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:border-amber-500 outline-none transition-colors" />
                     </div>
                  </div>
                  <div>
                     <label className="block text-[10px] uppercase text-slate-500 mb-1 font-bold tracking-widest">Selecionar Cliente (CPF/Nome)</label>
                     <div className="relative">
                        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input type="text" placeholder="Buscar cliente..." className="w-full bg-[#0A0A0B] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:border-amber-500 outline-none transition-colors" />
                     </div>
                  </div>

                  <div className="p-3 bg-white/5 border border-white/5 rounded-lg space-y-2 mt-4">
                     <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Valor do Veículo</span>
                        <span className="text-white font-medium">R$ 0,00</span>
                     </div>
                     <div className="flex justify-between text-sm border-b border-white/10 pb-2">
                        <span className="text-slate-400">Descontos</span>
                        <span className="text-red-400 font-medium">- R$ 0,00</span>
                     </div>
                     <div className="flex justify-between text-base font-bold pt-1">
                        <span className="text-white">Total a Faturar</span>
                        <span className="text-amber-500">R$ 0,00</span>
                     </div>
                  </div>

                  <button disabled className="w-full bg-amber-500 text-[#141417] py-2 rounded-lg font-bold uppercase tracking-wider text-xs opacity-50 cursor-not-allowed">
                     Avançar para Condições
                  </button>
               </div>
            </CardContent>
          </Card>
        </div>

        {/* Painel Direito: Lista de Negócios */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>Andamento das Vendas Rascunho / Vigentes</CardHeader>
            <CardContent className="p-0">
               <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white/5 text-slate-400 border-b border-white/5">
                     <tr>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Ref / Data</th>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Veículo & Cliente</th>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Condição</th>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider text-right">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                     {ongoingSales.map((sale) => (
                        <tr key={sale.id} className="hover:bg-white/5 transition-colors group cursor-pointer">
                           <td className="px-6 py-4">
                              <div className="font-bold text-slate-200">#{sale.id}</div>
                              <div className="text-[10px] text-slate-500 mt-0.5">{sale.date}</div>
                           </td>
                           <td className="px-6 py-4">
                              <div className="font-medium text-slate-200">{sale.vehicle}</div>
                              <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                                 <User size={10} /> {sale.client}
                              </div>
                           </td>
                           <td className="px-6 py-4">
                              <div className="font-medium text-slate-200">{formatCurrency(sale.val)}</div>
                              <div className="text-[10px] text-amber-500 font-bold bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded mt-1 inline-block">
                                 {sale.finance}
                              </div>
                           </td>
                           <td className="px-6 py-4 text-right">
                              {sale.status === 'aguardando_assinatura' && <Badge variant="yellow">ASSINATURA PENDENTE</Badge>}
                              {sale.status === 'em_financiamento' && <Badge variant="blue">FINANCIAMENTO</Badge>}
                              {sale.status === 'concluido' && <Badge variant="green">FOMALIZADA / PAGA</Badge>}
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-2 gap-4">
             <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                <CardContent className="p-4 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center">
                         <FileSignature size={20} />
                      </div>
                      <div>
                         <h4 className="font-bold text-slate-200 text-sm">Contratos e Termos</h4>
                         <p className="text-xs text-slate-400 mt-0.5 group-hover:text-amber-500 transition-colors">Gerir assinaturas digitais via D4Sign</p>
                      </div>
                   </div>
                </CardContent>
             </Card>
             <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                <CardContent className="p-4 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center">
                         <Wallet size={20} />
                      </div>
                      <div>
                         <h4 className="font-bold text-slate-200 text-sm">Simuladores Bancários</h4>
                         <p className="text-xs text-slate-400 mt-0.5 group-hover:text-amber-500 transition-colors">Taxas do Santander, Itaú, BV e Safra</p>
                      </div>
                   </div>
                </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
