import { useState } from 'react';
import { Card, CardContent, CardHeader, Badge } from '../ui/Layout';
import { BrainCircuit, CheckCircle2, AlertTriangle, MapPin, Send } from 'lucide-react';
import { formatCurrency } from '../../utils';

export function EvaluationView() {
  const [selectedDamage, setSelectedDamage] = useState<string | null>(null);

  // SVG representation of a car - top down view
  const CarDiagram = () => (
    <svg viewBox="0 0 200 400" className="w-full max-w-[200px] mx-auto drop-shadow-xl" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="shadow"><feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.1"/></filter>
      </defs>
      {/* Background shape */}
      <rect x="30" y="20" width="140" height="360" rx="40" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
      
      {/* Hood (Capô) */}
      <path onClick={() => setSelectedDamage('Capô')} className={`car-part ${selectedDamage === 'Capô' ? 'selected' : 'fill-slate-100 stroke-slate-300'}`} d="M40 70 Q100 20 160 70 L150 120 L50 120 Z" />
      
      {/* Roof (Teto) */}
      <rect onClick={() => setSelectedDamage('Teto')} className={`car-part ${selectedDamage === 'Teto' ? 'selected' : 'fill-slate-200 stroke-slate-300'}`} x="45" y="140" width="110" height="120" rx="10" />
      
      {/* Windshield */}
      <path onClick={() => setSelectedDamage('Para-brisa')} className={`car-part ${selectedDamage === 'Para-brisa' ? 'selected' : 'fill-blue-50 stroke-blue-200'}`} d="M50 120 L150 120 L140 140 L60 140 Z" />
      
      {/* Rear Window */}
      <path onClick={() => setSelectedDamage('Vidro Traseiro')} className={`car-part ${selectedDamage === 'Vidro Traseiro' ? 'selected' : 'fill-blue-50 stroke-blue-200'}`} d="M60 260 L140 260 L150 280 L50 280 Z" />

      {/* Trunk (Porta-malas) */}
      <path onClick={() => setSelectedDamage('Porta-malas')} className={`car-part ${selectedDamage === 'Porta-malas' ? 'selected' : 'fill-slate-100 stroke-slate-300'}`} d="M40 330 L160 330 Q100 380 40 330 Z" />
      <rect onClick={() => setSelectedDamage('Porta-malas')} className={`car-part ${selectedDamage === 'Porta-malas' ? 'selected' : 'fill-slate-100 stroke-slate-300'}`} x="40" y="280" width="120" height="50" />

      {/* Doors Left */}
      <path onClick={() => setSelectedDamage('Porta Dianteira Esquerda')} className={`car-part ${selectedDamage === 'Porta Dianteira Esquerda' ? 'selected' : 'fill-slate-100 stroke-slate-300'}`} d="M30 120 L45 140 L45 200 L30 200 Z" />
      <path onClick={() => setSelectedDamage('Porta Traseira Esquerda')} className={`car-part ${selectedDamage === 'Porta Traseira Esquerda' ? 'selected' : 'fill-slate-100 stroke-slate-300'}`} d="M30 200 L45 200 L45 260 L30 280 Z" />

      {/* Doors Right */}
      <path onClick={() => setSelectedDamage('Porta Dianteira Direita')} className={`car-part ${selectedDamage === 'Porta Dianteira Direita' ? 'selected' : 'fill-slate-100 stroke-slate-300'}`} d="M170 120 L155 140 L155 200 L170 200 Z" />
      <path onClick={() => setSelectedDamage('Porta Traseira Direita')} className={`car-part ${selectedDamage === 'Porta Traseira Direita' ? 'selected' : 'fill-slate-100 stroke-slate-300'}`} d="M170 200 L155 200 L155 260 L170 280 Z" />
    </svg>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Avaliação, Consignação e Troca</h2>
        <p className="text-slate-400">Inspeção 360º com IA de precificação e laudo digital.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>Diagrama de Inspeção</CardHeader>
          <CardContent className="flex flex-col items-center">
            <p className="text-sm text-slate-400 mb-6 text-center">Clique nas peças do veículo para anotar avarias, pintura ou troca necessária.</p>
            <CarDiagram />
            
            <div className="mt-8 w-full">
              <h4 className="font-medium text-sm border-b border-white/5 pb-2 mb-3 text-white">Detalhes da Parte</h4>
              {selectedDamage ? (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded p-3 text-sm">
                  <span className="font-bold text-amber-500 block mb-1">{selectedDamage}</span>
                  <select className="w-full bg-[#0A0A0B] border border-white/10 rounded p-1 mb-2 text-white outline-none focus:border-amber-500">
                    <option>Pequeno Risco</option>
                    <option>Amassado</option>
                    <option>Repintura (Retoque)</option>
                    <option>Necessita Troca</option>
                  </select>
                  <button className="text-xs bg-amber-500 font-bold uppercase tracking-wider text-black px-2 py-1 rounded w-full">Adicionar Avaria</button>
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">Nenhuma parte selecionada.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="bg-gradient-to-r from-amber-500/10 to-transparent border-b border-white/5 flex items-center justify-between">
              <div className="flex gap-2 items-center text-amber-500">
                <BrainCircuit size={20} />
                <span className="font-semibold">Agente de Precificação IA</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 items-end mb-6">
                 <div className="flex-1">
                   <label className="block text-[10px] tracking-widest uppercase text-slate-500 mb-1 font-bold">Veículo da Avaliação</label>
                   <input disabled value="Honda HR-V EX 1.8 2020 Flex" className="w-full border-b border-white/10 py-1 font-medium text-white outline-none bg-transparent" />
                 </div>
                 <button className="bg-amber-500 font-bold tracking-widest text-[#141417] px-4 py-2 text-xs uppercase rounded-lg hover:bg-amber-400">Analisar Mercado</button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                 <div className="bg-white/5 border border-white/5 rounded-lg p-4 text-center">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Preço Mínimo</p>
                   <p className="text-lg font-bold text-white">{formatCurrency(98000)}</p>
                 </div>
                 <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4 text-center ring-1 ring-amber-500/50 relative">
                   <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-amber-500 text-[#141417] text-[9px] font-bold uppercase rounded-full px-2 py-0.5 tracking-wider">AIAvg</div>
                   <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-1">Preço Médio / Venda</p>
                   <p className="text-2xl font-bold text-amber-500">{formatCurrency(105500)}</p>
                 </div>
                 <div className="bg-white/5 border border-white/5 rounded-lg p-4 text-center">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Preço Máximo</p>
                   <p className="text-lg font-bold text-white">{formatCurrency(112000)}</p>
                 </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-400 bg-white/5 border border-white/5 p-3 rounded">
                 <CheckCircle2 size={16} className="text-green-500" />
                 Prazo médio de venda neste valor: <strong className="text-white">14 dias</strong> baseado em 240 anúncios recentes na região.
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>Geração de Contratos (Assinatura GPS / WhatsApp)</CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border border-white/10 rounded-lg flex items-start justify-between bg-white/5">
                <div>
                  <h4 className="font-medium text-white">Contrato de Compra e Consignação</h4>
                  <p className="text-sm text-slate-400 mt-1">Documento base será gerado preenchido com dados da FIPE e cliente.</p>
                  
                  <div className="mt-3 flex items-center gap-4 text-xs">
                     <span className="flex items-center gap-1 text-slate-500"><MapPin size={12}/> Capturar Coordenadas GPS (Google Maps API) no aceite</span>
                  </div>
                </div>
                <button className="bg-green-500/10 text-green-500 border border-green-500/20 px-3 py-2 rounded flex items-center gap-2 text-xs font-bold uppercase hover:bg-green-500/20 transition-colors">
                  <Send size={16} /> Enviar WhatsApp
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
