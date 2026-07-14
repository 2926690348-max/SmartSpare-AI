/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  Activity, 
  DollarSign, 
  ShieldAlert, 
  CheckCircle,
  Clock,
  ArrowRight,
  Filter,
  Layers,
  ThermometerSnowflake,
  Wrench,
  Gauge,
  Sparkles
} from 'lucide-react';
import { SparePart, Equipment, ActiveAlert, ViewType } from '../types';

interface DashboardViewProps {
  parts: SparePart[];
  equipments: Equipment[];
  alerts: ActiveAlert[];
  forecastData: any[];
  setView: (view: ViewType) => void;
  resolveAlert: (alertId: string) => void;
  selectedRoleTitle: string;
}

export default function DashboardView({
  parts,
  equipments,
  alerts,
  forecastData,
  setView,
  resolveAlert,
  selectedRoleTitle
}: DashboardViewProps) {
  const [selectedPartId, setSelectedPartId] = React.useState<string>(parts[0]?.id || '');
  
  // Calculate general stats
  const totalStockValue = parts.reduce((acc, part) => acc + (part.currentStock * part.basePrice), 0);
  const totalInTransitValue = parts.reduce((acc, part) => acc + (part.inTransitQty * part.basePrice), 0);
  const criticalEquipmentCount = equipments.filter(eq => eq.status === 'critical').length;
  const pendingAlerts = alerts.filter(al => !al.solved);

  // Find currently selected part forecast
  const currentPart = parts.find(p => p.id === selectedPartId) || parts[0];
  const currentPartForecast = forecastData.find(f => f.partId === selectedPartId);

  // Generate mock historical consumption for selected part (Feb - July)
  // We can base the history on standard parameters
  const getHistoricalData = (partId: string) => {
    switch (partId) {
      case 'part-01': // Heating Elements
        return [18, 14, 6, 2, 3, 5]; // Feb to July (Higher in winter)
      case 'part-02': // Bearing
        return [2, 1, 3, 2, 4, 3];
      case 'part-03': // Servo Valve
        return [0, 1, 0, 1, 1, 1];
      case 'part-04': // O-Ring
        return [22, 28, 32, 18, 25, 20];
      case 'part-05': // Servo Motor
        return [1, 0, 0, 1, 0, 1];
      case 'part-06': // Photoelectric Sensor
        return [12, 18, 15, 8, 10, 14];
      case 'part-07': // Inserts
        return [85, 92, 110, 78, 95, 102];
      default:
        return [10, 12, 8, 15, 11, 9];
    }
  };

  const historyPoints = getHistoricalData(selectedPartId);
  const months = ['2月', '3月', '4月', '5月', '6月', '7月'];
  const forecastMonths = currentPartForecast 
    ? currentPartForecast.months.map((m: any) => ({ label: m.month, qty: m.qty, isForecast: true }))
    : [];

  const chartData = [
    ...months.map((m, idx) => ({ label: m, qty: historyPoints[idx], isForecast: false })),
    ...forecastMonths
  ];

  // SVG Chart Dimensions & Computations
  const maxQty = Math.max(...chartData.map(d => d.qty), 10) * 1.2;
  const chartHeight = 220;
  const chartWidth = 650;
  const paddingX = 40;
  const paddingY = 30;

  return (
    <div id="dashboard-view-root" className="flex-1 p-8 overflow-y-auto bg-slate-50 custom-scrollbar">
      {/* Upper Title Row with Role Welcome context */}
      <div id="dashboard-header" className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-600 tracking-widest block mb-1">
            EXECUTIVE CONTROL PLATFORM // 决策看板
          </span>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight font-display">
            智能备件供需决策大脑
          </h1>
        </div>
        <div className="mt-4 md:mt-0 flex items-center bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
          <span className="text-xs font-medium text-slate-600">
            协同操作模式: <span className="font-bold text-slate-800">{selectedRoleTitle}</span>
          </span>
        </div>
      </div>

      {/* Grid of KPIs */}
      <div id="kpi-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between relative overflow-hidden group hover:border-emerald-500/40 transition-colors">
          <div className="space-y-1.5 z-10">
            <span className="text-xs text-slate-500 font-medium">当前备件物理库存价值</span>
            <h3 className="text-2xl font-bold text-slate-900 font-mono">
              ¥{(totalStockValue).toLocaleString()}
            </h3>
            <span className="text-xs text-emerald-600 font-mono flex items-center font-semibold">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" />
              AI库存周转调优 +12.4%
            </span>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 z-10">
            <DollarSign className="w-5 h-5" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-emerald-50/20 rounded-full group-hover:scale-125 transition-transform"></div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between relative overflow-hidden group hover:border-blue-500/40 transition-colors">
          <div className="space-y-1.5 z-10">
            <span className="text-xs text-slate-500 font-medium">预计在途采购总金额</span>
            <h3 className="text-2xl font-bold text-slate-900 font-mono">
              ¥{(totalInTransitValue).toLocaleString()}
            </h3>
            <span className="text-xs text-blue-600 font-mono flex items-center font-semibold">
              <Clock className="w-3.5 h-3.5 mr-0.5" />
              L/T 均值 8.8 天
            </span>
          </div>
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600 z-10">
            <Activity className="w-5 h-5" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-50/20 rounded-full group-hover:scale-125 transition-transform"></div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between relative overflow-hidden group hover:border-amber-500/40 transition-colors">
          <div className="space-y-1.5 z-10">
            <span className="text-xs text-slate-500 font-medium">高风险/危急状态设备</span>
            <h3 className="text-2xl font-bold text-slate-900 font-mono">
              {criticalEquipmentCount} 台
            </h3>
            <span className="text-xs text-amber-600 font-mono flex items-center font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 mr-0.5" />
              1台待执行预防维护
            </span>
          </div>
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600 z-10">
            <Gauge className="w-5 h-5" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-amber-50/20 rounded-full group-hover:scale-125 transition-transform"></div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between relative overflow-hidden group hover:border-red-500/40 transition-colors">
          <div className="space-y-1.5 z-10">
            <span className="text-xs text-slate-500 font-medium">当前待处理AI预测告警</span>
            <h3 className="text-2xl font-bold text-slate-900 font-mono">
              {pendingAlerts.length} 项
            </h3>
            <span className="text-xs text-red-600 font-mono flex items-center font-semibold animate-pulse">
              <ShieldAlert className="w-3.5 h-3.5 mr-0.5" />
              高优先级：2项
            </span>
          </div>
          <div className="p-3 bg-red-50 rounded-xl text-red-600 z-10">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-red-50/20 rounded-full group-hover:scale-125 transition-transform"></div>
        </div>
      </div>

      {/* Main Row: AI Forecast Chart & Stock Breakdown */}
      <div id="chart-and-inventory-row" className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        
        {/* SVG Forecasting Chart Card */}
        <div id="ai-demand-chart-card" className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 pb-4 border-b border-slate-100 gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2"></span>
                AI备件需求趋势及预测分析 (时序模型)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                展示历史6个月消耗统计，联动未来3个月的AI自适应自回归需求量化。
              </p>
            </div>
            {/* Part dropdown */}
            <div className="flex items-center space-x-2">
              <Filter className="w-4.5 h-4.5 text-slate-400" />
              <select
                value={selectedPartId}
                onChange={(e) => setSelectedPartId(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-2 font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                {parts.map(part => (
                  <option key={part.id} value={part.id}>
                    {part.name.split(' (')[0]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Current Part General Stats summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-mono">备件分类 & 规格</span>
              <span className="text-xs font-bold text-slate-700 block truncate" title={currentPart.spec}>
                [{currentPart.category}] {currentPart.spec}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-mono">当前实物库存 / 安全水位</span>
              <span className="text-xs font-bold text-slate-700 block">
                {currentPart.currentStock} {currentPart.unit} <span className="text-slate-400">/</span> <span className="text-orange-500">{currentPart.minSafetyStock} {currentPart.unit}</span>
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-mono">AI时序预测特征</span>
              <span className="text-xs font-bold text-emerald-600 block flex items-center">
                <Sparkles className="w-3.5 h-3.5 mr-0.5" />
                {currentPartIdForecastReason(selectedPartId)}
              </span>
            </div>
          </div>

          {/* Custom SVG Responsive Chart */}
          <div className="w-full overflow-x-auto custom-scrollbar pt-2">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto min-w-[580px]">
              {/* Grid Lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
                const y = paddingY + (1 - ratio) * (chartHeight - 2 * paddingY);
                const val = Math.round(ratio * maxQty);
                return (
                  <g key={idx}>
                    <line 
                      x1={paddingX} 
                      y1={y} 
                      x2={chartWidth - paddingX} 
                      y2={y} 
                      stroke="#f1f5f9" 
                      strokeWidth="1.5" 
                    />
                    <text 
                      x={paddingX - 10} 
                      y={y + 4} 
                      fill="#94a3b8" 
                      fontSize="9" 
                      textAnchor="end"
                      fontFamily="monospace"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Vertical boundary between History and Forecast */}
              <line 
                x1={paddingX + 6 * (chartWidth - 2 * paddingX) / 9 - 15}
                y1={paddingY}
                x2={paddingX + 6 * (chartWidth - 2 * paddingX) / 9 - 15}
                y2={chartHeight - paddingY}
                stroke="#cbd5e1"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text
                x={paddingX + 6 * (chartWidth - 2 * paddingX) / 9 - 10}
                y={paddingY + 12}
                fill="#64748b"
                fontSize="9"
                fontWeight="bold"
                className="font-sans"
              >
                AI预测边界
              </text>

              {/* Data Bars */}
              {chartData.map((d, idx) => {
                const colWidth = (chartWidth - 2 * paddingX) / chartData.length;
                const x = paddingX + idx * colWidth + (colWidth - 24) / 2;
                const innerHeight = (d.qty / maxQty) * (chartHeight - 2 * paddingY);
                const y = chartHeight - paddingY - innerHeight;

                return (
                  <g key={idx} className="group/bar">
                    {/* Background active hover */}
                    <rect
                      x={paddingX + idx * colWidth + 2}
                      y={paddingY}
                      width={colWidth - 4}
                      height={chartHeight - 2 * paddingY}
                      fill="transparent"
                      className="hover:fill-slate-50/50 transition-colors cursor-pointer"
                    />

                    {/* The bar */}
                    <rect
                      x={x}
                      y={y}
                      width="24"
                      height={Math.max(2, innerHeight)}
                      rx="4"
                      fill={d.isForecast ? 'url(#forecast-grad)' : 'url(#history-grad)'}
                      className="transition-all duration-300"
                    />

                    {/* Bar top value */}
                    <text
                      x={x + 12}
                      y={y - 6}
                      fill={d.isForecast ? '#059669' : '#475569'}
                      fontSize="9.5"
                      fontWeight={d.isForecast ? 'bold' : 'normal'}
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {d.qty}
                    </text>

                    {/* Axis Label */}
                    <text
                      x={x + 12}
                      y={chartHeight - paddingY + 14}
                      fill={d.isForecast ? '#047857' : '#64748b'}
                      fontSize="10"
                      fontWeight={d.isForecast ? 'bold' : 'normal'}
                      textAnchor="middle"
                    >
                      {d.label}
                    </text>
                  </g>
                );
              })}

              {/* Gradients declarations */}
              <defs>
                <linearGradient id="history-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#cbd5e1" />
                </linearGradient>
                <linearGradient id="forecast-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="mt-4 flex justify-between items-center bg-emerald-50/50 border border-emerald-100 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <Sparkles className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-xs font-bold text-emerald-800">AI 推荐与根因释义 (Explainable AI)</span>
                <p className="text-xs text-slate-600 mt-0.5">
                  {currentPartForecast?.reason || '自回归时序特征提取平稳。'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setView('procurement')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 whitespace-nowrap bg-emerald-100 hover:bg-emerald-200/80 px-3 py-1.5 rounded-lg flex items-center transition-colors"
            >
              一键采购建议
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>
        </div>

        {/* Real-time Inventory Alert Risks Side Card */}
        <div id="inventory-risk-card" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-md font-bold text-slate-900 flex items-center">
                <AlertTriangle className="w-4.5 h-4.5 text-amber-500 mr-1.5" />
                缺货风险与周转健康度
              </h2>
              <span className="text-[10px] font-mono text-slate-400 uppercase">
                72小时监测
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              根据各场区维修工单消耗规律和物料交货周期，自动识别由于库存低于安全红线或采购滞后导致的断货停机潜在风险。
            </p>

            {/* Micro List of Spare Part Stock levels */}
            <div className="space-y-3.5 overflow-y-auto max-h-[220px] pr-1 custom-scrollbar">
              {parts.map(part => {
                const ratio = (part.currentStock / part.minSafetyStock);
                let statusColor = 'bg-emerald-500';
                let textColor = 'text-emerald-700 bg-emerald-50';
                if (ratio <= 0.4) {
                  statusColor = 'bg-red-500';
                  textColor = 'text-red-700 bg-red-50';
                } else if (ratio <= 1.0) {
                  statusColor = 'bg-amber-500';
                  textColor = 'text-amber-700 bg-amber-50';
                }
                
                return (
                  <div key={part.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex flex-col space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 truncate pr-2 max-w-[150px]" title={part.name}>
                        {part.name.split(' (')[0]}
                      </span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${textColor}`}>
                        {part.currentStock} {part.unit} / 安全 {part.minSafetyStock}
                      </span>
                    </div>
                    {/* Micro Progress Bar */}
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${statusColor} transition-all duration-300`} 
                        style={{ width: `${Math.min(100, ratio * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-mono block">周转优化成效</span>
                <span className="text-xs font-bold text-emerald-600 block">零积压 & 零非计划停机</span>
              </div>
              <button 
                onClick={() => setView('simulator')}
                className="text-xs font-bold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl transition-colors flex items-center"
              >
                参数联动模拟
                <ArrowRight className="w-3 h-3 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row: Active AI Alerts & High-Risk Equipment */}
      <div id="alerts-and-equipment-row" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Alerts Center */}
        <div id="alerts-center" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-md font-bold text-slate-900 flex items-center">
                <ShieldAlert className="w-5 h-5 text-red-500 mr-2" />
                AI 智能风险预警中心
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">检测生产单元备件消耗激增、库存不足或异常成本归集</p>
            </div>
            <span className="bg-red-100 text-red-800 font-mono text-[10px] px-2 py-0.5 rounded-full font-bold animate-pulse">
              {pendingAlerts.length} 未决
            </span>
          </div>

          {/* Alert Cards Stack */}
          <div className="space-y-4">
            {alerts.map(alert => {
              let borderStyle = 'border-l-4 border-slate-200';
              let titleColor = 'text-slate-900';
              let badgeColor = 'bg-slate-100 text-slate-600';
              
              if (!alert.solved) {
                if (alert.severity === 'high') {
                  borderStyle = 'border-l-4 border-red-500 bg-red-50/30';
                  titleColor = 'text-red-900';
                  badgeColor = 'bg-red-100 text-red-800';
                } else if (alert.severity === 'medium') {
                  borderStyle = 'border-l-4 border-amber-500 bg-amber-50/30';
                  titleColor = 'text-amber-900';
                  badgeColor = 'bg-amber-100 text-amber-800';
                }
              } else {
                borderStyle = 'border-l-4 border-emerald-500 bg-emerald-50/10 opacity-60';
                titleColor = 'text-slate-500 line-through';
                badgeColor = 'bg-emerald-100 text-emerald-800';
              }

              return (
                <div key={alert.id} className={`p-4 rounded-xl border border-slate-200 transition-all ${borderStyle}`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className={`text-[9px] font-mono uppercase font-bold px-1.5 py-0.5 rounded ${badgeColor}`}>
                          {alert.type === 'stock' ? '库存红线' : alert.type === 'device' ? '设备寿命' : '异常成本'}
                        </span>
                        <h4 className={`text-xs font-bold ${titleColor}`}>
                          {alert.title}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {alert.message}
                      </p>
                      <div className="flex items-center space-x-3 mt-2 text-[10px] text-slate-400">
                        <span className="font-mono">{alert.date}</span>
                        <span>•</span>
                        <span>归因设备 ID: {alert.targetId || '无'}</span>
                      </div>
                    </div>

                    {!alert.solved ? (
                      <button
                        onClick={() => resolveAlert(alert.id)}
                        className="text-xs bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-semibold px-2.5 py-1 rounded-lg border border-slate-200 shadow-sm flex items-center space-x-1 whitespace-nowrap"
                      >
                        <CheckCircle className="w-3.5 h-3.5 text-slate-400" />
                        <span>消警/采信</span>
                      </button>
                    ) : (
                      <span className="text-xs text-emerald-600 font-semibold flex items-center space-x-1 whitespace-nowrap">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>已处置</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* High-Risk Equipment Card */}
        <div id="equipment-status" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-md font-bold text-slate-900 flex items-center">
                  <Wrench className="w-5 h-5 text-slate-600 mr-2" />
                  高负荷及老旧设备健康监控
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">基于设备服役年限、历史工单频率评估备件更换预警</p>
              </div>
              <button
                onClick={() => setView('cost')}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200"
              >
                成本联动详情
              </button>
            </div>

            {/* Equipments Stack */}
            <div className="space-y-4">
              {equipments.map(eq => {
                let badgeStyle = 'bg-emerald-50 text-emerald-700 border-emerald-100';
                let statusText = '健康';
                if (eq.status === 'warning') {
                  badgeStyle = 'bg-amber-50 text-amber-700 border-amber-100';
                  statusText = '关注';
                } else if (eq.status === 'critical') {
                  badgeStyle = 'bg-red-50 text-red-700 border-red-100';
                  statusText = '高危维修';
                }

                return (
                  <div key={eq.id} className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="text-xs font-bold text-slate-800">{eq.name}</h4>
                        <span className="text-[10px] font-mono text-slate-400">[{eq.code}]</span>
                      </div>
                      <div className="grid grid-cols-3 gap-x-4 mt-2 text-[11px] text-slate-500">
                        <div>服役: <span className="font-bold text-slate-700">{eq.ageYears} 年</span></div>
                        <div>累计工单: <span className="font-bold text-slate-700">{eq.accumulateMaintenanceCount} 次</span></div>
                        <div>累计消耗: <span className="font-bold text-slate-700">¥{(eq.accumulateMaintenanceCost/10000).toFixed(1)}w</span></div>
                      </div>
                    </div>

                    <div className="text-right flex flex-col items-end space-y-1">
                      <span className={`text-[10px] font-bold border px-2 py-0.5 rounded ${badgeStyle}`}>
                        {statusText} (健康度: {eq.healthScore}%)
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        预测维保费用: ¥{eq.futureMaintenanceCostEstimate.toLocaleString()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed bg-slate-50/50 p-3 rounded-lg">
            💡 <strong>AI 运维专家研判</strong>：经全生命周期老化函数评估，
            <span className="text-red-600 font-bold">1号烘干炉 (EQ-OVN-004)</span> 的热效率已下降22%，其电加热管备件的提前补充库存将有效预防非计划紧急停机。
          </div>
        </div>
      </div>
    </div>
  );
}

// Quick helper to state the predictive characteristics based on ID
function currentPartIdForecastReason(id: string): string {
  switch (id) {
    case 'part-01': return '季节温度高敏感特征 (冬防保障)';
    case 'part-02': return '主轴磨损疲劳退化函数 (高精配合)';
    case 'part-03': return '液压杂质卡涩规律 (偶发冲击)';
    case 'part-04': return '常态计划周转消耗 (计划损耗)';
    case 'part-05': return '电气老化绝缘诊断模型 (周期更替)';
    case 'part-06': return '高频计数光电失效机制 (工控冗余)';
    case 'part-07': return '满负荷切除体积强正相关 (极速周转)';
    default: return '自回归时序规律提取';
  }
}
