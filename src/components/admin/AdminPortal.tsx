import React, { useState } from 'react';
import { useBarber } from '../../context/BarberContext';
import { Logo } from '../Logo';
import { TabAgenda } from './TabAgenda';
import { TabHorariosVagas } from './TabHorariosVagas';
import { TabEstoque } from './TabEstoque';
import { TabServicosEquipe } from './TabServicosEquipe';
import { TabConfiguracoes } from './TabConfiguracoes';
import { TabMetricasRelatorios } from './TabMetricasRelatorios';
import {
  Calendar,
  Clock,
  Package,
  Scissors,
  Settings,
  LogOut,
  Eye,
  AlertTriangle,
  Lock,
  TrendingUp,
} from 'lucide-react';

interface AdminPortalProps {
  onBackToClientView: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ onBackToClientView }) => {
  const { logoutAdmin, lowStockItems, appointments, shopInfo } = useBarber();
  const [activeTab, setActiveTab] = useState<'agenda' | 'metricas' | 'horarios' | 'estoque' | 'servicos' | 'config'>(
    'agenda'
  );

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAptsCount = appointments.filter(
    (a) => a.date === todayStr && a.status !== 'cancelado'
  ).length;

  const handleLogout = () => {
    logoutAdmin();
    onBackToClientView();
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#090a0d] text-neutral-100 flex flex-col relative">
      {/* Background Watermark */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <div className="absolute w-[800px] h-[800px] rounded-full bg-amber-500/[0.03] blur-[160px] pointer-events-none" />
        <img
          src="/assets/aistudio/Logo_Lorran_Barros_Fundo_Transparente_368b3698.png"
          alt=""
          aria-hidden="true"
          className="w-[85vw] max-w-[750px] object-contain opacity-[0.05] select-none filter contrast-125"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#090a0d_95%)] pointer-events-none" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Admin Header */}
        <header className="sticky top-0 z-40 bg-[#0e1015]/95 backdrop-blur-md border-b border-neutral-800 pt-[env(safe-area-inset-top)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
            <Logo className="h-9 sm:h-11 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <h1 className="font-heading font-black tracking-wide sm:tracking-wider text-[13px] sm:text-lg text-white uppercase truncate">
                  {shopInfo.name}
                </h1>
                <span className="shrink-0 whitespace-nowrap px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wide">
                  <span className="sm:hidden">Gestão</span>
                  <span className="hidden sm:inline">Painel de Gestão</span>
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 font-medium truncate hidden sm:block mt-0.5">
                {shopInfo.address}, {shopInfo.neighborhood} · {shopInfo.whatsappFormatted}
              </p>
              <p className="text-[10px] text-neutral-400 font-medium truncate sm:hidden">
                App Gestor · {shopInfo.neighborhood}
              </p>
            </div>
          </div>

          {/* Quick exit & Logout */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              onClick={onBackToClientView}
              title="Ver Site do Cliente"
              aria-label="Ver Site do Cliente"
              className="inline-flex items-center justify-center gap-1.5 min-w-[40px] h-10 px-2.5 sm:px-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-200 hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Eye className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-amber-400 shrink-0" />
              <span className="hidden sm:inline">Ver Site do Cliente</span>
            </button>

            <button
              onClick={handleLogout}
              title="Encerrar Sessão de Administrador"
              aria-label="Sair do Painel"
              className="inline-flex items-center justify-center gap-1.5 min-w-[40px] h-10 px-2.5 sm:px-3.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Bar */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center gap-1.5 overflow-x-auto py-2 scrollbar-none border-t border-neutral-800/60">
          <button
            onClick={() => setActiveTab('agenda')}
            className={`px-3 sm:px-4 min-h-[40px] py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'agenda'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span>Agenda</span>
            <span className="hidden sm:inline">& Agendamentos</span>
            {todayAptsCount > 0 && (
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                  activeTab === 'agenda' ? 'bg-neutral-950 text-amber-400' : 'bg-neutral-800 text-neutral-200'
                }`}
              >
                {todayAptsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('metricas')}
            className={`px-3 sm:px-4 min-h-[40px] py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'metricas'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <TrendingUp className="w-4 h-4 shrink-0" />
            <span>Vendas & Relatórios</span>
          </button>

          <button
            onClick={() => setActiveTab('horarios')}
            className={`px-3 sm:px-4 min-h-[40px] py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'horarios'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <Clock className="w-4 h-4 shrink-0" />
            <span>Vagas & Horários</span>
          </button>

          <button
            onClick={() => setActiveTab('estoque')}
            className={`px-3 sm:px-4 min-h-[40px] py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'estoque'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <Package className="w-4 h-4 shrink-0" />
            <span>Estoque</span>
            {lowStockItems.length > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('servicos')}
            className={`px-3 sm:px-4 min-h-[40px] py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'servicos'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <Scissors className="w-4 h-4 shrink-0" />
            <span>Serviços & Equipe</span>
          </button>

          <button
            onClick={() => setActiveTab('config')}
            className={`px-3 sm:px-4 min-h-[40px] py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'config'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <Settings className="w-4 h-4 shrink-0" />
            <span>Configurações</span>
          </button>
        </div>
      </header>

      {/* Main Tab Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
        {activeTab === 'agenda' && <TabAgenda />}
        {activeTab === 'metricas' && <TabMetricasRelatorios />}
        {activeTab === 'horarios' && <TabHorariosVagas />}
        {activeTab === 'estoque' && <TabEstoque />}
        {activeTab === 'servicos' && <TabServicosEquipe />}
        {activeTab === 'config' && <TabConfiguracoes />}
      </main>
      </div>
    </div>
  );
};
