/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Coins, 
  Cpu, 
  Compass, 
  Users, 
  ChevronDown,
  Sparkles,
  ShieldAlert,
  Sliders
} from 'lucide-react';
import { ViewType } from '../types';
import { USER_ROLES, AI_PRODUCT_NAMES } from '../mockData';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  selectedBrandIdx: number;
  setSelectedBrandIdx: (idx: number) => void;
  selectedRoleIdx: number;
  setSelectedRoleIdx: (idx: number) => void;
  activeAlertsCount: number;
}

export default function Sidebar({
  currentView,
  setView,
  selectedBrandIdx,
  setSelectedBrandIdx,
  selectedRoleIdx,
  setSelectedRoleIdx,
  activeAlertsCount
}: SidebarProps) {
  const [showBrandDropdown, setShowBrandDropdown] = React.useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = React.useState(false);

  const selectedBrand = AI_PRODUCT_NAMES[selectedBrandIdx];
  const selectedRole = USER_ROLES[selectedRoleIdx];

  const menuItems = [
    { id: 'dashboard' as ViewType, name: 'AI预测看板', icon: LayoutDashboard, badge: 0 },
    { id: 'procurement' as ViewType, name: 'AI采购决策', icon: ShoppingCart, badge: activeAlertsCount },
    { id: 'cost' as ViewType, name: '设备成本联动', icon: Coins, badge: 0 },
    { id: 'simulator' as ViewType, name: '双生环境模拟', icon: Sliders, badge: 0 },
    { id: 'consulting' as ViewType, name: '数字化咨询案', icon: Compass, badge: 0 },
  ];

  return (
    <aside id="sidebar-container" className="w-80 bg-slate-900 border-r border-slate-800 text-slate-100 flex flex-col h-screen overflow-hidden">
      {/* Deloitte Consulting Logo header */}
      <div id="deloitte-brand-header" className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-bold text-slate-900">
            D
          </div>
          <div>
            <span className="text-xs tracking-wider text-emerald-400 font-bold block uppercase font-display">
              Deloitte. Digital
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Manufacturing AI Suite
            </span>
          </div>
        </div>
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="System Online"></div>
      </div>

      {/* AI Product Brand Selector */}
      <div id="brand-selector-section" className="p-4 border-b border-slate-800 bg-slate-950/40 relative">
        <label className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block mb-1">
          当前部署AI产品系统 (5个企业命名可选)
        </label>
        <button
          onClick={() => setShowBrandDropdown(!showBrandDropdown)}
          className="w-full flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all text-left"
        >
          <div className="truncate pr-2">
            <span className="text-sm font-semibold text-slate-100 block truncate">
              {selectedBrand.name}
            </span>
            <span className="text-xs text-slate-400 block truncate font-sans">
              {selectedBrand.tagline}
            </span>
          </div>
          <ChevronDown className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform ${showBrandDropdown ? 'rotate-180' : ''}`} />
        </button>

        {showBrandDropdown && (
          <div className="absolute top-full left-4 right-4 mt-1 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl z-50 max-h-60 overflow-y-auto custom-scrollbar">
            {AI_PRODUCT_NAMES.map((brand, idx) => (
              <button
                key={brand.name}
                onClick={() => {
                  setSelectedBrandIdx(idx);
                  setShowBrandDropdown(false);
                }}
                className={`w-full text-left p-3 hover:bg-slate-800 transition-colors border-b border-slate-800/60 last:border-0 ${idx === selectedBrandIdx ? 'bg-slate-800/80 border-l-2 border-emerald-500' : ''}`}
              >
                <span className="text-xs font-mono text-emerald-400 font-bold block">0{idx + 1} // Brand</span>
                <span className="text-sm font-semibold text-slate-100 block">{brand.name}</span>
                <span className="text-xs text-slate-400 block mb-1">{brand.tagline}</span>
                <span className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{brand.desc}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Menu */}
      <nav id="sidebar-navigation" className="flex-1 p-4 space-y-1.5 overflow-y-auto custom-scrollbar">
        <label className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block px-2 mb-2">
          决策控制台
        </label>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center justify-between p-3 rounded-lg text-sm transition-all group ${
                isActive 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)] font-medium' 
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 transition-transform ${isActive ? 'text-emerald-400 scale-110' : 'text-slate-400 group-hover:text-slate-100'}`} />
                <span>{item.name}</span>
              </div>
              {item.badge > 0 && (
                <span className="bg-red-500 text-white font-mono font-bold text-[10px] px-1.5 py-0.5 rounded-full animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Persona Selector (User Roles Analysis) */}
      <div id="persona-selector-section" className="p-4 border-t border-slate-800 bg-slate-950/20 relative">
        <div className="flex items-center space-x-2 mb-2 px-1">
          <Users className="w-3.5 h-3.5 text-slate-500" />
          <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500">
            协同决策角色体验
          </span>
        </div>
        <button
          onClick={() => setShowRoleDropdown(!showRoleDropdown)}
          className="w-full flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors text-left"
        >
          <div className="truncate">
            <span className="text-xs font-semibold text-slate-200 block truncate">
              {selectedRole.name}
            </span>
            <span className="text-[10px] text-slate-400 block truncate font-sans">
              {selectedRole.title}
            </span>
          </div>
          <ChevronDown className="w-3 h-3 text-slate-400 flex-shrink-0 ml-1" />
        </button>

        {showRoleDropdown && (
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl z-50">
            <div className="p-2 border-b border-slate-800 bg-slate-950/50">
              <span className="text-[10px] font-mono text-slate-400 block">请选择角色体验系统交互：</span>
            </div>
            {USER_ROLES.map((role, idx) => (
              <button
                key={role.id}
                onClick={() => {
                  setSelectedRoleIdx(idx);
                  setShowRoleDropdown(false);
                }}
                className={`w-full text-left p-2.5 hover:bg-slate-800 transition-colors border-b border-slate-800 last:border-0 ${idx === selectedRoleIdx ? 'bg-slate-800/80' : ''}`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-200">{role.name}</span>
                  <span className="text-[9px] font-mono bg-slate-950 text-slate-400 px-1 py-0.2 rounded border border-slate-800">
                    Role 0{idx + 1}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 block">{role.title}</span>
              </button>
            ))}
          </div>
        )}

        {/* Current Role Briefing */}
        <div className="mt-2.5 p-2 bg-slate-950 rounded border border-slate-800/50">
          <span className="text-[9px] font-mono text-emerald-400 font-bold block mb-1">
            🎯 关注的核心指标
          </span>
          <ul className="space-y-1">
            {selectedRole.responsibilities.slice(0, 2).map((resp, idx) => (
              <li key={idx} className="text-[10px] text-slate-400 leading-tight flex items-start">
                <span className="text-emerald-500 mr-1">•</span>
                <span className="line-clamp-2">{resp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
