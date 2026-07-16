import React, { useState, useEffect } from 'react';
import revolutQr from './src/assets/qrcodes/revolut.png';
import wiseQr from './src/assets/qrcodes/wise.png';
import airaloQr from './src/assets/qrcodes/airalo.png';
import holaflyQr from './src/assets/qrcodes/holafly.png';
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
  MapPin,
  AlertCircle,
  Info,
  Calendar,
  Sparkles,
  Star
} from 'lucide-react';

const QRCodeCard = ({ label, subtitle, appStoreUrl, qrCodeSrc }: { label: string; subtitle: string; appStoreUrl: string; qrCodeSrc: string }) => {
  return (
    <div className="flex flex-col items-center bg-white p-2 sm:p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="w-20 h-20 sm:w-36 sm:h-36 bg-white flex items-center justify-center rounded-xl border border-gray-100 mb-2 sm:mb-3 p-1.5 overflow-hidden">
        <img src={qrCodeSrc} alt={`QR Code ${label}`} className="w-full h-full object-contain" />
      </div>
      <span className="text-xs sm:text-sm font-bold text-gray-800 text-center">{label}</span>
      <span className="text-[9px] sm:text-[10px] text-gray-400 mb-1.5 sm:mb-2 text-center">{subtitle}</span>
      <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="px-2 py-0.5 sm:px-3 sm:py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-full text-[9px] sm:text-[10px] font-semibold transition-colors">
        App Store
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
      <div className="flex flex-col items-center justify-center h-full space-y-4 md:space-y-6 text-center animate-fade-in py-4">
        <div className="flex space-x-4 mb-2 md:mb-4">
          <div className="p-3 md:p-4 bg-gray-900 rounded-full text-white shadow-xl">
            <CreditCard className="w-8 h-8 md:w-12 md:h-12" />
          </div>
          <div className="p-3 md:p-4 bg-green-500 rounded-full text-white shadow-xl">
            <Globe2 className="w-8 h-8 md:w-12 md:h-12" />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-gray-800 tracking-tight">
          Europa <span className="text-blue-600">Smart</span> Trip
        </h1>
        <p className="text-sm sm:text-base md:text-xl text-gray-600 max-w-2xl font-medium px-2">
          A estratégia definitiva para usar dinheiro e internet em Portugal e Espanha sem pagar taxas abusivas.
        </p>
        <div className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-indigo-50 text-indigo-700 rounded-full text-xs md:text-sm font-semibold space-x-2">
          <Calendar className="w-4 h-4" />
          <span>03 a 17 de Setembro</span>
        </div>
      </div>
    )
  },
  {
    id: 'strategy',
    title: 'A Estratégia dos Dois Cartões',
    content: (
      <div className="grid md:grid-cols-2 gap-4 md:gap-8 h-full items-center">
        <div className="bg-gradient-to-br from-gray-900 to-black p-5 md:p-8 rounded-2xl text-white shadow-2xl transform transition hover:scale-105">
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold flex items-center gap-1.5">
                Revolut Premium <span className="text-[9px] bg-green-500 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Promo</span>
              </h2>
              <p className="text-[10px] md:text-xs text-gray-400 mt-1">
                <span className="text-white font-bold text-xs md:text-sm">R$ 9,99/mês</span> por 3 meses
                <span className="block text-[9px] md:text-[10px] text-gray-400 mt-0.5">Regular: R$ 19,99/mês (ou R$ 199,90/ano)</span>
              </p>
            </div>
            <CreditCard className="text-blue-400 w-6 h-6 md:w-8 md:h-8 shrink-0" />
          </div>
          <ul className="space-y-2 md:space-y-4 text-xs md:text-sm">
            <li className="flex items-start"><CheckCircle2 className="text-green-400 mr-2 shrink-0 mt-0.5 w-4 h-4" /> O Cartão Principal (Titular)</li>
            <li className="flex items-start"><CheckCircle2 className="text-green-400 mr-2 shrink-0 mt-0.5 w-4 h-4" /> IOF 0% e Spread 0% no câmbio (Regra 2026)</li>
            <li className="flex items-start"><CheckCircle2 className="text-green-400 mr-2 shrink-0 mt-0.5 w-4 h-4" /> Conversão sem taxas nos fins de semana</li>
            <li className="flex items-start"><CheckCircle2 className="text-green-400 mr-2 shrink-0 mt-0.5 w-4 h-4" /> Saques grátis de até R$ 3.000/mês</li>
            <li className="flex items-start"><CheckCircle2 className="text-green-400 mr-2 shrink-0 mt-0.5 w-4 h-4" /> Benefícios Visa Platinum & Seguros Inclusos</li>
          </ul>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-emerald-700 p-5 md:p-8 rounded-2xl text-white shadow-2xl transform transition hover:scale-105">
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold">Wise</h2>
              <p className="text-[10px] md:text-xs text-green-100 mt-1">Conta Gratuita</p>
            </div>
            <Globe2 className="text-green-200 w-6 h-6 md:w-8 md:h-8 shrink-0" />
          </div>
          <ul className="space-y-2 md:space-y-4 text-xs md:text-sm">
            <li className="flex items-start"><CheckCircle2 className="text-white mr-2 shrink-0 mt-0.5 w-4 h-4" /> O Cartão de Backup Essencial</li>
            <li className="flex items-start"><CheckCircle2 className="text-white mr-2 shrink-0 mt-0.5 w-4 h-4" /> IOF de 1,1% ativando a função Rende+</li>
            <li className="flex items-start"><CheckCircle2 className="text-white mr-2 shrink-0 mt-0.5 w-4 h-4" /> Taxa de conversão baixa (~0,33% a 0,57%)</li>
            <li className="flex items-start"><CheckCircle2 className="text-white mr-2 shrink-0 mt-0.5 w-4 h-4" /> Câmbio comercial transparente 24/7</li>
            <li className="flex items-start"><CheckCircle2 className="text-white mr-2 shrink-0 mt-0.5 w-4 h-4" /> 1 saque grátis/mês (após, R$ 20 fixo)</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 'taxes',
    title: 'Impostos e Taxas (O que vamos pagar?)',
    content: (
      <div className="flex flex-col h-full justify-center space-y-4 md:space-y-6">
        <div className="bg-blue-50 p-3 md:p-4 rounded-xl border border-blue-100 shadow-sm flex items-center space-x-3 md:space-x-4">
          <div className="p-2 md:p-3 bg-blue-100 text-blue-600 rounded-lg shrink-0"><Info className="w-5 h-5 md:w-6 md:h-6" /></div>
          <div>
            <h3 className="font-bold text-sm md:text-lg text-gray-800">O Cenário Tributário de 2026</h3>
            <p className="text-gray-600 text-xs md:text-sm">O IOF padrão para gastos internacionais é de 3,5%. No entanto, as contas globais oferecem rotas legais para reduzir drasticamente esse custo.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          <div className="bg-gray-50 p-4 md:p-6 rounded-xl border border-gray-200">
            <h4 className="font-bold text-base md:text-lg mb-3 md:mb-4 text-gray-800 border-b pb-2 flex items-center justify-between">
              <span>Taxas Revolut Premium</span>
              <span className="text-[10px] bg-green-100 text-green-800 px-2 py-0.5 rounded font-normal">Recomendado</span>
            </h4>
            <ul className="space-y-2 md:space-y-3 text-xs md:text-sm text-gray-600">
              <li className="flex justify-between"><span>IOF de Remessa:</span> <span className="font-bold text-green-600">0% (Isenção Atual)</span></li>
              <li className="flex justify-between"><span>Spread de Conversão:</span> <span className="font-bold text-green-600">0% (Qualquer Dia)</span></li>
              <li className="flex justify-between"><span>Saque Físico Grátis:</span> <span className="font-bold">Até R$ 3.000/mês</span></li>
              <li className="flex justify-between"><span>Excedente do Saque:</span> <span>2% (mínimo R$ 6)</span></li>
            </ul>
          </div>
          <div className="bg-gray-50 p-4 md:p-6 rounded-xl border border-gray-200">
            <h4 className="font-bold text-base md:text-lg mb-3 md:mb-4 text-gray-800 border-b pb-2 flex items-center justify-between">
              <span>Taxas Wise (com Rende+)</span>
              <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded font-normal">Ativar no App</span>
            </h4>
            <ul className="space-y-2 md:space-y-3 text-xs md:text-sm text-gray-600">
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
          <table className="min-w-full divide-y divide-gray-200 text-left text-xs md:text-sm">
            <thead className="bg-gray-50 text-gray-700 font-bold whitespace-nowrap">
              <tr>
                <th className="px-3 py-2 md:px-6 md:py-3">Plano</th>
                <th className="px-3 py-2 md:px-6 md:py-3">Mensalidade</th>
                <th className="px-3 py-2 md:px-6 md:py-3">Câmbio Sem Tarifa</th>
                <th className="px-3 py-2 md:px-6 md:py-3">Câmbio Fim de Semana</th>
                <th className="px-3 py-2 md:px-6 md:py-3">Saque Grátis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-600 whitespace-nowrap">
              <tr>
                <td className="px-3 py-2 md:px-6 md:py-3 font-semibold">Standard</td>
                <td className="px-3 py-2 md:px-6 md:py-3">Grátis</td>
                <td className="px-3 py-2 md:px-6 md:py-3">Até R$ 1.000/mês</td>
                <td className="px-3 py-2 md:px-6 md:py-3 text-red-500 font-semibold">1,0% taxa</td>
                <td className="px-3 py-2 md:px-6 md:py-3">R$ 1.600/mês</td>
              </tr>
              <tr>
                <td className="px-3 py-2 md:px-6 md:py-3 font-semibold">Plus</td>
                <td className="px-3 py-2 md:px-6 md:py-3">R$ 9,99</td>
                <td className="px-3 py-2 md:px-6 md:py-3">Até R$ 3.000/mês</td>
                <td className="px-3 py-2 md:px-6 md:py-3 text-yellow-600 font-semibold">0,5% taxa</td>
                <td className="px-3 py-2 md:px-6 md:py-3">R$ 1.600/mês</td>
              </tr>
              <tr className="bg-indigo-50/50 font-medium text-indigo-900 border-l-4 border-indigo-500">
                <td className="px-3 py-2 md:px-6 md:py-3 font-bold flex items-center">Premium ⭐</td>
                <td className="px-3 py-2 md:px-6 md:py-3 font-bold">
                  <div>R$ 9,99 <span className="text-[9px] bg-green-100 text-green-800 px-1 rounded font-bold uppercase ml-1">Promo</span></div>
                  <div className="text-[9px] text-indigo-600 font-normal mt-0.5">R$ 19,99 após 3 meses</div>
                </td>
                <td className="px-3 py-2 md:px-6 md:py-3 font-bold text-green-600">Ilimitado (0%)</td>
                <td className="px-3 py-2 md:px-6 md:py-3 font-bold text-green-600">0% (Sem taxas)</td>
                <td className="px-3 py-2 md:px-6 md:py-3 font-bold">R$ 3.000/mês</td>
              </tr>
              <tr>
                <td className="px-3 py-2 md:px-6 md:py-3 font-semibold">Metal</td>
                <td className="px-3 py-2 md:px-6 md:py-3">R$ 79,99</td>
                <td className="px-3 py-2 md:px-6 md:py-3 text-green-600">Ilimitado (0%)</td>
                <td className="px-3 py-2 md:px-6 md:py-3 text-green-600">0% (Sem taxas)</td>
                <td className="px-3 py-2 md:px-6 md:py-3">R$ 6.000/mês</td>
              </tr>
              <tr>
                <td className="px-3 py-2 md:px-6 md:py-3 font-semibold">Ultra</td>
                <td className="px-3 py-2 md:px-6 md:py-3">R$ 249,99</td>
                <td className="px-3 py-2 md:px-6 md:py-3 text-green-600">Ilimitado (0%)</td>
                <td className="px-3 py-2 md:px-6 md:py-3 text-green-600">0% (Sem taxas)</td>
                <td className="px-3 py-2 md:px-6 md:py-3">Ilimitado</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[10px] md:text-xs text-gray-500 text-center font-medium">
          Destaque: O plano Premium se paga logo na primeira viagem longa, ao remover as taxas de fim de semana e expandir o limite de saque.
        </p>
      </div>
    )
  },
  {
    id: 'dica-ouro',
    title: 'Dica de Ouro: Como Operar na Prática',
    content: (
      <div className="grid md:grid-cols-2 gap-4 md:gap-6 h-full items-center">
        <div className="space-y-3 md:space-y-4">
          <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-2 md:space-x-3">
            <span className="flex items-center justify-center bg-indigo-100 text-indigo-700 w-6 h-6 md:w-8 md:h-8 rounded-full font-bold shrink-0 text-xs md:text-sm">1</span>
            <div>
              <h4 className="font-bold text-sm md:text-base text-gray-800">Travar Câmbio na Semana</h4>
              <p className="text-[10px] md:text-xs text-gray-600 mt-0.5">Monitore o Euro e faça a conversão manual de BRL para EUR nos dias úteis. Isso garante o câmbio perfeito e evita flutuações durante a viagem.</p>
            </div>
          </div>
          <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-2 md:space-x-3">
            <span className="flex items-center justify-center bg-indigo-100 text-indigo-700 w-6 h-6 md:w-8 md:h-8 rounded-full font-bold shrink-0 text-xs md:text-sm">2</span>
            <div>
              <h4 className="font-bold text-sm md:text-base text-gray-800">Sempre moeda local (EUR)</h4>
              <p className="text-[10px] md:text-xs text-gray-600 mt-0.5">Se a maquininha perguntar se deseja pagar em EUR ou BRL, escolha **sempre EUR**. Se escolher BRL, a maquininha aplicará a taxa de conversão do banco local (DCC), que é abusiva.</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 md:space-y-4">
          <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-2 md:space-x-3">
            <span className="flex items-center justify-center bg-indigo-100 text-indigo-700 w-6 h-6 md:w-8 md:h-8 rounded-full font-bold shrink-0 text-xs md:text-sm">3</span>
            <div>
              <h4 className="font-bold text-sm md:text-base text-gray-800">Ative o Rende+ no Backup</h4>
              <p className="text-[10px] md:text-xs text-gray-600 mt-0.5">No app da Wise, ative a opção "Rende+" no seu saldo em Euro. As remessas para esse saldo pagarão apenas **1,1% de IOF** (investimento) e renderão diariamente.</p>
            </div>
          </div>
          <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-2 md:space-x-3">
            <span className="flex items-center justify-center bg-indigo-100 text-indigo-700 w-6 h-6 md:w-8 md:h-8 rounded-full font-bold shrink-0 text-xs md:text-sm">4</span>
            <div>
              <h4 className="font-bold text-sm md:text-base text-gray-800">Pagamento por Aproximação</h4>
              <p className="text-[10px] md:text-xs text-gray-600 mt-0.5">Cadastre ambos os cartões no Apple Pay / Google Pay. Quase todas as maquininhas na Espanha e Portugal aceitam contactless diretamente, sem precisar do cartão físico.</p>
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
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-white p-4 md:p-6 rounded-xl shadow-md text-center border border-gray-100">
            <Smartphone className="mx-auto text-indigo-500 mb-2 md:mb-4 w-8 h-8 md:w-10 md:h-10" />
            <h3 className="font-bold text-sm md:text-lg mb-1 md:mb-2">Transporte Público</h3>
            <p className="text-gray-600 text-[10px] md:text-xs leading-relaxed">No Metrô de Lisboa, Metrô de Madrid e TMB de Barcelona, você não precisa comprar bilhete de papel. Basta encostar o celular ou o cartão por aproximação na catraca e o valor é debitado em EUR.</p>
          </div>
          <div className="bg-white p-4 md:p-6 rounded-xl shadow-md text-center border border-gray-100">
            <Euro className="mx-auto text-green-500 mb-2 md:mb-4 w-8 h-8 md:w-10 md:h-10" />
            <h3 className="font-bold text-sm md:text-lg mb-1 md:mb-2">Dinheiro Vivo</h3>
            <p className="text-gray-600 text-[10px] md:text-xs leading-relaxed">Embora cartões sejam aceitos em 99% das lojas de Portugal e Espanha, leve dinheiro vivo. Sintra (feiras locais) e Madrid (pequenos comércios ou gorjetas) costumam exigir papel moeda.</p>
          </div>
          <div className="bg-white p-4 md:p-6 rounded-xl shadow-md text-center border border-gray-100">
            <CreditCard className="mx-auto text-gray-800 mb-2 md:mb-4 w-8 h-8 md:w-10 md:h-10" />
            <h3 className="font-bold text-sm md:text-lg mb-1 md:mb-2">Limite Somado</h3>
            <p className="text-gray-600 text-[10px] md:text-xs leading-relaxed">Temos R$ 3.000 por mês de saque totalmente gratuito na Revolut Premium, somado a 1 saque gratuito de backup no cartão Wise. Dá para obter Euros físicos sem pagar nada de tarifas de saque.</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'telecom',
    title: 'Internet na Europa: eSIM vs Chip Físico',
    content: (
      <div className="h-full flex flex-col justify-center space-y-4 md:space-y-6">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-3 md:p-4 rounded-r-xl">
          <p className="text-[10px] md:text-xs text-blue-800 font-medium">Recomendação: Se o celular for compatível, o **eSIM** permite descer do avião com internet sem precisar abrir o aparelho ou procurar lojas no aeroporto.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          <div className="border-2 border-indigo-200 bg-white p-4 md:p-6 rounded-xl relative">
            <div className="absolute top-0 right-0 bg-indigo-500 text-white text-[9px] md:text-xs font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-bl-lg rounded-tr-lg">Nossa Escolha</div>
            <h4 className="font-bold text-sm md:text-lg mb-2 flex items-center"><Smartphone className="mr-2 text-indigo-500 w-4 h-4 md:w-5 md:h-5" /> eSIM (Viagem de 15 Dias)</h4>
            <div className="bg-gray-50 p-2 md:p-3 rounded text-[10px] md:text-xs space-y-1.5 md:space-y-2">
              <div>
                <strong className="text-indigo-600">Airalo Eurolink (Dados):</strong>
                <br />• 10GB / 15 dias: **€25,00**
                <br />• 20GB / 15 dias: **€42,00**
                <br />• Funciona em 42 países (5G local)
              </div>
              <div className="border-t pt-1.5 md:pt-2">
                <strong className="text-indigo-600">Holafly (Ilimitado):</strong>
                <br />• 15 dias: **~US$ 47** (1GB/dia de Roteador)
                <br />• Ideal para consumo pesado de vídeos e mapas
              </div>
            </div>
          </div>

          <div className="border border-gray-200 bg-white p-4 md:p-6 rounded-xl">
            <h4 className="font-bold text-sm md:text-lg mb-2 flex items-center"><CreditCard className="mr-2 text-gray-600 w-4 h-4 md:w-5 md:h-5" /> Chip Físico Local (Comprar lá)</h4>
            <div className="bg-gray-50 p-2 md:p-3 rounded text-[10px] md:text-xs space-y-1.5 md:space-y-2">
              <div>
                <strong className="text-gray-800">Portugal (Vodafone Travellers):</strong>
                <br />• Plano de turista por **~€20** (muito giga e ligações locais, 30 dias de validade).
              </div>
              <div className="border-t pt-1.5 md:pt-2">
                <strong className="text-gray-800">Espanha (Orange Prepaid):</strong>
                <br />• Planos excelentes por **€10 a €20** com até 60GB de dados para uso em 28 dias.
              </div>
              <div className="border-t pt-1.5 md:pt-2 text-[9px] md:text-[10px] text-gray-500">
                💡 Nota: Roaming na União Europeia é grátis. O chip comprado em Portugal funciona normalmente na Espanha e vice-versa.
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
      <div className="grid md:grid-cols-2 gap-4 md:gap-6 h-full items-center">
        <div className="space-y-3 md:space-y-4">
          <h3 className="text-sm md:text-lg font-bold text-gray-800 border-b pb-1.5 md:pb-2 flex items-center">
            <MapPin className="text-red-500 mr-2 w-4 h-4 md:w-5 md:h-5" /> Portugal 🇵🇹
          </h3>
          <div className="space-y-2 md:space-y-3">
            <div className="bg-white p-2.5 md:p-3 rounded-lg border border-gray-100 shadow-sm">
              <span className="font-bold text-xs md:text-sm text-gray-700 block">Lisboa & Porto</span>
              <p className="text-[10px] md:text-xs text-gray-500 mt-1">Cobertura 5G excelente de ponta a ponta (Vodafone/MEO). Wi-Fi disponível em hotéis, cafeterias modernas e rede pública do metrô.</p>
            </div>
            <div className="bg-white p-2.5 md:p-3 rounded-lg border border-gray-100 shadow-sm">
              <span className="font-bold text-xs md:text-sm text-gray-700 block">Sintra</span>
              <p className="text-[10px] md:text-xs text-gray-500 mt-1">Sinal muito bom na vila histórica. No entanto, a cobertura móvel pode sofrer variações ou ficar instável em trilhas fechadas nos parques e subidas dos palácios (Pena e Castelo).</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 md:space-y-4">
          <h3 className="text-sm md:text-lg font-bold text-gray-800 border-b pb-1.5 md:pb-2 flex items-center">
            <MapPin className="text-red-500 mr-2 w-4 h-4 md:w-5 md:h-5" /> Espanha 🇪🇸
          </h3>
          <div className="space-y-2 md:space-y-3">
            <div className="bg-white p-2.5 md:p-3 rounded-lg border border-gray-100 shadow-sm">
              <span className="font-bold text-xs md:text-sm text-gray-700 block">Barcelona</span>
              <p className="text-[10px] md:text-xs text-gray-500 mt-1">Cobertura 5G excepcional por toda a cidade e orla. Rede local robusta facilitando uso do GPS para caminhadas.</p>
            </div>
            <div className="bg-white p-2.5 md:p-3 rounded-lg border border-gray-100 shadow-sm">
              <span className="font-bold text-xs md:text-sm text-gray-700 block">Madrid</span>
              <p className="text-[10px] md:text-xs text-gray-500 mt-1">5G de altíssima velocidade em toda a região central. O metrô subterrâneo de Madrid possui excelente sinal de rede móvel em quase todas as linhas.</p>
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
      <div className="flex flex-col h-full justify-center space-y-3 md:space-y-4">
        <p className="text-xs md:text-sm text-gray-600 text-center font-medium">
          Escaneie os códigos abaixo com a câmera do iPhone para baixar os apps direto na App Store.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
          <QRCodeCard
            label="Revolut"
            subtitle="Cartão Principal"
            appStoreUrl="https://revolut.com/referral/?referral-code=filipe_03_6k2p!JUL2-26-AR-BR-L1&geo-redirect"
            qrCodeSrc={revolutQr}
          />
          <QRCodeCard
            label="Wise"
            subtitle="Cartão Backup"
            appStoreUrl="https://wise.com/invite/ahpc/filipenogueiras"
            qrCodeSrc={wiseQr}
          />
          <QRCodeCard
            label="Airalo"
            subtitle="eSIM de Internet"
            appStoreUrl="https://apps.apple.com/us/app/airalo-esim-for-travel-data/id1475911720"
            qrCodeSrc={airaloQr}
          />
          <QRCodeCard
            label="Holafly"
            subtitle="eSIM Ilimitado"
            appStoreUrl="https://apps.apple.com/us/app/holafly-esim-unlimited-data/id1629600786"
            qrCodeSrc={holaflyQr}
          />
        </div>
      </div>
    )
  },
  {
    id: 'summary',
    title: 'Resumo da Ópera (Regras de Ouro)',
    content: (
      <div className="flex flex-col h-full justify-center space-y-3 md:space-y-4">
        <ul className="space-y-3 md:space-y-4">
          <li className="bg-white p-3 md:p-4 rounded-lg shadow-sm border-l-4 border-blue-500 flex items-center">
            <div className="bg-blue-100 p-1.5 md:p-2 rounded-full mr-3 md:mr-4 shrink-0"><Clock className="text-blue-600 w-5 h-5 md:w-6 md:h-6" /></div>
            <div>
              <h4 className="font-bold text-sm md:text-base text-gray-800">Câmbio Planejado</h4>
              <p className="text-xs md:text-sm text-gray-600">Compre Euros nos dias de semana na Revolut Premium (IOF 0%) e trave a cotação. Evite flutuações e faça o planejamento com antecedência.</p>
            </div>
          </li>
          <li className="bg-white p-3 md:p-4 rounded-lg shadow-sm border-l-4 border-green-500 flex items-center">
            <div className="bg-green-100 p-1.5 md:p-2 rounded-full mr-3 md:mr-4 shrink-0"><ShieldCheck className="text-green-600 w-5 h-5 md:w-6 md:h-6" /></div>
            <div>
              <h4 className="font-bold text-sm md:text-base text-gray-800">A Regra dos Dois Cartões</h4>
              <p className="text-xs md:text-sm text-gray-600">Revolut Premium como titular de todas as compras. Ative a Wise com Rende+ (IOF 1,1%) e deixe lá como o backup de segurança.</p>
            </div>
          </li>
          <li className="bg-white p-3 md:p-4 rounded-lg shadow-sm border-l-4 border-purple-500 flex items-center">
            <div className="bg-purple-100 p-1.5 md:p-2 rounded-full mr-3 md:mr-4 shrink-0"><PlaneTakeoff className="text-purple-600 w-5 h-5 md:w-6 md:h-6" /></div>
            <div>
              <h4 className="font-bold text-sm md:text-base text-gray-800">Internet Pronta</h4>
              <p className="text-xs md:text-sm text-gray-600">Instale e ative o eSIM um dia antes do embarque (dia 02/Set). Assim que as rodas do avião tocarem o solo em Lisboa, a internet estará ativa.</p>
            </div>
          </li>
        </ul>
        <div className="mt-4 md:mt-8 text-center flex flex-col items-center">
          <h2 className="text-xl md:text-2xl font-black text-gray-800 flex items-center space-x-2">
            <span>Partiu Europa! ✈️🇵🇹🇪🇸</span>
          </h2>
          <span className="text-xs md:text-sm text-gray-500 font-bold mt-1">03 a 17 de Setembro • Lisboa, Porto, Sintra, Barcelona e Madrid</span>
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
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-0 md:p-4 font-sans text-gray-900 overflow-x-hidden">

      {/* Container da Apresentação (Aspect Ratio 16:9 ideal) */}
      <div className="w-full h-[100dvh] md:h-[85vh] md:min-h-[650px] md:max-w-5xl bg-white md:rounded-3xl shadow-2xl overflow-hidden flex flex-col relative">

        {/* Header Bar */}
        <div className="h-14 md:h-16 border-b flex items-center justify-between px-4 md:px-8 bg-white/80 backdrop-blur-sm z-10 shrink-0">
          <div className="flex items-center space-x-2 text-indigo-600 font-bold">
            <PlaneTakeoff className="w-5 h-5 md:w-6 md:h-6" />
            <span className="text-sm md:text-base">EuroTrip 2026</span>
          </div>
          <div className="text-xs md:text-sm text-gray-500 font-medium">
            Slide {currentSlide + 1} de {slidesData.length}
          </div>
        </div>

        {/* Slide Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-12 bg-gray-50/50 relative">
          {/* Header do Slide (Esconde no primeiro slide) */}
          {currentSlide !== 0 && (
            <h2 className="text-xl md:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-4 md:mb-8 border-b-4 border-indigo-500 inline-block pb-2">
              {slidesData[currentSlide].title}
            </h2>
          )}

          {/* Conteúdo Dinâmico */}
          <div className="min-h-fit transition-opacity duration-500 ease-in-out">
            {slidesData[currentSlide].content}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="h-16 md:h-20 border-t bg-white flex items-center justify-between px-4 md:px-8 shrink-0">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`flex items-center px-2.5 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${currentSlide === 0
              ? 'text-gray-300 cursor-not-allowed'
              : 'text-gray-700 hover:bg-gray-100'
              }`}
          >
            <ChevronLeft className="w-4 h-4 mr-1 md:mr-2" /> <span className="hidden sm:inline">Anterior</span>
          </button>

          {/* Dots Indicator */}
          <div className="flex space-x-1.5 md:space-x-2 overflow-x-auto py-1 max-w-[40%] sm:max-w-none">
            {slidesData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all shrink-0 ${currentSlide === idx ? 'bg-indigo-600 w-5 md:w-6' : 'bg-gray-300 hover:bg-gray-400 w-2.5'
                  }`}
                aria-label={`Ir para slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slidesData.length - 1}
            className={`flex items-center px-2.5 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${currentSlide === slidesData.length - 1
              ? 'text-gray-300 cursor-not-allowed'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md'
              }`}
          >
            <span className="hidden sm:inline">Próximo</span> <ChevronRight className="w-4 h-4 ml-1 md:ml-2" />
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