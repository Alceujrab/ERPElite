import { Card, CardContent, CardHeader, Badge } from '../ui/Layout';
import { User, Shield, Wrench, FileText, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../../utils';

export function ClientPortalView() {
  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-gradient-to-br from-amber-500/10 to-[#141417] rounded-2xl p-8 text-white relative overflow-hidden shadow-lg border border-amber-500/20">
         <div className="absolute top-0 right-0 p-8 opacity-5 text-amber-500">
           <Shield size={120} />
         </div>
         <div className="relative z-10 flex items-center gap-6">
           <div className="w-20 h-20 bg-[#0A0A0B] rounded-full flex items-center justify-center border-2 border-amber-500/20 text-amber-500 backdrop-blur">
             <User size={32} />
           </div>
           <div>
             <h1 className="text-3xl font-bold">Olá, Roberto Ferreira</h1>
             <p className="text-slate-400 mt-1">Bem-vindo ao portal do cliente AutoGestão.</p>
           </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
           <Card>
             <CardHeader>Última Aquisição & Documentos</CardHeader>
             <CardContent>
               <div className="flex items-start gap-4">
                  <div className="w-32 h-20 bg-[#141417] border border-white/5 rounded flex items-center justify-center shrink-0">
                    <span className="text-slate-500 text-xs text-center px-2">Foto Veículo</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-white">BMW 320i Sport ActiveFlex</h3>
                    <p className="text-slate-400 text-sm">Ano 2022/2023 &bull; Placa: FZT-9A99</p>
                    <div className="mt-3 flex gap-2">
                       <button className="text-[10px] uppercase font-bold tracking-wider inset-ring-1 inset-ring-white/10 bg-white/5 text-slate-300 px-3 py-1.5 rounded flex items-center gap-1 hover:bg-white/10 transition-colors">
                         <FileText size={14}/> Contrato Assinado
                       </button>
                       <button className="text-[10px] uppercase font-bold tracking-wider inset-ring-1 inset-ring-white/10 bg-white/5 text-slate-300 px-3 py-1.5 rounded flex items-center gap-1 hover:bg-white/10 transition-colors">
                         CRLV Digital
                       </button>
                    </div>
                  </div>
               </div>
             </CardContent>
           </Card>

           <Card>
             <CardHeader>Oficina - Acompanhamento em Tempo Real</CardHeader>
             <CardContent>
               <div className="border border-white/10 rounded-lg overflow-hidden bg-white/5">
                 <div className="bg-[#141417] p-3 border-b border-white/10 flex justify-between items-center sm:flex-row flex-col sm:items-center">
                    <div className="flex items-center gap-2">
                      <Wrench className="text-slate-400"/>
                      <span className="font-medium text-slate-200 text-sm">O.S. #2004 - Revisão Preventiva</span>
                    </div>
                    <Badge variant="blue">EM PROGRESSO</Badge>
                 </div>
                 <div className="p-4 relative">
                    <div className="absolute left-[27px] top-8 bottom-4 w-px bg-white/10 z-0"></div>
                    <ul className="space-y-4 relative z-10">
                      <li className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-green-500 text-[#141417] flex items-center justify-center shrink-0 shadow"><CheckCircle2 size={12}/></div>
                        <div>
                          <p className="font-medium text-sm text-slate-200">Veículo Recepcionado</p>
                          <p className="text-xs text-slate-400">10/Fev às 08:30</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-green-500 text-[#141417] flex items-center justify-center shrink-0 shadow"><CheckCircle2 size={12}/></div>
                        <div>
                          <p className="font-medium text-sm text-slate-200">Diagnóstico Concluído</p>
                          <p className="text-xs text-slate-400">Orçamento aprovado. Trocando pastilhas de freio.</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <div className="w-6 h-6 rounded-full border-2 border-amber-500 bg-[#141417] flex items-center justify-center shrink-0 shadow">
                           <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                        </div>
                        <div>
                          <p className="font-medium text-sm text-amber-500">Manutenção Ativa (Box 4)</p>
                          <p className="text-xs text-slate-400">Previsão de entrega: Hoje às 16:00.</p>
                        </div>
                      </li>
                    </ul>
                 </div>
               </div>
             </CardContent>
           </Card>
        </div>

        <div className="space-y-6">
           <Card>
             <CardHeader>Meus Pagamentos</CardHeader>
             <CardContent className="space-y-4">
                <div className="p-3 border border-white/10 bg-white/5 rounded flex justify-between items-center">
                  <div>
                    <p className="font-medium text-sm text-slate-200">Fatura Mensalidade (Anúncios)</p>
                    <p className="text-xs text-slate-400">A vencer em: 15/Mar</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-white">{formatCurrency(199.90)}</p>
                    <button className="text-xs text-amber-500 font-medium hover:underline tracking-wide uppercase">Gerar Boleto/Pix</button>
                  </div>
                </div>

                <div className="p-3 border border-white/5 bg-[#141417] rounded flex justify-between items-center opacity-70 cursor-default">
                  <div>
                    <p className="font-medium text-sm text-slate-400 line-through">Parcela Consórcio Fixa</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-0.5">Pago em: 10/Fev</p>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <p className="font-bold text-slate-500 line-through">{formatCurrency(1450.00)}</p>
                    <Badge variant="green">PAGO</Badge>
                  </div>
                </div>
             </CardContent>
           </Card>

           <Card className="bg-amber-500/10 border-amber-500/20">
             <CardContent className="p-5 text-center">
               <h3 className="font-semibold text-amber-500 mb-2">Precisa de Ajuda?</h3>
               <p className="text-xs text-slate-400 mb-4">Negocie suas faturas ou tire dúvidas direto com o financeiro / mecânica.</p>
               <button className="w-full bg-amber-500 text-[#141417] uppercase tracking-wider font-bold rounded py-2 text-xs hover:bg-amber-400 transition-colors">
                 Abrir Chat Suporte
               </button>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
