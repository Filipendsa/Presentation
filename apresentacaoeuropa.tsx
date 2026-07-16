import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  CreditCard, 
  Smartphone, 
  Wifi, 
  Globe2, 
  ShieldCheck, 
  Euro, 
  PlaneTakeoff, 
  Clock,
  CheckCircle2,
  XCircle,
  TrendingUp,
  QrCode,
  MapPin,
  AlertCircle,
  Info,
  Calendar,
  Sparkles,
  Star
} from 'lucide-react';

const QRCodeMock = ({ value, label, subtitle }) => {
  return (
    <div className="flex flex-col items-center bg-white p-3 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="w-32 h-32 bg-gray-50 flex items-center justify-center relative rounded-xl border border-gray-100 overflow-hidden mb-2">
        <svg viewBox="0 0 100 100" className="w-24 h-24 text-gray-800">
          <rect x="5" y="5" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
          <rect x="10" y="10" width="12" height="12" rx="2" fill="currentColor" />
          
          <rect x="73" y="5" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
          <rect x="78" y="10" width="12" height="12" rx="2" fill="currentColor" />
          
          <rect x="5" y="73" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
          <rect x="10" y="78" width="12" height="12" rx="2" fill="currentColor" />
          
          <rect x="78" y="78" width="12" height="12" rx="2" fill="currentColor" />
          
          <path d="M 35 10 h 5 v 5 h -5 z M 45 10 h 10 v 5 h -10 z M 60 10 h 5 v 5 h -5 z" fill="currentColor" />
          <path d="M 35 20 h 15 v 5 h -15 z M 55 20 h 5 v 5 h -5 z M 65 20 h 5 v 5 h -5 z" fill="currentColor" />
          <path d="M 10 35 h 5 v 15 h -5 z M 20 35 h 10 v 5 h -10 z M 35 35 h 5 v 5 h -5 z M 45 35 h 15 v 5 h -15 z M 65 35 h 10 v 5 h -10 z" fill="currentColor" />
          <path d="M 10 55 h 15 v 5 h -15 z M 30 55 h 5 v 10 h -5 z M 40 55 h 10 v 5 h -10 z M 55 55 h 5 v 5 h -5 z M 65 55 h 15 v 5 h -15 z" fill="currentColor" />
          <path d="M 35 45 h 10 v 5 h -10 z M 50 45 h 5 v 5 h -5 z M 60 45 h 15 v 5 h -15 z" fill="currentColor" />
          <path d="M 10 65 h 5 v 5 h -5 z M 20 65 h 10 v 5 h -10 z M 35 65 h 5 v 5 h -5 z M 45 65 h 15 v 5 h -15 z M 75 65 h 15 v 5 h -15 z" fill="currentColor" />
          <path d="M 35 75 h 5 v 15 h -5 z M 45 75 h 10 v 5 h -10 z M 60 75 h 5 v 5 h -5 z M 70 75 h 5 v 10 h -5 z" fill="currentColor" />
          <path d="M 45 85 h 15 v 5 h -15 z M 65 85 h 5 v 5 h -5 z" fill="currentColor" />
        </svg>
        <div className="absolute left-0 top-0 w-full h-0.5 bg-indigo-500/50 animate-pulse"></div>
      </div>
      <span className="text-xs font-bold text-gray-800">{label}</span>
      <span className="text-[10px] text-gray-400 mb-2">{subtitle}</span>
      <a href={value} target="_blank" rel="noopener noreferrer" className="px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-full text-[10px] font-semibold transition-colors truncate max-w-[120px] text-center">
        Acessar Link
      </a>
    </div>
  );
};

const slidesData = [
  {
    id: 'intro',
    title: 'Planejamento Financeiro & Conectividade',
    subtitle: 'Nossa Viagem para a Europa',
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-6 text-center animate-fade-in">
        <div className="flex space-x-4 mb-4">
          <div className="p-4 bg-gray-900 rounded-full text-white shadow-xl">
            <CreditCard size={48} />
          </div>
          <div className="p-4 bg-green-500 rounded-full text-white shadow-xl">
            <Globe2 size={48} />
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 tracking-tight">
          Europa <span className="text-blue-600">Smart</span> Trip
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl font-medium">
          A estratégia definitiva para usar dinheiro e internet em Portugal e Espanha sem pagar taxas abusivas.
        </p>
        <div className="inline-flex items-center px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold space-x-2">
          <Calendar size={16} />
          <span>03 a 17 de Setembro</span>
        </div>
      </div>
    )
  },
  {
    id: 'strategy',
    title: 'A Estratégia dos Dois Cartões',
    content: (
      <div className="grid md:grid-cols-2 gap-8 h-full items-center">
        <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl text-white shadow-2xl transform transition hover:scale-105">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-1.5">
                Revolut Premium <span className="text-[9px] bg-green-500 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Promo</span>
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                <span className="text-white font-bold text-sm">R$ 9,99/mês</span> por 3 meses
                <span className="block text-[10px] text-gray-400 mt-0.5">Regular: R$ 19,99/mês (ou R$ 199,90/ano)</span>
              </p>
            </div>
            <CreditCard className="text-blue-400" size={32} />
          </div>
          <ul className="space-y-4">
            <li className="flex items-start"><CheckCircle2 className="text-green-400 mr-2 shrink-0 mt-0.5" /> O Cartão Principal (Titular)</li>
            <li className="flex items-start"><CheckCircle2 className="text-green-400 mr-2 shrink-0 mt-0.5" /> IOF 0% e Spread 0% no câmbio (Regra 2026)</li>
            <li className="flex items-start"><CheckCircle2 className="text-green-400 mr-2 shrink-0 mt-0.5" /> Conversão sem taxas nos fins de semana</li>
            <li className="flex items-start"><CheckCircle2 className="text-green-400 mr-2 shrink-0 mt-0.5" /> Saques grátis de até R$ 3.000/mês</li>
            <li className="flex items-start"><CheckCircle2 className="text-green-400 mr-2 shrink-0 mt-0.5" /> Benefícios Visa Platinum & Seguros Inclusos</li>
          </ul>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-emerald-700 p-8 rounded-2xl text-white shadow-2xl transform transition hover:scale-105">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">Wise</h2>
              <p className="text-xs text-green-100 mt-1">Conta Gratuita</p>
            </div>
            <Globe2 className="text-green-200" size={32} />
          </div>
          <ul className="space-y-4">
            <li className="flex items-start"><CheckCircle2 className="text-white mr-2 shrink-0 mt-0.5" /> O Cartão de Backup Essencial</li>
            <li className="flex items-start"><CheckCircle2 className="text-white mr-2 shrink-0 mt-0.5" /> IOF de 1,1% ativando a função Rende+</li>
            <li className="flex items-start"><CheckCircle2 className="text-white mr-2 shrink-0 mt-0.5" /> Taxa de conversão baixa (~0,33% a 0,57%)</li>
            <li className="flex items-start"><CheckCircle2 className="text-white mr-2 shrink-0 mt-0.5" /> Câmbio comercial transparente 24/7</li>
            <li className="flex items-start"><CheckCircle2 className="text-white mr-2 shrink-0 mt-0.5" /> 1 saque grátis/mês (após, R$ 20 fixo)</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 'taxes',
    title: 'Impostos e Taxas (O que vamos pagar?)',
    content: (
      <div className="flex flex-col h-full justify-center space-y-6">
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Info size={24} /></div>
          <div>
            <h3 className="font-bold text-lg text-gray-800">O Cenário Tributário de 2026</h3>
            <p className="text-gray-600 text-sm">O IOF padrão para gastos internacionais é de 3,5%. No entanto, as contas globais oferecem rotas legais para reduzir drasticamente esse custo.</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h4 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2 flex items-center justify-between">
              <span>Taxas Revolut Premium</span>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded font-normal">Recomendado</span>
            </h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex justify-between"><span>IOF de Remessa:</span> <span className="font-bold text-green-600">0% (Isenção Atual)</span></li>
              <li className="flex justify-between"><span>Spread de Conversão:</span> <span className="font-bold text-green-600">0% (Qualquer Dia)</span></li>
              <li className="flex justify-between"><span>Saque Físico Grátis:</span> <span className="font-bold">Até R$ 3.000/mês</span></li>
              <li className="flex justify-between"><span>Excedente do Saque:</span> <span>2% (mínimo R$ 6)</span></li>
            </ul>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h4 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2 flex items-center justify-between">
              <span>Taxas Wise (com Rende+)</span>
              <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded font-normal">Ativar no App</span>
            </h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex justify-between"><span>IOF de Remessa (Invest.):</span> <span className="font-bold text-blue-600">1,1% (via Rende+)</span></li>
              <li className="flex justify-between"><span>Taxa de Conversão:</span> <span className="font-bold text-blue-600">~ 0,33% a 0,57%</span></li>
              <li className="flex justify-between"><span>Saque Físico Grátis:</span> <span className="font-bold">1 saque gratuito/mês</span></li>
              <li className="flex justify-between"><span>Excedente do Saque:</span> <span>R$ 20 fixo por saque</span></li>
            </ul>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'planos-revolut',
    title: 'Comparativo de Planos da Revolut Brasil',
    content: (
      <div className="flex flex-col h-full justify-center space-y-4">
        <div className="overflow-x-auto bg-white rounded-xl border border-gray-200 shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
            <thead className="bg-gray-50 text-gray-700 font-bold">
              <tr>
                <th className="px-6 py-3">Plano</th>
                <th className="px-6 py-3">Mensalidade</th>
                <th className="px-6 py-3">Câmbio Sem Tarifa</th>
                <th className="px-6 py-3">Câmbio Fim de Semana</th>
                <th className="px-6 py-3">Saque Grátis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-600">
              <tr>
                <td className="px-6 py-3 font-semibold">Standard</td>
                <td className="px-6 py-3">Grátis</td>
                <td className="px-6 py-3">Até R$ 1.000/mês</td>
                <td className="px-6 py-3 text-red-500 font-semibold">1,0% taxa</td>
                <td className="px-6 py-3">R$ 1.600/mês</td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-semibold">Plus</td>
                <td className="px-6 py-3">R$ 9,99</td>
                <td className="px-6 py-3">Até R$ 3.000/mês</td>
                <td className="px-6 py-3 text-yellow-600 font-semibold">0,5% taxa</td>
                <td className="px-6 py-3">R$ 1.600/mês</td>
              </tr>
              <tr className="bg-indigo-50/50 font-medium text-indigo-900 border-l-4 border-indigo-500">
                <td className="px-6 py-3 font-bold flex items-center">Premium ⭐</td>
                <td className="px-6 py-3 font-bold">
                  <div>R$ 9,99 <span className="text-[9px] bg-green-100 text-green-800 px-1 rounded font-bold uppercase ml-1">Promo</span></div>
                  <div className="text-[9px] text-indigo-600 font-normal mt-0.5">R$ 19,99 após 3 meses</div>
                </td>
                <td className="px-6 py-3 font-bold text-green-600">Ilimitado (0%)</td>
                <td className="px-6 py-3 font-bold text-green-600">0% (Sem taxas)</td>
                <td className="px-6 py-3 font-bold">R$ 3.000/mês</td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-semibold">Metal</td>
                <td className="px-6 py-3">R$ 79,99</td>
                <td className="px-6 py-3 text-green-600">Ilimitado (0%)</td>
                <td className="px-6 py-3 text-green-600">0% (Sem taxas)</td>
                <td className="px-6 py-3">R$ 6.000/mês</td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-semibold">Ultra</td>
                <td className="px-6 py-3">R$ 249,99</td>
                <td className="px-6 py-3 text-green-600">Ilimitado (0%)</td>
                <td className="px-6 py-3 text-green-600">0% (Sem taxas)</td>
                <td className="px-6 py-3">Ilimitado</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 text-center font-medium">
          Destaque: O plano Premium se paga logo na primeira viagem longa, ao remover as taxas de fim de semana e expandir o limite de saque.
        </p>
      </div>
    )
  },
  {
    id: 'dica-ouro',
    title: 'Dica de Ouro: Como Operar na Prática',
    content: (
      <div className="grid md:grid-cols-2 gap-6 h-full items-center">
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-3">
            <span className="flex items-center justify-center bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full font-bold shrink-0">1</span>
            <div>
              <h4 className="font-bold text-gray-800">Travar Câmbio na Semana</h4>
              <p className="text-xs text-gray-600 mt-0.5">Monitore o Euro e faça a conversão manual de BRL para EUR nos dias úteis. Isso garante o câmbio perfeito e evita flutuações durante a viagem.</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-3">
            <span className="flex items-center justify-center bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full font-bold shrink-0">2</span>
            <div>
              <h4 className="font-bold text-gray-800">Sempre moeda local (EUR)</h4>
              <p className="text-xs text-gray-600 mt-0.5">Se a maquininha perguntar se deseja pagar em EUR ou BRL, escolha **sempre EUR**. Se escolher BRL, a maquininha aplicará a taxa de conversão do banco local (DCC), que é abusiva.</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-3">
            <span className="flex items-center justify-center bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full font-bold shrink-0">3</span>
            <div>
              <h4 className="font-bold text-gray-800">Ative o Rende+ no Backup</h4>
              <p className="text-xs text-gray-600 mt-0.5">No app da Wise, ative a opção "Rende+" no seu saldo em Euro. As remessas para esse saldo pagarão apenas **1,1% de IOF** (investimento) e renderão diariamente.</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-3">
            <span className="flex items-center justify-center bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full font-bold shrink-0">4</span>
            <div>
              <h4 className="font-bold text-gray-800">Pagamento por Aproximação</h4>
              <p className="text-xs text-gray-600 mt-0.5">Cadastre ambos os cartões no Apple Pay / Google Pay. Quase todas as maquininhas na Espanha e Portugal aceitam contactless diretamente, sem precisar do cartão físico.</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'acceptance',
    title: 'Aceitação e Dinheiro Vivo',
    content: (
      <div className="h-full flex flex-col justify-center">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md text-center border border-gray-100">
            <Smartphone className="mx-auto text-indigo-500 mb-4" size={40} />
            <h3 className="font-bold text-lg mb-2">Transporte Público</h3>
            <p className="text-gray-600 text-xs leading-relaxed">No Metrô de Lisboa, Metrô de Madrid e TMB de Barcelona, você não precisa comprar bilhete de papel. Basta encostar o celular ou o cartão por aproximação na catraca e o valor é debitado em EUR.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center border border-gray-100">
            <Euro className="mx-auto text-green-500 mb-4" size={40} />
            <h3 className="font-bold text-lg mb-2">Dinheiro Vivo</h3>
            <p className="text-gray-600 text-xs leading-relaxed">Embora cartões sejam aceitos em 99% das lojas de Portugal e Espanha, leve dinheiro vivo. Sintra (feiras locais) e Madrid (pequenos comércios ou gorjetas) costumam exigir papel moeda.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center border border-gray-100">
            <CreditCard className="mx-auto text-gray-800 mb-4" size={40} />
            <h3 className="font-bold text-lg mb-2">Limite Somado</h3>
            <p className="text-gray-600 text-xs leading-relaxed">Temos R$ 3.000 por mês de saque totalmente gratuito na Revolut Premium, somado a 1 saque gratuito de backup no cartão Wise. Dá para obter Euros físicos sem pagar nada de tarifas de saque.</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'telecom',
    title: 'Internet na Europa: eSIM vs Chip Físico',
    content: (
      <div className="h-full flex flex-col justify-center space-y-6">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl">
          <p className="text-xs text-blue-800 font-medium">Recomendação: Se o celular for compatível, o **eSIM** permite descer do avião com internet sem precisar abrir o aparelho ou procurar lojas no aeroporto.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border-2 border-indigo-200 bg-white p-6 rounded-xl relative">
            <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">Nossa Escolha</div>
            <h4 className="font-bold text-lg mb-2 flex items-center"><Smartphone className="mr-2 text-indigo-500" size={20}/> eSIM (Viagem de 15 Dias)</h4>
            <div className="bg-gray-50 p-3 rounded text-xs space-y-2">
              <div>
                <strong className="text-indigo-600">Airalo Eurolink (Dados):</strong>
                <br/>• 10GB / 15 dias: **€25,00**
                <br/>• 20GB / 15 dias: **€42,00**
                <br/>• Funciona em 42 países (5G local)
              </div>
              <div className="border-t pt-2">
                <strong className="text-indigo-600">Holafly (Ilimitado):</strong>
                <br/>• 15 dias: **~US$ 47** (1GB/dia de Roteador)
                <br/>• Ideal para consumo pesado de vídeos e mapas
              </div>
            </div>
          </div>
          
          <div className="border border-gray-200 bg-white p-6 rounded-xl">
            <h4 className="font-bold text-lg mb-2 flex items-center"><CreditCard className="mr-2 text-gray-600" size={20}/> Chip Físico Local (Comprar lá)</h4>
            <div className="bg-gray-50 p-3 rounded text-xs space-y-2">
              <div>
                <strong className="text-gray-800">Portugal (Vodafone Travellers):</strong>
                <br/>• Plano de turista por **~€20** (muito giga e ligações locais, 30 dias de validade).
              </div>
              <div className="border-t pt-2">
                <strong className="text-gray-800">Espanha (Orange Prepaid):</strong>
                <br/>• Planos excelentes por **€10 a €20** com até 60GB de dados para uso em 28 dias.
              </div>
              <div className="border-t pt-2 text-[10px] text-gray-500">
                💡 Nota: Por lei, roaming na União Europeia é grátis. O chip que você comprar em Portugal funciona normalmente na Espanha e vice-versa.
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'cobertura',
    title: 'Cobertura de Conectividade por Cidade',
    content: (
      <div className="grid md:grid-cols-2 gap-6 h-full items-center">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2 flex items-center">
            <MapPin className="text-red-500 mr-2" size={20} /> Portugal 🇵🇹
          </h3>
          <div className="space-y-3">
            <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
              <span className="font-bold text-sm text-gray-700 block">Lisboa & Porto</span>
              <p className="text-xs text-gray-500 mt-1">Cobertura 5G excelente de ponta a ponta (Vodafone/MEO). Wi-Fi disponível em hotéis, cafeterias modernas e rede pública do metrô.</p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
              <span className="font-bold text-sm text-gray-700 block">Sintra</span>
              <p className="text-xs text-gray-500 mt-1">Sinal muito bom na vila histórica. No entanto, a cobertura móvel pode sofrer variações ou ficar instável em trilhas fechadas nos parques e subidas dos palácios (Pena e Castelo).</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2 flex items-center">
            <MapPin className="text-red-500 mr-2" size={20} /> Espanha 🇪🇸
          </h3>
          <div className="space-y-3">
            <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
              <span className="font-bold text-sm text-gray-700 block">Barcelona</span>
              <p className="text-xs text-gray-500 mt-1">Cobertura 5G excepcional por toda a cidade e orla. Rede local robusta facilitando uso do GPS para caminhadas.</p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
              <span className="font-bold text-sm text-gray-700 block">Madrid</span>
              <p className="text-xs text-gray-500 mt-1">5G de altíssima velocidade em toda a região central. O metrô subterrâneo de Madrid possui excelente sinal de rede móvel em quase todas as linhas.</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'qrcodes',
    title: 'Download dos Apps Essenciais',
    content: (
      <div className="flex flex-col h-full justify-center space-y-4">
        <p className="text-sm text-gray-600 text-center font-medium">
          Escaneie os códigos abaixo para baixar os apps fundamentais para a viagem.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <QRCodeMock 
            value="https://revolut.com/referral/?referral-code=filipe_03_6k2p!JUL2-26-AR-BR-L1&geo-redirect" 
            label="Revolut (Filipe)" 
            subtitle="Indicação Especial"
          />
          <QRCodeMock 
            value="https://wise.com" 
            label="Wise" 
            subtitle="Cartão Backup"
          />
          <QRCodeMock 
            value="https://www.airalo.com" 
            label="Airalo" 
            subtitle="eSIM de Internet"
          />
          <QRCodeMock 
            value="https://esim.holafly.com" 
            label="Holafly" 
            subtitle="eSIM Ilimitado"
          />
        </div>
      </div>
    )
  },
  {
    id: 'summary',
    title: 'Resumo da Ópera (Regras de Ouro)',
    content: (
      <div className="flex flex-col h-full justify-center">
        <ul className="space-y-4">
          <li className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500 flex items-center">
            <div className="bg-blue-100 p-2 rounded-full mr-4"><Clock className="text-blue-600" size={24}/></div>
            <div>
              <h4 className="font-bold text-gray-800">Câmbio Planejado</h4>
              <p className="text-sm text-gray-600">Compre Euros nos dias de semana na Revolut Premium (IOF 0%) e trave a cotação. Evite flutuações e faça o planejamento com antecedência.</p>
            </div>
          </li>
          <li className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-500 flex items-center">
            <div className="bg-green-100 p-2 rounded-full mr-4"><ShieldCheck className="text-green-600" size={24}/></div>
            <div>
              <h4 className="font-bold text-gray-800">A Regra dos Dois Cartões</h4>
              <p className="text-sm text-gray-600">Revolut Premium como titular de todas as compras. Ative a Wise com Rende+ (IOF 1,1%) e deixe lá como o backup de segurança.</p>
            </div>
          </li>
          <li className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-500 flex items-center">
            <div className="bg-purple-100 p-2 rounded-full mr-4"><PlaneTakeoff className="text-purple-600" size={24}/></div>
            <div>
              <h4 className="font-bold text-gray-800">Internet Pronta</h4>
              <p className="text-sm text-gray-600">Instale e ative o eSIM um dia antes do embarque (dia 02/Set). Assim que as rodas do avião tocarem o solo em Lisboa, a internet estará ativa.</p>
            </div>
          </li>
        </ul>
        <div className="mt-8 text-center flex flex-col items-center">
          <h2 className="text-2xl font-black text-gray-800 flex items-center space-x-2">
            <span>Partiu Europa! ✈️🇵🇹🇪🇸</span>
          </h2>
          <span className="text-sm text-gray-500 font-bold mt-1">03 a 17 de Setembro • Lisboa, Porto, Sintra, Barcelona e Madrid</span>
        </div>
      </div>
    )
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slidesData.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  /* Handle keyboard navigation */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans text-gray-900">
      
      {/* Container da Apresentação (Aspect Ratio 16:9 ideal) */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col relative" style={{ height: '85vh', minHeight: '650px' }}>
        
        {/* Header Bar */}
        <div className="h-16 border-b flex items-center justify-between px-8 bg-white/80 backdrop-blur-sm z-10">
          <div className="flex items-center space-x-2 text-indigo-600 font-bold">
            <PlaneTakeoff size={24} />
            <span>EuroTrip 2026</span>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            Slide {currentSlide + 1} de {slidesData.length}
          </div>
        </div>

        {/* Slide Content Area */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 bg-gray-50/50 relative">
          {/* Header do Slide (Esconde no primeiro slide) */}
          {currentSlide !== 0 && (
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-8 border-b-4 border-indigo-500 inline-block pb-2">
              {slidesData[currentSlide].title}
            </h2>
          )}
          
          {/* Conteúdo Dinâmico */}
          <div className="h-[calc(100%-4rem)] transition-opacity duration-500 ease-in-out">
            {slidesData[currentSlide].content}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="h-20 border-t bg-white flex items-center justify-between px-8">
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
              currentSlide === 0 
                ? 'text-gray-300 cursor-not-allowed' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <ChevronLeft size={20} className="mr-2" /> Anterior
          </button>

          {/* Dots Indicator */}
          <div className="flex space-x-2">
            {slidesData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentSlide === idx ? 'bg-indigo-600 w-6' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ir para slide ${idx + 1}`}
              />
            ))}
          </div>

          <button 
            onClick={nextSlide}
            disabled={currentSlide === slidesData.length - 1}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
              currentSlide === slidesData.length - 1 
                ? 'text-gray-300 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md'
            }`}
          >
            Próximo <ChevronRight size={20} className="ml-2" />
          </button>
        </div>

      </div>
      
      {/* Dica para o usuário */}
      <div className="absolute bottom-4 text-gray-400 text-sm hidden md:block">
        Use as setas do teclado (← / →) para navegar
      </div>
    </div>
  );
}