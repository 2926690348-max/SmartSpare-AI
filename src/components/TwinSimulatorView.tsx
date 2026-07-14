/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Sliders, 
  HelpCircle, 
  ThermometerSnowflake, 
  Zap, 
  TrendingUp, 
  RefreshCw, 
  Gauge, 
  CheckCircle,
  Clock,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { getDynamicForecast, INITIAL_SPARE_PARTS } from '../mockData';
import { SparePart } from '../types';

interface TwinSimulatorViewProps {
  seasonFactor: number;
  setSeasonFactor: (f: number) => void;
  loadFactor: number;
  setLoadFactor: (f: number) => void;
  wearFactor: number;
  setWearFactor: (f: number) => void;
  forecastData: any[];
  parts: SparePart[];
}

export default function TwinSimulatorView({
  seasonFactor,
  setSeasonFactor,
  loadFactor,
  setLoadFactor,
  wearFactor,
  setWearFactor,
  forecastData,
  parts
}: TwinSimulatorViewProps) {

  const resetFactors = () => {
    setSeasonFactor(1.0);
    setLoadFactor(1.0);
    setWearFactor(1.0);
  };

  // Compare forecast of "Heating Element T80" and "Spindle Bearing 7014"
  const getSumQty = (partId: string) => {
    const f = forecastData.find(d => d.partId === partId);
    if (!f) return 0;
    return f.months.reduce((sum: number, m: any) => sum + m.qty, 0);
  };

  // Baseline sums at factor = 1.0
  const baselineT80 = 4 + 8 + 18; // 30
  const baselineBear = 2 + 3 + 2; // 7
  const baselineValve = 1 + 1 + 2; // 4

  const simT80 = getSumQty('part-01');
  const simBear = getSumQty('part-02');
  const simValve = getSumQty('part-03');

  // Compute total estimated simulation procurement budget
  const simulatedBudget = forecastData.reduce((sum, item) => {
    const totalQty = item.months.reduce((accQty: number, m: any) => accQty + m.qty, 0);
    return sum + (totalQty * item.price);
  }, 0);

  const baselineBudget = 30 * 1200 + 7 * 4800 + 4 * 16500 + 49 * 85 + 2 * 7500 + 26 * 210 + 135 * 45; // ~232,000

  return (
    <div id="twin-simulator-root" className="flex-1 p-8 overflow-y-auto bg-slate-50 custom-scrollbar">
      
      {/* Title block */}
      <div id="simulator-header" className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-600 tracking-widest block mb-1">
            DIGITAL TWIN SIMULATION // 数字双生
          </span>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight font-display">
            工业环境双生参数联动模拟
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            动态调试宏观与车间工艺控制变量，即时触发出库消耗预测与库存周转建议的重计算(Real-time Re-Forecasting)。
          </p>
        </div>
        <button
          onClick={resetFactors}
          className="mt-4 md:mt-0 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-1.5 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
          <span>重置默认运行环境</span>
        </button>
      </div>

      <div id="simulator-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Parameters control panel */}
        <div id="controls-card" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <h2 className="text-sm font-bold text-slate-900 flex items-center">
              <Sliders className="w-4.5 h-4.5 text-emerald-600 mr-2" />
              双生环境控制滑块 (Environmental Variables)
            </h2>

            {/* Slider 1: Winter Freeze */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 flex items-center">
                  <ThermometerSnowflake className="w-3.5 h-3.5 text-blue-500 mr-1.5" />
                  冬季极寒天气因子
                </span>
                <span className="text-xs font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                  {seasonFactor.toFixed(1)}x
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.1"
                value={seasonFactor}
                onChange={(e) => setSeasonFactor(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>0.5x (夏秋常态)</span>
                <span>1.0x (基准)</span>
                <span>2.5x (极寒防冻)</span>
              </div>
            </div>

            {/* Slider 2: Production Load */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 flex items-center">
                  <Zap className="w-3.5 h-3.5 text-amber-500 mr-1.5" />
                  生产排产负荷系数
                </span>
                <span className="text-xs font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                  {Math.round(loadFactor * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={loadFactor}
                onChange={(e) => setLoadFactor(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>50% (低荷保养)</span>
                <span>100% (标准排产)</span>
                <span>200% (满轴赶单)</span>
              </div>
            </div>

            {/* Slider 3: Wear degradation */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 flex items-center">
                  <Gauge className="w-3.5 h-3.5 text-slate-500 mr-1.5" />
                  核心件机械退化老损率
                </span>
                <span className="text-xs font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                  {wearFactor.toFixed(1)}x
                </span>
              </div>
              <input
                type="range"
                min="0.8"
                max="1.8"
                step="0.1"
                value={wearFactor}
                onChange={(e) => setWearFactor(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>0.8x (换新期)</span>
                <span>1.0x (定值老损)</span>
                <span>1.8x (深度磨损期)</span>
              </div>
            </div>

          </div>

          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2 text-[11px] text-slate-500 leading-relaxed">
            <span className="font-bold text-slate-700">💡 模拟场景推荐：</span>
            <ul className="space-y-1 text-[10.5px]">
              <li>• <button onClick={() => { setSeasonFactor(2.2); setLoadFactor(1.1); setWearFactor(1.0); }} className="text-emerald-600 hover:underline font-medium">进入冬季抢产期</button>：模拟暖通加热管负荷攀升</li>
              <li>• <button onClick={() => { setSeasonFactor(0.8); setLoadFactor(1.8); setWearFactor(1.4); }} className="text-emerald-600 hover:underline font-medium">设备超负荷赶单</button>：主轴及液压阀加速磨损</li>
              <li>• <button onClick={() => { setSeasonFactor(1.0); setLoadFactor(0.6); setWearFactor(0.8); }} className="text-emerald-600 hover:underline font-medium">换新大修维保期</button>：设备运行平稳，调低备货</li>
            </ul>
          </div>
        </div>

        {/* Right Columns: Simulated dynamic outcomes */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Cost impact panel */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 text-emerald-600 mr-2" />
              AI 实物与资金占用双向波动预测 (Simulation Output)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">模拟下季预测备件总额</span>
                  <span className="text-xl font-bold text-slate-900 font-mono block mt-1">
                    ¥{Math.round(simulatedBudget).toLocaleString()}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">偏差均值</span>
                  <span className={`text-xs font-bold font-mono block mt-1 ${simulatedBudget > baselineBudget ? 'text-red-600' : 'text-emerald-600'}`}>
                    {simulatedBudget > baselineBudget ? '+' : ''}{(((simulatedBudget - baselineBudget) / baselineBudget) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">非计划临时停机概率</span>
                  <span className="text-xl font-bold text-slate-900 block mt-1">
                    {wearFactor > 1.4 ? '14.2% (风险上扬)' : '1.8% (极其安全)'}
                  </span>
                </div>
                <div className="text-right font-mono text-[10px] text-slate-500">
                  <span>WMS 响应度:</span>
                  <span className="font-bold text-emerald-600 block mt-1">即时 (0 秒)</span>
                </div>
              </div>
            </div>

            {/* Compare bars for parts */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-800">核心备件预测消耗对比 (基准 vs 模拟)</h3>
              
              {/* Heating tube */}
              <div className="space-y-1.5 p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">暖风机加热管 (Heating Element T80)</span>
                  <span className="font-mono text-slate-600">
                    基准: {baselineT80} 根 ➔ 模拟: <strong className="text-emerald-600">{simT80} 根</strong>
                  </span>
                </div>
                <div className="relative h-6 bg-slate-200 rounded overflow-hidden flex items-center">
                  <div className="h-full bg-slate-400 transition-all duration-300" style={{ width: `${Math.min(100, (baselineT80/60)*100)}%` }} title="基准"></div>
                  <div className="h-full bg-emerald-500 opacity-80 transition-all duration-300 absolute left-0 top-0" style={{ width: `${Math.min(100, (simT80/60)*100)}%` }} title="模拟"></div>
                  <span className="absolute right-3 text-[10px] font-mono text-slate-800 font-bold z-10">
                    变化量: {simT80 - baselineT80 >= 0 ? '+' : ''}{simT80 - baselineT80} 根
                  </span>
                </div>
              </div>

              {/* bearing */}
              <div className="space-y-1.5 p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">精密主轴轴承 (Precision Spindle Bearing)</span>
                  <span className="font-mono text-slate-600">
                    基准: {baselineBear} 套 ➔ 模拟: <strong className="text-emerald-600">{simBear} 套</strong>
                  </span>
                </div>
                <div className="relative h-6 bg-slate-200 rounded overflow-hidden flex items-center">
                  <div className="h-full bg-slate-400 transition-all duration-300" style={{ width: `${Math.min(100, (baselineBear/20)*100)}%` }} title="基准"></div>
                  <div className="h-full bg-emerald-500 opacity-80 transition-all duration-300 absolute left-0 top-0" style={{ width: `${Math.min(100, (simBear/20)*100)}%` }} title="模拟"></div>
                  <span className="absolute right-3 text-[10px] font-mono text-slate-800 font-bold z-10">
                    变化量: {simBear - baselineBear >= 0 ? '+' : ''}{simBear - baselineBear} 套
                  </span>
                </div>
              </div>

              {/* valve */}
              <div className="space-y-1.5 p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">液压伺服阀 (Servo Valve)</span>
                  <span className="font-mono text-slate-600">
                    基准: {baselineValve} 只 ➔ 模拟: <strong className="text-emerald-600">{simValve} 只</strong>
                  </span>
                </div>
                <div className="relative h-6 bg-slate-200 rounded overflow-hidden flex items-center">
                  <div className="h-full bg-slate-400 transition-all duration-300" style={{ width: `${Math.min(100, (baselineValve/10)*100)}%` }} title="基准"></div>
                  <div className="h-full bg-emerald-500 opacity-80 transition-all duration-300 absolute left-0 top-0" style={{ width: `${Math.min(100, (simValve/10)*100)}%` }} title="模拟"></div>
                  <span className="absolute right-3 text-[10px] font-mono text-slate-800 font-bold z-10">
                    变化量: {simValve - baselineValve >= 0 ? '+' : ''}{simValve - baselineValve} 只
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* AI Advisor Response panel */}
          <div className="p-6 bg-emerald-950 text-slate-100 rounded-2xl border border-emerald-800 flex items-start space-x-4">
            <Sparkles className="w-6 h-6 text-emerald-400 mt-0.5 flex-shrink-0 animate-pulse" />
            <div>
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block mb-1">
                AI COGNITIVE ADVISOR // 双生决策研判报告
              </span>
              <h3 className="text-md font-bold text-slate-100 font-display">
                双生状态下集团供应链与安全库存联动诊断
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mt-2">
                系统监测到模拟器滑块设置已更改。
                {seasonFactor > 1.6 && `【季节极寒特征启动】温控暖通大系统备件净需求预测调增了 ${Math.round((seasonFactor - 1.0) * 100)}%。已自动建议将订货节点提前 ${(seasonFactor*3).toFixed(0)} 天，以规避暴雪带来的物流履约延迟风险。`}
                {loadFactor > 1.4 && `【满轴赶单特征启动】高频切削轴承及传感器机械磨损加剧，AI 已重新匹配在途在单数量，并提高了刀片CNMG的安全警戒线至 140 盒，防止一车间断刀致停机损失。`}
                {wearFactor > 1.3 && `【重度老损期特征】各生产工艺段的老旧辅机备件磨损进入几何级上行，安全合理库存红线将自动调高，以财务资金占用多出 ¥${Math.round((simulatedBudget - baselineBudget)*0.4).toLocaleString()} 的适度冗余，换取降低 88% 的高昂非计划突发爆阀等核心险情。`}
                {seasonFactor <= 1.2 && loadFactor <= 1.2 && wearFactor <= 1.2 && `当前处于常规标准工业环境。WMS 物仓维持平稳的安全备用红线，资金周转状况良好，预计年均可为集团节省冗余存储费用达 14.5 万元。`}
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
