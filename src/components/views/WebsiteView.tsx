import { Search, ChevronRight, CarFront, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../../utils';

export function WebsiteView({ onNavigateToPortal, onNavigateToAdmin }: { onNavigateToPortal: () => void, onNavigateToAdmin: () => void }) {
  const featuredCars = [
    { id: '1', name: 'BMW 320i Sport ActiveFlex', year: '2022/2023', km: '15.000', price: 215000, img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800' },
    { id: '2', name: 'Porsche Macan 2.0', year: '2021/2021', km: '28.500', price: 420000, img: 'https://images.unsplash.com/photo-1503378465-23584fa7341e?auto=format&fit=crop&q=80&w=800' },
    { id: '3', name: 'Jeep Compass Longitude', year: '2023/2023', km: '8.200', price: 165000, img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800' },
    { id: '4', name: 'Audi Q5 Performance Black', year: '2022/2022', km: '19.000', price: 345000, img: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <div className="bg-[#050505] text-slate-200 min-h-screen font-sans">
      {/* Top Banner */}
      <div className="bg-amber-500 text-black text-[10px] font-bold uppercase tracking-widest text-center py-1.5 px-4 hidden sm:block">
         [Preview Mode] Este é o protótipo do site público integrado ao sistema AutoPro SaaS.
      </div>

      {/* Website Header */}
      <header className="fixed top-0 sm:top-7 w-full border-b border-white/5 bg-[#0A0A0B]/80 backdrop-blur-xl z-50">
         <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3 cursor-pointer">
               <div className="w-10 h-10 bg-amber-500 rounded flex items-center justify-center text-black font-bold">
                 <CarFront size={24} />
               </div>
               <div>
                  <h1 className="font-bold text-xl text-white tracking-tight uppercase">Elite<span className="font-light">Veículos</span></h1>
               </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
               <a href="#" className="text-white">Estoque</a>
               <a href="#" className="text-slate-400 hover:text-white transition-colors">Venda seu Carro</a>
               <a href="#" className="text-slate-400 hover:text-white transition-colors">Financiamento</a>
               <a href="#" className="text-slate-400 hover:text-white transition-colors">Sobre Nós</a>
            </nav>

            <div className="flex items-center gap-4">
               <button onClick={onNavigateToPortal} className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors hidden sm:block">
                 Área do Cliente
               </button>
               <button onClick={onNavigateToAdmin} className="bg-white/5 border border-white/10 text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-colors">
                 Voltar ao ERP
               </button>
            </div>
         </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
         <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=2000" alt="Showroom" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent"></div>
         </div>
         
         <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter max-w-4xl leading-tight">
               Encontre o carro dos seus sonhos com <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-400">segurança e garantia</span>.
            </h2>
            <p className="mt-6 text-lg text-slate-400 max-w-2xl">
               Estoque selecionado, laudo cautelar aprovado e as melhores taxas de financiamento do mercado.
            </p>

            {/* Search Widget */}
            <div className="mt-12 w-full max-w-4xl bg-[#141417] border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row gap-4 shadow-2xl">
               <div className="flex-1 bg-[#0A0A0B] border border-white/5 rounded-xl flex items-center px-4 py-3">
                 <Search size={20} className="text-slate-500 mr-3" />
                 <input type="text" placeholder="Buscar por marca ou modelo..." className="bg-transparent text-white w-full outline-none placeholder:text-slate-600" />
               </div>
               <div className="flex gap-4">
                  <select className="bg-[#0A0A0B] border border-white/5 rounded-xl px-4 py-3 text-slate-300 outline-none w-32 focus:border-amber-500 appearance-none">
                     <option>Marca</option>
                     <option>BMW</option>
                     <option>Porsche</option>
                  </select>
                  <select className="bg-[#0A0A0B] border border-white/5 rounded-xl px-4 py-3 text-slate-300 outline-none w-32 focus:border-amber-500 appearance-none hidden sm:block">
                     <option>Ano</option>
                     <option>2023</option>
                     <option>2022</option>
                  </select>
                  <button className="bg-amber-500 text-[#141417] px-8 py-3 rounded-xl font-bold uppercase tracking-wider hover:bg-amber-400 transition-colors">
                     Buscar
                  </button>
               </div>
            </div>
         </div>
      </section>

      {/* Featured Cars */}
      <section className="py-20 px-6 bg-[#0A0A0B]">
         <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
               <div>
                 <h3 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-2">Vitrine</h3>
                 <h2 className="text-3xl font-bold text-white tracking-tight">Destaques Premium</h2>
               </div>
               <a href="#" className="text-sm font-medium text-slate-400 hover:text-white flex items-center gap-1 transition-colors">
                  Ver todo o estoque <ChevronRight size={16} />
               </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {featuredCars.map(car => (
                  <div key={car.id} className="bg-[#141417] border border-white/5 rounded-2xl overflow-hidden group cursor-pointer hover:border-white/20 transition-colors">
                     <div className="aspect-[4/3] overflow-hidden relative">
                        <img src={car.img} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-3 right-3 bg-[#0A0A0B]/80 backdrop-blur text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                           Laudo Aprovado
                        </div>
                     </div>
                     <div className="p-5">
                        <h4 className="font-bold text-white text-lg truncate" title={car.name}>{car.name}</h4>
                        <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                           <span className="bg-white/5 px-2 py-1 rounded">{car.year}</span>
                           <span className="bg-white/5 px-2 py-1 rounded">{car.km} km</span>
                        </div>
                        <div className="mt-6 flex items-center justify-between">
                           <p className="text-xl font-bold text-amber-500">{formatCurrency(car.price)}</p>
                           <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-300 group-hover:bg-amber-500 group-hover:text-[#141417] transition-colors">
                              <ChevronRight size={16} />
                           </button>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 px-6 border-t border-white/5 bg-[#141417]">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-white/5 rounded-2xl border border-white/5">
               <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mb-6">
                  <ShieldCheck size={32} />
               </div>
               <h4 className="text-lg font-bold text-white mb-2">Garantia Estendida</h4>
               <p className="text-sm text-slate-400">Todos os veículos passam por rigorosa inspeção técnica e possuem garantia de até 1 ano.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-white/5 rounded-2xl border border-white/5">
               <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mb-6">
                  <CarFront size={32} />
               </div>
               <h4 className="text-lg font-bold text-white mb-2">Compramos seu Carro</h4>
               <p className="text-sm text-slate-400">Avaliação justa baseada na FIPE. Pagamento à vista ou troco na troca imediato.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-white/5 rounded-2xl border border-white/5">
               <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mb-6">
                  <Search size={32} />
               </div>
               <h4 className="text-lg font-bold text-white mb-2">Financiamento Ágil</h4>
               <p className="text-sm text-slate-400">Aprovação de crédito online com os melhores bancos parceiros do mercado.</p>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-white/5 pt-16 pb-8 px-6">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
               <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center text-black font-bold text-sm">
                    <CarFront size={18} />
                  </div>
                  <h1 className="font-bold text-lg text-white tracking-tight uppercase">Elite<span className="font-light">Veículos</span></h1>
               </div>
               <p className="text-sm text-slate-500 leading-relaxed">
                  Referência em locação e venda de veículos premium e populares.
               </p>
            </div>
            
            <div>
               <h4 className="text-white font-bold mb-6">Links Úteis</h4>
               <ul className="space-y-3 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-amber-500 transition-colors">Ver Estoque</a></li>
                  <li><a href="#" className="hover:text-amber-500 transition-colors">Financiamento</a></li>
                  <li><a href="#" className="hover:text-amber-500 transition-colors">Vender Meu Carro</a></li>
                  <li><button onClick={onNavigateToPortal} className="hover:text-amber-500 transition-colors">Portal do Cliente</button></li>
               </ul>
            </div>

            <div>
               <h4 className="text-white font-bold mb-6">Contato</h4>
               <ul className="space-y-4 text-sm text-slate-400">
                  <li className="flex items-start gap-3">
                     <MapPin size={18} className="text-slate-500 shrink-0" />
                     <span>Av. Europa, 1200 - Jardins<br/>São Paulo, SP</span>
                  </li>
                  <li className="flex items-center gap-3">
                     <Phone size={18} className="text-slate-500 shrink-0" />
                     <span>(11) 98888-0000</span>
                  </li>
               </ul>
            </div>
         </div>
         
         <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600">
            <p>&copy; {new Date().getFullYear()} Elite Veículos e Locadora. Todos os direitos reservados.</p>
            <p>Desenvolvido com <span className="font-bold text-slate-500">AutoPro SaaS</span></p>
         </div>
      </footer>
    </div>
  );
}
