/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  Users, 
  GraduationCap, 
  Info, 
  TrendingDown, 
  Award, 
  BookOpen,
  Anchor,
  Menu,
  X,
  ChevronRight,
  Filter,
  Calendar,
  UserPlus,
  UserCheck,
  UserMinus,
  School,
  LayoutDashboard,
  Briefcase,
  UserCog,
  Clock
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area,
  ComposedChart,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { 
  generalData, 
  studentStatsByPeriod, 
  studentStatsByProgram, 
  historicalAverages, 
  teacherStats,
  teacherEvolution,
  historicalKPIs
} from './data';

const COLORS = ['#002147', '#FFD700', '#00E5FF', '#FF4B2B', '#7C4DFF', '#00C853'];

export default function App() {
  const [activeTab, setActiveTab] = useState('general');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [theme, setTheme] = useState('velvet');

  const themes = [
    { id: 'vibrant', label: 'Vibrant Glass', color: 'bg-naval-blue' },
    { id: 'mission', label: 'Mission Control', color: 'bg-slate-900' },
    { id: 'editorial', label: 'Editorial', color: 'bg-stone-100' },
    { id: 'minimal', label: 'Minimalist', color: 'bg-slate-200' },
    { id: 'brutalist', label: 'Brutalist', color: 'bg-yellow-400' },
    { id: 'oceanic', label: 'Oceanic Mist', color: 'bg-teal-500' },
    { id: 'velvet', label: 'Royal Velvet', color: 'bg-purple-600' },
    { id: 'desert', label: 'Desert Sand', color: 'bg-orange-400' },
    { id: 'forest', label: 'Forest Zen', color: 'bg-emerald-600' },
    { id: 'champagne', label: 'Champagne Noir', color: 'bg-neutral-800' },
  ];

  const isMinimalist = ['oceanic', 'velvet', 'desert', 'forest', 'champagne', 'minimal'].includes(theme);

  const tabs = [
    { id: 'general', label: 'Generalidades', icon: Info },
    { id: 'estudiantes', label: 'Estudiantes', icon: GraduationCap },
    { id: 'docentes', label: 'Docentes', icon: Users },
  ];

  return (
    <div 
      className={`flex h-screen overflow-hidden relative theme-${theme} ${theme === 'mission' ? 'grid-bg' : ''}`}
      style={{
        backgroundImage: theme === 'vibrant' ? `linear-gradient(rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.92)), url('https://raw.githubusercontent.com/BEYTYC/images/refs/heads/main/public/images/fondo.png')` : 'none',
        backgroundColor: 'var(--bg-main)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className={`
          flex flex-col transition-all duration-500 ease-in-out z-20 shadow-2xl relative overflow-hidden
          ${sidebarVariant === 'naval' ? 'bg-[#002147] text-white border-r border-white/10' : ''}
          ${sidebarVariant === 'classic' ? 'bg-slate-100 text-slate-600 border-r border-slate-200' : ''}
          ${sidebarVariant === 'minimal' ? 'bg-white text-slate-900 border-r border-slate-100' : ''}
          ${sidebarVariant === 'tactical' ? 'bg-black text-white border-r border-blue-900/30' : ''}
          ${sidebarVariant === 'bento' ? 'bg-slate-50 text-slate-600 p-2' : ''}
        `}
      >
        {/* Sidebar Background Effects */}
        {sidebarVariant === 'naval' && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-400 rounded-full blur-[100px] opacity-20 animate-pulse" />
          </div>
        )}
        {sidebarVariant === 'tactical' && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
          </div>
        )}

        {/* Logo Section */}
        <div className={`
          p-8 flex flex-col items-center gap-6 relative z-10
          ${sidebarVariant === 'bento' ? 'bg-white rounded-3xl shadow-sm mb-2' : 'border-b'}
          ${sidebarVariant === 'naval' ? 'border-white/10' : 'border-slate-200'}
        `}>
          <div className="relative group cursor-pointer" onClick={() => {
            const variants = ['naval', 'classic', 'minimal', 'tactical', 'bento'];
            const nextIndex = (variants.indexOf(sidebarVariant) + 1) % variants.length;
            setSidebarVariant(variants[nextIndex]);
          }}>
            <div className={`absolute inset-0 blur-2xl rounded-full scale-150 transition-all duration-500 ${sidebarVariant === 'tactical' ? 'bg-blue-600/40' : 'bg-blue-400/20'}`} />
            <img 
              src="https://raw.githubusercontent.com/BEYTYC/images/refs/heads/main/public/images/logo.png" 
              alt="ENAP Logo" 
              className={`${isSidebarOpen ? 'w-20' : 'w-9'} transition-all duration-500 relative z-10 ${sidebarVariant === 'tactical' ? 'brightness-125' : ''}`}
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full z-20" />
          </div>
          {isSidebarOpen && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center px-4">
              <h2 className={`font-black tracking-[0.1em] uppercase leading-tight ${sidebarVariant === 'naval' || sidebarVariant === 'tactical' ? 'text-white' : 'text-slate-800'} text-xs`}>
                Escuela Naval de Cadetes
              </h2>
              <p className={`uppercase font-black tracking-widest mt-2 ${sidebarVariant === 'naval' ? 'text-blue-300' : sidebarVariant === 'tactical' ? 'text-blue-400' : 'text-blue-600'} text-[9px]`}>
                "Almirante Padilla"
              </p>
            </motion.div>
          )}
        </div>

        {/* User Profile Section */}
        {isSidebarOpen && (
          <div className={`px-6 py-6 relative z-10 ${sidebarVariant === 'bento' ? 'bg-white rounded-3xl shadow-sm mb-2' : ''}`}>
            <div className={`flex items-center gap-4 p-3 rounded-2xl ${sidebarVariant === 'naval' ? 'bg-white/5 border border-white/10' : sidebarVariant === 'tactical' ? 'bg-blue-900/20 border border-blue-500/20' : 'bg-slate-50 border border-slate-200'}`}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-black shadow-lg">
                AP
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-[10px] font-black uppercase tracking-tighter truncate ${sidebarVariant === 'naval' || sidebarVariant === 'tactical' ? 'text-white' : 'text-slate-800'}`}>Alm. Padilla</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Comandante</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className={`flex-1 py-4 px-4 space-y-2 relative z-10 ${sidebarVariant === 'bento' ? 'bg-white rounded-3xl shadow-sm mb-2 overflow-y-auto' : ''}`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group relative ${
                activeTab === tab.id 
                  ? sidebarVariant === 'naval' ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/50' :
                    sidebarVariant === 'tactical' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]' :
                    sidebarVariant === 'minimal' ? 'bg-slate-900 text-white' :
                    'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                  : sidebarVariant === 'naval' ? 'hover:bg-white/5 text-white/60 hover:text-white' :
                    sidebarVariant === 'tactical' ? 'hover:bg-white/5 text-white/40 hover:text-blue-400' :
                    'hover:bg-blue-50 text-slate-500 hover:text-blue-600'
              }`}
            >
              <tab.icon className={`w-5 h-5 shrink-0 transition-transform duration-300 group-hover:scale-110 ${activeTab === tab.id ? 'text-white' : ''}`} />
              {isSidebarOpen && (
                <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="font-black text-[10px] uppercase tracking-[0.15em]">
                  {tab.label}
                </motion.span>
              )}
              {activeTab === tab.id && sidebarVariant === 'minimal' && (
                <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-white" />
              )}
            </button>
          ))}

          {/* Quick Actions Section */}
          {isSidebarOpen && (
            <div className="pt-8 pb-4">
              <p className={`px-4 text-[8px] font-black uppercase tracking-[0.3em] mb-4 ${sidebarVariant === 'naval' || sidebarVariant === 'tactical' ? 'text-white/30' : 'text-slate-400'}`}>Accesos Rápidos</p>
              <div className="space-y-1">
                {[
                  { icon: FileText, label: 'Reportes' },
                  { icon: Bell, label: 'Alertas', badge: '2' },
                  { icon: Settings, label: 'Ajustes' }
                ].map((item, idx) => (
                  <button key={idx} className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all text-[9px] font-bold uppercase tracking-widest ${sidebarVariant === 'naval' || sidebarVariant === 'tactical' ? 'text-white/40 hover:text-white hover:bg-white/5' : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50'}`}>
                    <item.icon className="w-4 h-4" />
                    {item.label}
                    {item.badge && <span className="ml-auto bg-blue-500 text-white text-[8px] px-1.5 py-0.5 rounded-full">{item.badge}</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Footer Info */}
        <div className={`p-6 relative z-10 ${sidebarVariant === 'bento' ? 'bg-white rounded-3xl shadow-sm' : 'border-t'} ${sidebarVariant === 'naval' ? 'border-white/10' : 'border-slate-200'}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              <p className={`text-[8px] font-black uppercase tracking-widest ${sidebarVariant === 'naval' || sidebarVariant === 'tactical' ? 'text-white/40' : 'text-slate-400'}`}>Versión</p>
              <p className={`text-[9px] font-black ${sidebarVariant === 'naval' || sidebarVariant === 'tactical' ? 'text-white' : 'text-slate-800'}`}>v4.2.0-Tactical</p>
            </div>
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className={`p-2 rounded-xl transition-all ${sidebarVariant === 'naval' || sidebarVariant === 'tactical' ? 'bg-white/5 text-white/40 hover:text-white' : 'bg-slate-50 text-slate-400 hover:text-blue-600 border border-slate-200'}`}>
              {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
          {isSidebarOpen && (
            <div className={`p-3 rounded-xl text-center ${sidebarVariant === 'naval' ? 'bg-blue-900/40' : sidebarVariant === 'tactical' ? 'bg-blue-500/10 border border-blue-500/20' : 'bg-slate-100'}`}>
              <p className={`text-[8px] font-black uppercase tracking-widest ${sidebarVariant === 'naval' || sidebarVariant === 'tactical' ? 'text-blue-400' : 'text-slate-500'}`}>Estado del Sistema</p>
              <p className={`text-[9px] font-black mt-1 ${sidebarVariant === 'naval' || sidebarVariant === 'tactical' ? 'text-white' : 'text-slate-800'}`}>Operativo 100%</p>
            </div>
          )}
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.03] grayscale">
          <img 
            src="https://raw.githubusercontent.com/BEYTYC/images/refs/heads/main/public/images/logo.png" 
            alt="Watermark" 
            className="w-[70%] max-w-none"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Header */}
        <header className={`${isMinimalist ? 'p-4' : 'p-8'} bg-white/40 backdrop-blur-xl border-b border-slate-200/50 flex justify-between items-center shrink-0 z-10 transition-all duration-500`}>
          <div className="flex items-center gap-8">
            <div>
              <h1 className={`${isMinimalist ? 'text-2xl' : 'text-4xl'} font-black italic tracking-tight ${theme === 'brutalist' ? 'font-black uppercase' : ''} text-naval-blue transition-all duration-500`}>
                {tabs.find(t => t.id === activeTab)?.label}
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <span className={`w-6 h-[1.5px] bg-naval-gold rounded-full`} />
                <p className="text-slate-500 text-[7px] font-black uppercase tracking-[0.3em]">Inteligencia Institucional</p>
              </div>
            </div>

            {/* Theme Selector Removed */}
          </div>
          <div className="flex items-center gap-8">
            <div className="text-right hidden lg:block">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Boletín Estadístico 2023-2</p>
              <p className={`text-xs font-black text-naval-blue uppercase tracking-tight`}>Cartagena de Indias, Colombia</p>
            </div>
            <div className={`${isMinimalist ? 'w-12 h-12 rounded-2xl' : 'w-16 h-16 rounded-3xl'} vibrant-gradient flex items-center justify-center shadow-2xl shadow-naval-blue/30 border border-white/20 glow-cyan transition-all duration-500`}>
              <Anchor className={`${isMinimalist ? 'w-6 h-6' : 'w-8 h-8'} text-white`} />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === 'general' && <GeneralTab key="general" theme={theme} />}
            {activeTab === 'estudiantes' && <EstudiantesTab key="estudiantes" theme={theme} />}
            {activeTab === 'docentes' && <DocentesTab key="docentes" theme={theme} />}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function GeneralTab({ theme }: { theme: string, key?: string }) {
  const [periodFilter, setPeriodFilter] = useState('2023-2');
  
  const currentKPI = useMemo(() => {
    return historicalKPIs.find(k => k.period === periodFilter) || historicalKPIs[0];
  }, [periodFilter]);

  const chartColors = useMemo(() => {
    switch(theme) {
      case 'mission': return { text: '#f8fafc', grid: 'rgba(255,255,255,0.05)' };
      case 'brutalist': return { text: '#000000', grid: '#000000' };
      default: return { text: '#94a3b8', grid: '#f1f5f9' };
    }
  }, [theme]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-10"
    >
      {/* Filter & KPIs */}
      <div className="space-y-6">
        <div className="flex items-center justify-between glass-card p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-naval-blue rounded-lg">
              <Calendar className="w-4 h-4 text-white" />
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${theme === 'mission' ? 'text-white' : 'text-naval-blue'}`}>Periodo de Análisis</span>
          </div>
          <select 
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value)}
            className={`bg-transparent border-none text-sm font-black outline-none cursor-pointer uppercase tracking-widest ${theme === 'mission' ? 'text-white' : 'text-naval-blue'}`}
          >
            {historicalKPIs.map(k => <option key={k.period} value={k.period} className="text-black">{k.period}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard title="Total Ingresados" value={currentKPI.ingresados.toLocaleString()} icon={UserPlus} trend="Nuevos Aspirantes" theme={theme} />
          <KPICard title="Total Escalafondados" value={currentKPI.escalafondados.toLocaleString()} icon={Award} trend="Proceso de Grado" theme={theme} />
          <KPICard title="Total Titulados" value={currentKPI.titulados.toLocaleString()} icon={GraduationCap} trend="Éxito Institucional" theme={theme} />
          <KPICard title="Total Retirados" value={currentKPI.retirados.toLocaleString()} icon={UserMinus} trend="Bajas del Periodo" theme={theme} />
        </div>
      </div>

      {/* Program Analysis Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-4 rounded-[1.5rem]">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className={`text-xl font-bold italic ${theme === 'brutalist' ? 'font-black uppercase' : ''} ${theme === 'mission' ? 'text-white' : 'text-naval-blue'}`}>Graduados por Programa</h3>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Distribución Histórica</p>
            </div>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={generalData.programasDetallados} layout="vertical" margin={{ left: 10, right: 20 }}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#002147" />
                    <stop offset="100%" stopColor="#00E5FF" />
                  </linearGradient>
                </defs>
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="nombre" 
                  type="category" 
                  width={140} 
                  tick={{fontSize: 9, fontWeight: 'bold', fill: chartColors.text}}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  cursor={{fill: theme === 'mission' ? 'rgba(255,255,255,0.05)' : '#f8fafc'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', backgroundColor: theme === 'mission' ? '#0f172a' : '#fff', color: theme === 'mission' ? '#fff' : '#000', fontSize: '9px' }}
                />
                <Bar dataKey="graduados" fill={theme === 'brutalist' ? '#FFD700' : "url(#barGradient)"} radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-4 rounded-[1.5rem]">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className={`text-xl font-bold italic ${theme === 'brutalist' ? 'font-black uppercase' : ''} ${theme === 'mission' ? 'text-white' : 'text-naval-blue'}`}>Escalafonados Vs Graduados</h3>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Eficiencia por Programa</p>
            </div>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                <XAxis type="number" dataKey="promociones" name="Escalafonados" unit=" e" axisLine={false} tickLine={false} tick={{fontSize: 7, fontWeight: 'medium', fill: chartColors.text}} />
                <YAxis type="number" dataKey="graduados" name="Graduados" unit=" g" axisLine={false} tickLine={false} tick={{fontSize: 7, fontWeight: 'medium', fill: chartColors.text}} />
                <ZAxis type="number" range={[30, 200]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: theme === 'mission' ? '#0f172a' : '#fff', borderRadius: '8px', border: 'none', fontSize: '9px' }} />
                <Scatter name="Programas" data={generalData.programasDetallados}>
                  {generalData.programasDetallados.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-white/90 backdrop-blur rounded-[2.5rem] border border-slate-200/50 shadow-2xl overflow-hidden relative z-10">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
          <div>
            <h3 className="text-xl font-black text-[#002147] uppercase tracking-tighter">Registro Nacional (SNIES)</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Programas Académicos Activos</p>
          </div>
          <div className="bg-[#002147] text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] shadow-lg">
            Ministerio de Educación
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[9px] uppercase font-black tracking-[0.2em]">
                <th className="px-10 py-3">Programa Académico</th>
                <th className="px-10 py-3">Código SNIES</th>
                <th className="px-10 py-3">Reconocimiento</th>
                <th className="px-10 py-3 text-right">Escalafonados</th>
                <th className="px-10 py-3 text-right">Total Graduados</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {generalData.programasDetallados.map((p, i) => (
                <tr key={i} className="hover:bg-[#002147]/5 transition-all duration-300 group">
                  <td className="px-10 py-2">
                    <div className="flex flex-col leading-tight">
                      <span className="text-xs font-black text-slate-700 uppercase tracking-tight">{p.nombre}</span>
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{p.nivel}</span>
                    </div>
                  </td>
                  <td className="px-10 py-2 text-[10px] font-black text-slate-500 font-mono">{p.snies}</td>
                  <td className="px-10 py-2">
                    <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                      p.reconocimiento === 'Alta Calidad' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {p.reconocimiento}
                    </span>
                  </td>
                  <td className="px-10 py-2 text-xs text-right font-black text-slate-400 group-hover:text-[#002147]">{p.promociones}</td>
                  <td className="px-10 py-2 text-xs text-right font-black text-[#002147]">{p.graduados.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function EstudiantesTab({ theme }: { theme: string, key?: string }) {
  const [yearFilter, setYearFilter] = useState('All');
  const [programFilter, setProgramFilter] = useState('All');

  const filteredStats = useMemo(() => {
    let stats = studentStatsByPeriod;
    if (yearFilter !== 'All') {
      stats = stats.filter(s => s.year === yearFilter);
    }
    return stats;
  }, [yearFilter]);

  const totals = useMemo(() => {
    return filteredStats.reduce((acc, curr) => ({
      inscritos: acc.inscritos + curr.inscritos,
      admitidos: acc.admitidos + curr.admitidos,
      matriculados: acc.matriculados + curr.matriculados,
      graduados: acc.graduados + curr.graduados,
      retirados: acc.retirados + curr.retirados,
      count: acc.count + 1
    }), { inscritos: 0, admitidos: 0, matriculados: 0, graduados: 0, retirados: 0, count: 0 });
  }, [filteredStats]);

  const avgDesertion = useMemo(() => {
    if (filteredStats.length === 0) return 0;
    return (filteredStats.reduce((acc, curr) => acc + curr.deserción, 0) / filteredStats.length).toFixed(1);
  }, [filteredStats]);

  const years = Array.from(new Set(studentStatsByPeriod.map(s => s.year))).sort();
  const programs = Array.from(new Set(studentStatsByProgram.map(s => s.program))).sort();

  const chartColors = useMemo(() => {
    switch(theme) {
      case 'mission': return { text: '#f8fafc', grid: 'rgba(255,255,255,0.05)' };
      case 'brutalist': return { text: '#000000', grid: '#000000' };
      default: return { text: '#94a3b8', grid: '#f1f5f9' };
    }
  }, [theme]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-10"
    >
      {/* Filters */}
      <div className="glass-card p-5 rounded-[2rem] flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-naval-blue rounded-xl shadow-lg shadow-naval-blue/20">
            <Filter className="w-4 h-4 text-white" />
          </div>
          <span className={`text-xs font-black uppercase tracking-[0.2em] ${theme === 'mission' ? 'text-white' : 'text-naval-blue'}`}>Filtros</span>
        </div>
        
        <div className="flex items-center gap-4 flex-1 min-w-[250px]">
          <div className="relative flex-1">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-naval-blue/40" />
            <select 
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest outline-none transition-all appearance-none cursor-pointer ${theme === 'mission' ? 'text-slate-900' : 'text-slate-700'}`}
            >
              <option value="All">Todos los Años</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          <div className="relative flex-1">
            <School className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-naval-blue/40" />
            <select 
              value={programFilter}
              onChange={(e) => setProgramFilter(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest outline-none transition-all appearance-none cursor-pointer ${theme === 'mission' ? 'text-slate-900' : 'text-slate-700'}`}
            >
              <option value="All">Todos los Programas</option>
              {programs.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <KPICard title="Inscritos" value={totals.inscritos.toLocaleString()} icon={UserPlus} trend="Total Periodo" theme={theme} />
        <KPICard title="Admitidos" value={totals.admitidos.toLocaleString()} icon={UserCheck} trend={`${((totals.admitidos/totals.inscritos)*100 || 0).toFixed(1)}% Selectividad`} theme={theme} />
        <KPICard title="Matriculados" value={totals.matriculados.toLocaleString()} icon={Users} trend="Población Total" theme={theme} />
        <KPICard title="Graduados" value={totals.graduados.toLocaleString()} icon={Award} trend="Éxito Académico" theme={theme} />
        <KPICard title="Retirados" value={totals.retirados.toLocaleString()} icon={UserMinus} trend="Bajas del Periodo" theme={theme} />
        <KPICard title="Deserción" value={`${avgDesertion}%`} icon={TrendingDown} trend="Tasa Promedio" theme={theme} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-4 rounded-[1.5rem]">
          <div className="flex justify-between items-center mb-4">
            <h3 className={`text-xl font-bold italic ${theme === 'brutalist' ? 'font-black uppercase' : ''} ${theme === 'mission' ? 'text-white' : 'text-naval-blue'}`}>Evolución Matrícula vs Deserción</h3>
            <div className="flex gap-3">
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-naval-blue shadow-sm" />
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Matrícula</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-naval-coral shadow-sm" />
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Deserción</span>
              </div>
            </div>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={filteredStats}>
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#002147" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#002147" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{fontSize: 7, fill: chartColors.text, fontWeight: 'medium'}} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fontSize: 7, fill: chartColors.text, fontWeight: 'medium'}} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fontSize: 7, fill: '#FF4B2B', fontWeight: 'medium'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', backgroundColor: theme === 'mission' ? '#0f172a' : '#fff', color: theme === 'mission' ? '#fff' : '#000', fontSize: '9px' }}
                />
                <Area yAxisId="left" type="monotone" dataKey="matriculados" fill="url(#areaGradient)" stroke="#002147" strokeWidth={1.5} />
                <Line yAxisId="right" type="monotone" dataKey="deserción" stroke="#FF4B2B" strokeWidth={1.5} dot={{ r: 2, fill: '#FF4B2B', strokeWidth: 1, stroke: '#fff' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-4 rounded-[1.5rem]">
          <h3 className={`text-xl font-bold italic ${theme === 'brutalist' ? 'font-black uppercase' : ''} ${theme === 'mission' ? 'text-white' : 'text-naval-blue'} mb-4`}>Promedios Históricos por Especialidad</h3>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalAverages.filter(h => yearFilter === 'All' || h.year === yearFilter)}>
                <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{fontSize: 7, fill: chartColors.text, fontWeight: 'medium'}} />
                <YAxis domain={[7.5, 8.2]} axisLine={false} tickLine={false} tick={{fontSize: 7, fill: chartColors.text, fontWeight: 'medium'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', backgroundColor: theme === 'mission' ? '#0f172a' : '#fff', color: theme === 'mission' ? '#fff' : '#000', fontSize: '9px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '10px', fontSize: '7px', fontWeight: 'medium', textTransform: 'uppercase', letterSpacing: '0.05em', color: chartColors.text }} />
                <Line type="monotone" dataKey="SPO" stroke="#002147" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="SPE" stroke="#FFD700" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="SPA" stroke="#00E5FF" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="LA" stroke="#FF4B2B" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="ING" stroke="#7C4DFF" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function DocentesTab({ theme }: { theme: string, key?: string }) {
  const chartColors = useMemo(() => {
    switch(theme) {
      case 'mission': return { text: '#f8fafc', grid: 'rgba(255,255,255,0.05)' };
      case 'brutalist': return { text: '#000000', grid: '#000000' };
      default: return { text: '#94a3b8', grid: '#f1f5f9' };
    }
  }, [theme]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <KPICard title="Total Docentes" value="130" icon={Users} trend="Censo 2023-2" theme={theme} />
        <KPICard title="Con Maestría" value="45%" icon={GraduationCap} trend="Mayoría Calificada" theme={theme} />
        <KPICard title="Dedicación Planta" value="21%" icon={Briefcase} trend="Término Indefinido" theme={theme} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-card p-4 rounded-[1.5rem]">
          <div className="text-center mb-4">
            <h3 className={`text-xl font-bold italic ${theme === 'brutalist' ? 'font-black uppercase' : ''} ${theme === 'mission' ? 'text-white' : 'text-naval-blue'}`}>Tipo de Contrato</h3>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Dedicación Laboral</p>
          </div>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={teacherStats.contrato}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={6}
                  dataKey="value"
                >
                  {teacherStats.contrato.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: theme === 'mission' ? '#0f172a' : '#fff', borderRadius: '8px', border: 'none', fontSize: '9px' }} />
                <Legend verticalAlign="bottom" height={30} iconType="circle" wrapperStyle={{ fontSize: '7px', fontWeight: 'medium', textTransform: 'uppercase', color: chartColors.text }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-4 rounded-[1.5rem]">
          <div className="text-center mb-4">
            <h3 className={`text-xl font-bold italic ${theme === 'brutalist' ? 'font-black uppercase' : ''} ${theme === 'mission' ? 'text-white' : 'text-naval-blue'}`}>Nivel de Estudios</h3>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Formación Académica</p>
          </div>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={teacherStats.nivel}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={6}
                  dataKey="value"
                >
                  {teacherStats.nivel.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: theme === 'mission' ? '#0f172a' : '#fff', borderRadius: '8px', border: 'none', fontSize: '9px' }} />
                <Legend verticalAlign="bottom" height={30} iconType="circle" wrapperStyle={{ fontSize: '7px', fontWeight: 'medium', textTransform: 'uppercase', color: chartColors.text }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-4 rounded-[1.5rem]">
          <div className="text-center mb-4">
            <h3 className={`text-xl font-bold italic ${theme === 'brutalist' ? 'font-black uppercase' : ''} ${theme === 'mission' ? 'text-white' : 'text-naval-blue'}`}>Distribución por Edad</h3>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Rango Etario</p>
          </div>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teacherStats.edad}>
                <defs>
                  <linearGradient id="ageGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFD700" />
                    <stop offset="100%" stopColor="#FF4B2B" />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 7, fontWeight: 'medium', fill: chartColors.text}} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: theme === 'mission' ? 'rgba(255,255,255,0.05)' : '#f8fafc'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', backgroundColor: theme === 'mission' ? '#0f172a' : '#fff', color: theme === 'mission' ? '#fff' : '#000', fontSize: '9px' }}
                />
                <Bar dataKey="value" fill="url(#ageGradient)" radius={[3, 3, 0, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-card p-4 rounded-[1.5rem]">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className={`text-xl font-bold italic ${theme === 'brutalist' ? 'font-black uppercase' : ''} ${theme === 'mission' ? 'text-white' : 'text-naval-blue'}`}>Evolución Población Docente</h3>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Tendencia de Contratación</p>
          </div>
        </div>
        <div className="h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={teacherEvolution}>
              <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{fontSize: 7, fill: chartColors.text, fontWeight: 'medium'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 7, fill: chartColors.text, fontWeight: 'medium'}} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', backgroundColor: theme === 'mission' ? '#0f172a' : '#fff', color: theme === 'mission' ? '#fff' : '#000', fontSize: '9px' }}
              />
              <Line type="step" dataKey="total" stroke="#00E5FF" strokeWidth={2} dot={{ r: 3, fill: '#00E5FF', strokeWidth: 1, stroke: '#fff' }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}

function KPICard({ title, value, icon: Icon, trend, theme }: { title: string, value: string, icon: any, trend: string, theme: string }) {
  const isMinimalist = ['oceanic', 'velvet', 'desert', 'forest', 'champagne', 'minimal'].includes(theme);

  return (
    <div className={`glass-card ${isMinimalist ? 'p-3 rounded-[1.5rem] gap-2' : 'p-10 rounded-[3rem] gap-6'} flex flex-col items-center text-center group hover:scale-[1.05] transition-all duration-500 relative overflow-hidden`}>
      {/* Decorative Background Glow */}
      {!isMinimalist && <div className="absolute -top-10 -right-10 w-32 h-32 bg-naval-cyan/5 rounded-full blur-3xl group-hover:bg-naval-gold/10 transition-all duration-500" />}
      
      <div className={`${isMinimalist ? 'p-2 rounded-xl' : 'p-5 rounded-3xl'} bg-white shadow-xl group-hover:bg-naval-blue group-hover:text-white transition-all duration-700 text-naval-blue glow-cyan group-hover:glow-gold z-10 border border-slate-100`}>
        <Icon className={`${isMinimalist ? 'w-4 h-4' : 'w-8 h-8'}`} />
      </div>
      
      <div className="space-y-0.5 z-10">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{title}</p>
        <h4 className={`${isMinimalist ? 'text-3xl' : 'text-4xl'} font-black text-naval-blue tracking-tighter drop-shadow-sm transition-all duration-500`}>{value}</h4>
      </div>
      
      <div className="w-8 h-[1px] bg-slate-100 group-hover:bg-naval-gold/30 transition-all duration-500" />
      
      <div className="z-10">
        <p className="text-[9px] font-black text-slate-500 flex items-center justify-center gap-1.5 uppercase tracking-widest">
          <span className="w-1 h-1 rounded-full bg-naval-gold glow-gold animate-pulse" />
          {trend}
        </p>
      </div>
    </div>
  );
}
