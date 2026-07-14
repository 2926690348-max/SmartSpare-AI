/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Coins, 
  Search, 
  Wrench, 
  FileSpreadsheet, 
  Activity, 
  TrendingUp, 
  User, 
  Calendar,
  AlertCircle,
  FileText,
  TrendingDown,
  Cpu,
  BarChart2
} from 'lucide-react';
import { Equipment, MaintenanceLog, SparePart } from '../types';

interface CostAnalysisViewProps {
  equipments: Equipment[];
  logs: MaintenanceLog[];
  parts: SparePart[];
  selectedRoleTitle: string;
}

export default function CostAnalysisView({
  equipments,
  logs,
  parts,
  selectedRoleTitle
}: CostAnalysisViewProps) {
  const [selectedEqId, setSelectedEqId] = React.useState<string>(equipments[0]?.id || '');
  const [searchTerm, setSearchTerm] = React.useState('');

  const selectedEq = equipments.find(e => e.id === selectedEqId) || equipments[0];

  // Filter equipments list
  const filteredEquipments = equipments.filter(eq => 
    eq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    eq.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    eq.dept.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter logs for selected equipment
  const selectedLogs = logs.filter(log => log.equipmentId === selectedEq.id);

  // Calculate some analytics for the selected equipment
  const totalPartsCost = selectedLogs.reduce((sum, log) => {
    return sum + log.sparesUsed.reduce((innerSum, s) => innerSum + s.cost, 0);
  }, 0);
  const totalServiceCost = selectedLogs.reduce((sum, log) => sum + log.serviceCost, 0);
  const aggregateSpent = totalPartsCost + totalServiceCost;

  return (
    <div id="cost-analysis-root" className="flex-1 p-8 overflow-y-auto bg-slate-50 custom-scrollbar">
      
      {/* Upper header */}
      <div id="cost-header" className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-600 tracking-widest block mb-1">
            ASSET COST ATTRIBUTION // 成本联动分析
          </span>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight font-display">
            工单-备件-设备成本联动分析
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            建立「工单 ➔ 设备 ➔ 备件领用 ➔ 成本精准归集」可溯价值链，彻底告别备件费用仅能归集到粗放工段层级的行业痛点。
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm space-x-3">
          <Coins className="w-5 h-5 text-emerald-600" />
          <span className="text-xs font-semibold text-slate-700">
            精细化颗粒度: <span className="text-emerald-600 font-mono font-bold">单台设备级 (Asset-Level)</span>
          </span>
        </div>
      </div>

      <div id="cost-workspace" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Equipment selection with search */}
        <div id="equipment-select-sidebar" className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col space-y-2">
            <h2 className="text-sm font-bold text-slate-900">
              车间及工艺段设备选择
            </h2>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="搜索名称、编号或部门..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Equipment list */}
          <div className="space-y-2.5 max-h-[480px] overflow-y-auto custom-scrollbar pr-1">
            {filteredEquipments.map((eq) => {
              const isActive = eq.id === selectedEqId;
              let borderStyle = isActive 
                ? 'border-emerald-500 bg-emerald-50/20' 
                : 'border-slate-100 hover:border-slate-300 bg-slate-50/50';
              
              let statusIndicator = 'bg-emerald-500';
              if (eq.status === 'warning') statusIndicator = 'bg-amber-500';
              else if (eq.status === 'critical') statusIndicator = 'bg-red-500';

              return (
                <button
                  key={eq.id}
                  onClick={() => setSelectedEqId(eq.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col space-y-1 ${borderStyle}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 truncate pr-2 max-w-[150px]">
                      {eq.name}
                    </span>
                    <div className="flex items-center space-x-1.5">
                      <span className={`w-2 h-2 rounded-full ${statusIndicator}`}></span>
                      <span className="text-[10px] font-mono font-bold text-slate-500">
                        {eq.healthScore}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10.5px] text-slate-500 font-mono">
                    <span>{eq.code}</span>
                    <span className="text-[10px] text-slate-400">{eq.dept.split('-')[0]}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-[11px] text-slate-500 leading-normal">
            💡 <strong>使用提示</strong>：左侧选择任意生产设备，右侧将自动穿透拉取关联的 <strong>ERP 维修工单、WMS 实物出库单、财务备件折耗</strong>，支持全价值链精细化归属。
          </div>
        </div>

        {/* Right Columns: Deep cost analysis details and work order linkage */}
        <div id="cost-detail-workspace" className="lg:col-span-2 space-y-8">
          
          {/* Active Equipment Summary */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-100 mb-6 gap-4">
              <div>
                <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase font-bold">
                  {selectedEq.code}
                </span>
                <h2 className="text-lg font-bold text-slate-900 mt-1 font-display">
                  {selectedEq.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  部门：{selectedEq.dept} | 运行年限：{selectedEq.ageYears} 年
                </p>
              </div>

              {/* Health Score micro dial */}
              <div className="flex items-center space-x-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div className="text-right">
                  <span className="text-[9px] text-slate-400 block font-mono">LIFETIME HEALTH</span>
                  <span className="text-xs font-bold text-slate-800">
                    生命健康指数: <span className="text-emerald-600 font-mono">{selectedEq.healthScore}%</span>
                  </span>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-emerald-500 flex items-center justify-center text-[10.5px] font-bold text-emerald-600 font-mono bg-emerald-50/50">
                  {selectedEq.healthScore}
                </div>
              </div>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] text-slate-400 uppercase font-mono block">累计维修响应工单</span>
                <span className="text-xl font-bold text-slate-900 font-mono mt-1 block">
                  {selectedEq.accumulateMaintenanceCount} 次
                </span>
                <span className="text-[10px] text-slate-500 mt-1 block">
                  平均无故障时间(MTBF) 112天
                </span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] text-slate-400 uppercase font-mono block">累计消耗备件总值 (财务实支)</span>
                <span className="text-xl font-bold text-slate-900 font-mono mt-1 block">
                  ¥{selectedEq.accumulateMaintenanceCost.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500 mt-1 block">
                  备件占比 84.6% | 服务占比 15.4%
                </span>
              </div>
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                <span className="text-[10px] text-emerald-700 uppercase font-mono block">AI 预测未来12个月维保费用</span>
                <span className="text-xl font-bold text-emerald-800 font-mono mt-1 block">
                  ¥{selectedEq.futureMaintenanceCostEstimate.toLocaleString()}
                </span>
                <span className="text-[10px] text-emerald-600 mt-1 block font-medium flex items-center">
                  <TrendingDown className="w-3.5 h-3.5 mr-0.5" />
                  精细化预测防紧急追加
                </span>
              </div>
            </div>

            {/* AI Maintenance Diagnosis and Lifecycle Advice */}
            <div className="p-4 bg-emerald-50/30 border border-emerald-100/50 rounded-xl flex items-start space-x-3">
              <Activity className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-xs font-bold text-emerald-900">
                  AI 设备全生命周期折旧与维护研判 (Lifecycle Advice)
                </span>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {selectedEq.id === 'eq-04' 
                    ? '【老旧红线风险】该烘干炉已运行8.4年，电加热器与隔热高耐磨密封垫步入剧烈耗损期。AI监测到其在拉伸段造成的非计划停机概率已上扬至14%。强力建议结合9月全厂停产大修期，提前15天锁单备齐「暖风机加热管 (T80)」15根，一次性完成彻底换新，未来一年预计减少突发停机损失4.2万元。'
                    : selectedEq.id === 'eq-02'
                    ? '【关注液压介质】该高压液压机近年发生4次伺服卡涩，备件成本集中于高价值精密伺服阀(单只¥16,500)。大数据诊断表明其内部氟橡胶圈磨损伴有微尘污染。建议缩短密封件安全备件采购周期(由原25天缩短至12天)，防范卡阀突发工况。'
                    : '【稳定运行特征】该资产健康评分良好，核心部件更换频率高度吻合常态高斯分布。未来半年维持目前的AI预防性推荐采购水位即可，建议无需额外追加非标备件库存，保持优良的资金占有率。'}
                </p>
              </div>
            </div>
          </div>

          {/* Linked Work Orders & Spare Parts Requisitions List */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-md font-bold text-slate-900 mb-4 flex items-center">
              <FileSpreadsheet className="w-5 h-5 text-slate-600 mr-2" />
              关联 ERP 维修工单与 WMS 备件领用历史 (穿透查询)
            </h3>

            {selectedLogs.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <AlertCircle className="w-12 h-12 mx-auto mb-2.5 opacity-40" />
                <span>该设备在统计周期内无重大故障维保工单关联。</span>
              </div>
            ) : (
              <div className="space-y-4">
                {selectedLogs.map((log) => {
                  const sparesCost = log.sparesUsed.reduce((s, item) => s + item.cost, 0);
                  const totalOrderCost = sparesCost + log.serviceCost;
                  
                  return (
                    <div key={log.id} className="p-4 border border-slate-200 rounded-xl hover:border-slate-300 transition-all">
                      {/* Work order header */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-slate-100 gap-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                            工单 ID: {log.workOrderId}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            提报时间: {log.date}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-slate-900 font-mono">
                          工单核算总额: ¥{totalOrderCost.toLocaleString()}
                        </span>
                      </div>

                      {/* Diagnostic narrative */}
                      <p className="text-xs text-slate-600 mt-2.5 leading-relaxed font-sans">
                        <strong>故障现象与维保反馈：</strong>{log.faultDescription}
                      </p>

                      {/* Associated spares list */}
                      <div className="mt-3.5 bg-slate-50 rounded-lg p-3">
                        <span className="text-[9.5px] text-slate-400 uppercase font-mono block mb-1.5">
                          WMS 备件出库领用明细：
                        </span>
                        <div className="space-y-1.5">
                          {log.sparesUsed.map((sp, idx) => (
                            <div key={idx} className="flex items-center justify-between text-xs py-0.5 text-slate-700">
                              <span className="font-medium text-slate-800">
                                • {sp.partName}
                              </span>
                              <div className="flex items-center space-x-4 font-mono text-[11px] text-slate-500">
                                <span>数量: {sp.qty}</span>
                                <span>领用金额: ¥{sp.cost.toLocaleString()}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Work order metadata */}
                      <div className="flex items-center justify-between mt-3 text-[10px] text-slate-400">
                        <div className="flex items-center space-x-1.5">
                          <User className="w-3 h-3" />
                          <span>责任维修人: <strong className="text-slate-600">{log.operatorName}</strong></span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FileText className="w-3 h-3" />
                          <span>成本财务归集科目: <strong>制造费用-折耗支出</strong></span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
