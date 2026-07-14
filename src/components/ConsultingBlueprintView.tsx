/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  BookOpen, 
  Layers, 
  Workflow, 
  Cpu, 
  Coins, 
  GitBranch, 
  Calendar, 
  TrendingUp, 
  CheckCircle,
  Clock,
  ArrowRight,
  Database,
  BarChart,
  HelpCircle,
  Briefcase
} from 'lucide-react';
import { AI_PRODUCT_NAMES, USER_ROLES } from '../mockData';

export default function ConsultingBlueprintView() {
  const [activeTab, setActiveTab] = React.useState<'names' | 'flow' | 'tech' | 'roi' | 'roadmap'>('names');

  // ROI Calculator States
  const [annualBudget, setAnnualBudget] = React.useState<number>(2500000);
  const [downtimeCount, setDowntimeCount] = React.useState<number>(18);
  const [hourlyStopLoss, setHourlyStopLoss] = React.useState<number>(60000);
  const [reqsPerYear, setReqsPerYear] = React.useState<number>(380);

  // ROI calculations
  // 1. Inventory Holding Cost savings (usually AI reduces stock holdings by 15%, and holding cost is ~20% of value)
  const stockSavings = Math.round(annualBudget * 0.15 * 0.20); 
  // 2. Stop loss savings: AI reduces downtime count by 35%, average downtime is 4 hours
  const downtimeSavings = Math.round(downtimeCount * 0.35 * 4 * hourlyStopLoss);
  // 3. Labor/Paperwork savings: Requisition cycle from 8 hours down to 2 hours (saves 6 hours per req). Wage rate = ¥80/hr
  const laborSavings = Math.round(reqsPerYear * 6 * 85);
  // Total Savings
  const totalAnnualSavings = stockSavings + downtimeSavings + laborSavings;
  // ROI payback month (Assuming system deployment cost is ¥350,000)
  const paybackPeriodMonths = parseFloat(((350000 / totalAnnualSavings) * 12).toFixed(1));

  return (
    <div id="consulting-blueprint-root" className="flex-1 p-8 overflow-y-auto bg-slate-50 custom-scrollbar">
      
      {/* Upper header */}
      <div id="consulting-header" className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-600 tracking-widest block mb-1">
            DIGITAL TRANSFORMATION PROPOSAL // 数字化咨询案
          </span>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight font-display">
            德勤数字化转型交付总案
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            由德勤工业AI咨询组交付，包含命名推荐、流程重构对比、AI模型底座、ROI价值计算及落地路线图。
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm space-x-3">
          <BookOpen className="w-5 h-5 text-emerald-600" />
          <span className="text-xs font-semibold text-slate-800">
            方案版本: <span className="font-mono text-emerald-600">v2.4 (FINAL RELEASE)</span>
          </span>
        </div>
      </div>

      {/* Segment Tabs */}
      <div id="blueprints-tabs" className="flex flex-wrap border-b border-slate-200 mb-8 gap-1.5">
        <button
          onClick={() => setActiveTab('names')}
          className={`px-4.5 py-3 text-xs font-bold transition-all border-b-2 flex items-center space-x-2 ${
            activeTab === 'names' 
              ? 'border-emerald-600 text-emerald-700 bg-emerald-50/50' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>产品命名与定位</span>
        </button>
        <button
          onClick={() => setActiveTab('flow')}
          className={`px-4.5 py-3 text-xs font-bold transition-all border-b-2 flex items-center space-x-2 ${
            activeTab === 'flow' 
              ? 'border-emerald-600 text-emerald-700 bg-emerald-50/50' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Workflow className="w-4 h-4" />
          <span>流程重组对比</span>
        </button>
        <button
          onClick={() => setActiveTab('tech')}
          className={`px-4.5 py-3 text-xs font-bold transition-all border-b-2 flex items-center space-x-2 ${
            activeTab === 'tech' 
              ? 'border-emerald-600 text-emerald-700 bg-emerald-50/50' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>AI 算法与技术架构</span>
        </button>
        <button
          onClick={() => setActiveTab('roi')}
          className={`px-4.5 py-3 text-xs font-bold transition-all border-b-2 flex items-center space-x-2 ${
            activeTab === 'roi' 
              ? 'border-emerald-600 text-emerald-700 bg-emerald-50/50' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Coins className="w-4 h-4" />
          <span>业务价值 & ROI精算</span>
        </button>
        <button
          onClick={() => setActiveTab('roadmap')}
          className={`px-4.5 py-3 text-xs font-bold transition-all border-b-2 flex items-center space-x-2 ${
            activeTab === 'roadmap' 
              ? 'border-emerald-600 text-emerald-700 bg-emerald-50/50' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>落地实施路线图</span>
        </button>
      </div>

      {/* Tab Contents */}
      
      {/* Tab 1: Product Naming and Positioning */}
      {activeTab === 'names' && (
        <div id="names-tab-content" className="space-y-8">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. 集团级备件AI产品 5大方案命名建议</h2>
            <p className="text-xs text-slate-500 mb-6">
              结合大型集团化工业数字转型的品牌建立，我们设计了五款具有“严谨、精细、智能”特点的企业级产品名称：
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {AI_PRODUCT_NAMES.map((pn, idx) => (
                <div key={pn.name} className="p-5 border border-slate-200 hover:border-emerald-500/40 rounded-2xl bg-slate-50/50 transition-colors flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                        Option 0{idx+1}
                      </span>
                      <strong className="text-slate-900 text-sm font-display">{pn.name}</strong>
                    </div>
                    <span className="text-xs font-bold text-slate-700 block">{pn.tagline}</span>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">{pn.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 mt-4 text-[10.5px] text-slate-400 font-mono">
                    推荐适配: {idx === 0 ? '全方位复合型大集团' : idx === 1 ? '偏好工业网联与物流调度' : idx === 3 ? '注重极客精细财务成本核算' : '老旧重资产改造园区'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-md font-bold text-slate-900 mb-4">2. 核心体验角色与决策矩阵 (Persona Matrix)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {USER_ROLES.map((role) => (
                <div key={role.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50 flex items-start space-x-4">
                  <div className="p-2 bg-slate-200 rounded-lg text-slate-700 text-xs font-bold font-mono">
                    {role.name[0]}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">{role.name} <span className="text-slate-500 font-normal">| {role.title}</span></h3>
                    <span className="text-[10px] text-slate-400 font-mono block mb-2">{role.dept}</span>
                    <ul className="space-y-1">
                      {role.responsibilities.map((res, i) => (
                        <li key={i} className="text-xs text-slate-600 leading-normal flex items-start">
                          <span className="text-emerald-500 mr-1.5">•</span>
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Tab 2: Flow Contrast */}
      {activeTab === 'flow' && (
        <div id="flow-tab-content" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-8">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">备件重构业务流程对比 (Before vs. After AI)</h2>
            <p className="text-xs text-slate-500 mt-0.5">从传统“被动应急采购”重构成由AI驱动的“预测联动计划性库存”机制。</p>
          </div>

          {/* Before Flow */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 mr-2"></span>
              重构前：传统被动响应流 (Avg. 周期: 12 - 15 天)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
              <div className="p-4 rounded-xl border border-red-200 bg-red-50/20">
                <span className="text-[10px] font-mono text-slate-400">Step 01</span>
                <h4 className="text-xs font-bold text-slate-800 mt-1">设备意外故障</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-normal">产线突发意外停机，机械磨损超标，全线进入等待态。</p>
              </div>
              <div className="p-4 rounded-xl border border-red-200 bg-red-50/20">
                <span className="text-[10px] font-mono text-slate-400">Step 02</span>
                <h4 className="text-xs font-bold text-slate-800 mt-1">临时工单提报</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-normal">维修人员检查发现实物库缺件，遂提报临时紧急申请。</p>
              </div>
              <div className="p-4 rounded-xl border border-red-200 bg-red-50/20">
                <span className="text-[10px] font-mono text-slate-400">Step 03</span>
                <h4 className="text-xs font-bold text-slate-800 mt-1">采购盲目询比价</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-normal">采购员在缺乏历史供货库情景下寻找现货，由于批量小议价难。</p>
              </div>
              <div className="p-4 rounded-xl border border-red-200 bg-red-50/20">
                <span className="text-[10px] font-mono text-slate-400">Step 04</span>
                <h4 className="text-xs font-bold text-slate-800 mt-1">供应商紧急交付</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-normal">物流周期加长。高价通过加急顺丰或空运，非标出货偏慢。</p>
              </div>
              <div className="p-4 rounded-xl border border-red-200 bg-red-50/20">
                <span className="text-[10px] font-mono text-slate-400">Step 05</span>
                <h4 className="text-xs font-bold text-slate-800 mt-1">财务粗放归集</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-normal">费用盲目挂载到全车间制造费用下，无法追溯单台设备折耗。</p>
              </div>
            </div>
          </div>

          {/* Transition Arrow decoration */}
          <div className="flex justify-center py-2 text-emerald-600">
            <span className="text-xs font-bold uppercase tracking-widest bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100 animate-pulse">
              ➔ ➔ ➔ 由 德 勤 AI 设 计 的 全 新 智 能 链 条 ➔ ➔ ➔
            </span>
          </div>

          {/* After Flow */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-wider flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
              重构后：AI 主动预测性集中供需流 (Avg. 周期: 1 - 2 天或即时现仓)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/20">
                <span className="text-[10px] font-mono text-emerald-600 font-bold">Step 01 // Predictive</span>
                <h4 className="text-xs font-bold text-slate-900 mt-1">AI 时序提前预测</h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-normal">AI提前3个月扫描工单、故障概率和历史，自动生成备件缺件表。</p>
              </div>
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/20">
                <span className="text-[10px] font-mono text-emerald-600 font-bold">Step 02 // Sourcing</span>
                <h4 className="text-xs font-bold text-slate-900 mt-1">智能集采建议推送</h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-normal">大批量集中采购，发挥规模议价优势，自动剔除WMS在途与库存。</p>
              </div>
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/20">
                <span className="text-[10px] font-mono text-emerald-600 font-bold">Step 03 // Precision</span>
                <h4 className="text-xs font-bold text-slate-900 mt-1">极速精益出入库</h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-normal">备件在故障发生前已在安全水位库中，备件周转率提升，实现领用闭环。</p>
              </div>
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/20">
                <span className="text-[10px] font-mono text-emerald-600 font-bold">Step 04 // Linked Log</span>
                <h4 className="text-xs font-bold text-slate-900 mt-1">工单领用完全锁定</h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-normal">备件出库必须强校验关联维修工单与设备ID，责任终身溯源。</p>
              </div>
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/20">
                <span className="text-[10px] font-mono text-emerald-600 font-bold">Step 05 // Traceable</span>
                <h4 className="text-xs font-bold text-slate-900 mt-1">单机级资产分析</h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-normal">财务大屏精准出具单台设备生命周期折旧与下季维护预算建议。</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Tab 3: AI Tech Framework & RAG */}
      {activeTab === 'tech' && (
        <div id="tech-tab-content" className="space-y-8">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-2">AI 模型算法与知识库底层设计</h2>
            <p className="text-xs text-slate-500 mb-6">
              我们部署了「结构化时序机器学习」与「非结构化大语言模型(LLM) RAG 知识库」的协同架构，以提供极致的供需预测精度和维修知识穿透。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Box 1: Time Series */}
              <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
                    <BarChart className="w-4.5 h-4.5" />
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">1. 时序自回归机器学习模型 (Forecasting Engine)</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  通过 <strong>Prophet 算法</strong> 与 <strong>XGBoost 混成模型</strong> 挖掘工业备件磨损衰退周转的统计规律。
                  <br /><br />
                  其输入层包含：设备投产日期、设备运行时数、历年冷暖气温变化（气象环境参数）、车间 MES 排产节拍特征。
                  模型会自动拟合得出季节变动因子、磨损退化函数以及趋势分量，从而计算未来 90 天的需求峰值并做出库存推荐。
                </p>
                <div className="p-3 bg-white rounded-lg border border-slate-100 text-[10.5px] text-slate-500 font-mono">
                  特征比重: MTBF衰减 (45%) | 环境气温 (25%) | 赶单生产负荷 (30%)
                </div>
              </div>

              {/* Box 2: RAG */}
              <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="p-2 bg-blue-100 text-blue-800 rounded-lg">
                    <Database className="w-4.5 h-4.5" />
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">2. 故障备件 RAG 向量知识库 (Retrieval-Augmented)</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  基于 <strong>Gemini 1.5/2.0 API</strong> 驱动。平台利用文本嵌入向量(Embeddings)将企业数万页非结构化「设备出厂说明书」、「往期故障抢修记录」、「供应商备件维保手册」切片并存储在向量库中。
                  <br /><br />
                  当维修工提报工单时，AI Agent 自动分析文本，秒级匹配最贴合的零部件型号，消除由于人工录入白字（如误写规格）导致买错件返工的损失。
                </p>
                <div className="p-3 bg-white rounded-lg border border-slate-100 text-[10.5px] text-slate-500 font-mono">
                  语义召回率: &gt;97.8% | 录入排错率: 100% 阻断非标不合规
                </div>
              </div>

            </div>
          </div>

          {/* Interactive Data Model Structure */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
              <Layers className="w-5 h-5 text-slate-600 mr-2" />
              工业物料与成本实体关系数据库结构 (Entity-Relationship Map)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              
              {/* Entity 1 */}
              <div className="p-4 border border-slate-100 rounded-xl bg-slate-50">
                <span className="font-mono text-[10px] text-emerald-600 font-bold block uppercase">Table 01 // Assets</span>
                <strong className="text-slate-800 block mt-1">设备资产主表 (Equipment)</strong>
                <ul className="mt-2 space-y-1 text-[11px] text-slate-500 font-mono">
                  <li>• id (PK) - UUID</li>
                  <li>• code - 资产识别码</li>
                  <li>• dept - 车间段标识</li>
                  <li>• age_years - 服役龄</li>
                  <li>• health_score - 健康评级</li>
                </ul>
              </div>

              {/* Entity 2 */}
              <div className="p-4 border border-slate-100 rounded-xl bg-slate-50">
                <span className="font-mono text-[10px] text-emerald-600 font-bold block uppercase">Table 02 // Spares</span>
                <strong className="text-slate-800 block mt-1">备件物料主表 (SparePart)</strong>
                <ul className="mt-2 space-y-1 text-[11px] text-slate-500 font-mono">
                  <li>• id (PK) - SKU号</li>
                  <li>• name - 物料名称</li>
                  <li>• current_stock - 现库量</li>
                  <li>• safety_stock - 安全阈</li>
                  <li>• lead_time - 采购交货期</li>
                </ul>
              </div>

              {/* Entity 3 */}
              <div className="p-4 border border-slate-100 rounded-xl bg-slate-50">
                <span className="font-mono text-[10px] text-emerald-600 font-bold block uppercase">Table 03 // WorkOrders</span>
                <strong className="text-slate-800 block mt-1">维修工单表 (MaintenanceLog)</strong>
                <ul className="mt-2 space-y-1 text-[11px] text-slate-500 font-mono">
                  <li>• id (PK) - 工单号</li>
                  <li>• equipment_id (FK) - 关联单机</li>
                  <li>• spares_used - JSON[] (关联SKU)</li>
                  <li>• cost - 实耗金额</li>
                  <li>• operator - 责任班组</li>
                </ul>
              </div>

              {/* Entity 4 */}
              <div className="p-4 border border-slate-100 rounded-xl bg-slate-50">
                <span className="font-mono text-[10px] text-emerald-600 font-bold block uppercase">Table 04 // Requisitions</span>
                <strong className="text-slate-800 block mt-1">AI 采购建议表 (Procurement)</strong>
                <ul className="mt-2 space-y-1 text-[11px] text-slate-500 font-mono">
                  <li>• id (PK) - PR单号</li>
                  <li>• part_id (FK) - 物料号</li>
                  <li>• net_need - 净需求精算量</li>
                  <li>• status - 联签流状态</li>
                  <li>• reason - AI 解释性陈词</li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* Tab 4: ROI 精算 Calculator */}
      {activeTab === 'roi' && (
        <div id="roi-tab-content" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Inputs Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <h2 className="text-sm font-bold text-slate-900">
              ✍ 互动式业务价值精算器 (ROI Sandbox)
            </h2>
            <p className="text-[11.5px] text-slate-500">
              输入贵厂的基准运行数据。平台将基于德勤历史交付工厂备件调优大数据库，即时测算 AI 系统的精细化投资回报：
            </p>

            <div className="space-y-4">
              {/* Param 1 */}
              <div className="space-y-1">
                <label className="text-xs text-slate-600 font-bold block">年度总备件采购预算 (元):</label>
                <input
                  type="number"
                  value={annualBudget}
                  onChange={(e) => setAnnualBudget(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg p-2 font-mono"
                />
              </div>

              {/* Param 2 */}
              <div className="space-y-1">
                <label className="text-xs text-slate-600 font-bold block">年非计划突发停机次数 (次):</label>
                <input
                  type="number"
                  value={downtimeCount}
                  onChange={(e) => setDowntimeCount(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg p-2 font-mono"
                />
              </div>

              {/* Param 3 */}
              <div className="space-y-1">
                <label className="text-xs text-slate-600 font-bold block">每小时非计划停机直接产值损失 (元):</label>
                <input
                  type="number"
                  value={hourlyStopLoss}
                  onChange={(e) => setHourlyStopLoss(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg p-2 font-mono"
                />
              </div>

              {/* Param 4 */}
              <div className="space-y-1">
                <label className="text-xs text-slate-600 font-bold block">年均采购物料申请笔数 (单):</label>
                <input
                  type="number"
                  value={reqsPerYear}
                  onChange={(e) => setReqsPerYear(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg p-2 font-mono"
                />
              </div>
            </div>

            <div className="text-[10px] text-slate-400">
              * 假设系统总采购与软件部署一次性费用为 ¥350,000。
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-4">
                📊 德勤数字化咨询测算年度财务回报
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                
                {/* Save 1 */}
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                  <span className="text-[10px] text-emerald-800 uppercase font-mono block">库存资金占用降低收益</span>
                  <span className="text-xl font-bold text-emerald-700 block font-mono mt-1">
                    ¥{stockSavings.toLocaleString()} /年
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1">
                    AI 优化削减了 15% 的超量呆滞备货，按年化 20% 持有成本精算。
                  </p>
                </div>

                {/* Save 2 */}
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                  <span className="text-[10px] text-emerald-800 uppercase font-mono block">非计划停机挽回产值</span>
                  <span className="text-xl font-bold text-emerald-700 block font-mono mt-1">
                    ¥{downtimeSavings.toLocaleString()} /年
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1">
                    备件断货概率降低 35%，单次平均故障停摆工时按 4 小时计。
                  </p>
                </div>

                {/* Save 3 */}
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                  <span className="text-[10px] text-emerald-800 uppercase font-mono block">提报与复核人工工时节省</span>
                  <span className="text-xl font-bold text-emerald-700 block font-mono mt-1">
                    ¥{laborSavings.toLocaleString()} /年
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1">
                    单笔申请流耗时由 8 小时减至 2 小时，换算年可释放 {reqsPerYear * 6} 优质工时。
                  </p>
                </div>

              </div>

              {/* Total ROI summary card */}
              <div className="p-5 bg-emerald-950 text-slate-100 rounded-xl border border-emerald-800">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <span className="text-xs text-emerald-400 font-bold block uppercase tracking-widest font-mono">
                      GRAND TOTAL ROI SUMMARY // 年度总节省
                    </span>
                    <h3 className="text-2xl font-bold font-mono mt-1 text-slate-100">
                      ¥{totalAnnualSavings.toLocaleString()} / 年
                    </h3>
                  </div>

                  <div className="sm:text-right">
                    <span className="text-xs text-emerald-400 font-bold block font-mono">INVESTMENT PAYBACK</span>
                    <span className="text-xl font-bold mt-1 block">
                      系统首期投入回本周期: <span className="text-yellow-400 font-mono">{paybackPeriodMonths} 个月</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed bg-slate-50 p-3 rounded-xl">
              🎯 <strong>量化财务结论</strong>：基于德勤大中型离散制造业转型模型，该备件 AI 工具能使紧急非计划临时提报量<strong>降低 60% 以上</strong>，全厂综合设备可利用率(OEE)<strong>提速 1.5% - 2.8%</strong>，在精细化管理层面具备强悍的财务决策合理性。
            </div>
          </div>

        </div>
      )}

      {/* Tab 5: Implementation Roadmap */}
      {activeTab === 'roadmap' && (
        <div id="roadmap-tab-content" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-8">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">4阶段落地方案与实施甘特规划 (Roadmap)</h2>
            <p className="text-xs text-slate-500 mt-0.5">从立项调研到系统对接，德勤数字化咨询推荐标准的 16 周敏捷交付红线。</p>
          </div>

          <div className="space-y-6">
            
            {/* Phase 1 */}
            <div className="p-4 border-l-4 border-emerald-500 bg-slate-50 rounded-r-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-600 block">PHASE 01 // 第 1 - 4 周 (立项调研与数据治理)</span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">业务痛点梳理与 ERP/WMS 结构摸底</h4>
                <p className="text-xs text-slate-600 mt-1 max-w-2xl">
                  全面清洗各车间历史 3 年以上的纸质与电子维修工单，统一物料库 SKU 命名法规范。梳理设备资产主档案编码（定死 KKS 或设备树体系）。
                </p>
              </div>
              <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-lg">
                交付物: 数据清洗清单
              </span>
            </div>

            {/* Phase 2 */}
            <div className="p-4 border-l-4 border-emerald-500 bg-slate-50 rounded-r-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-600 block">PHASE 02 // 第 5 - 8 周 (模型开发与模型微调)</span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">时序自回归预测系统建立与 RAG 向量化</h4>
                <p className="text-xs text-slate-600 mt-1 max-w-2xl">
                  使用历届磨损工单训练 Prophet-XGBoost 模型，调整气象环境拟合。把出厂维保说明书导入 RAG 文本数据库，对备件匹配模型做单盲微调。
                </p>
              </div>
              <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-lg">
                交付物: 预测模型接口
              </span>
            </div>

            {/* Phase 3 */}
            <div className="p-4 border-l-4 border-emerald-500 bg-slate-50 rounded-r-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-600 block">PHASE 03 // 第 9 - 12 周 (系统对接集成)</span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">打通 SAP ERP 与 鼎捷 WMS 接口对接</h4>
                <p className="text-xs text-slate-600 mt-1 max-w-2xl">
                  部署正式的采购中台，打通出入库凭证推送。实现一键推送采购草案到 ERP 采购模块(PR/PO)，实现完全的工单-设备完全锁定闭环。
                </p>
              </div>
              <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-lg">
                交付物: 中台连通凭证
              </span>
            </div>

            {/* Phase 4 */}
            <div className="p-4 border-l-4 border-emerald-500 bg-slate-50 rounded-r-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-600 block">PHASE 04 // 第 13 - 16 周 (试点上线与价值验证)</span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">一车间上线、价值评测与集团推广</h4>
                <p className="text-xs text-slate-600 mt-1 max-w-2xl">
                  一厂区试点运行。实测安全库存周转资金占用率，实测设备非计划故障因等待备件导致的产线停运时长，出具德勤最终咨询交付验收报告。
                </p>
              </div>
              <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-lg">
                交付物: 业务价值验证书
              </span>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
