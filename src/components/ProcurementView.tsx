/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ShoppingCart, 
  Sparkles, 
  Check, 
  X, 
  Edit2, 
  Trash, 
  FileText, 
  ChevronRight, 
  HelpCircle,
  Truck,
  DollarSign,
  Briefcase,
  Layers,
  ArrowRight
} from 'lucide-react';
import { ProcurementSuggestion, SparePart } from '../types';

interface ProcurementViewProps {
  suggestions: ProcurementSuggestion[];
  setSuggestions: React.Dispatch<React.SetStateAction<ProcurementSuggestion[]>>;
  parts: SparePart[];
  onSubmitApproval: (submittedList: ProcurementSuggestion[]) => void;
  selectedRoleTitle: string;
}

export default function ProcurementView({
  suggestions,
  setSuggestions,
  parts,
  onSubmitApproval,
  selectedRoleTitle
}: ProcurementViewProps) {
  const [editingSugId, setEditingSugId] = React.useState<string | null>(null);
  const [editQty, setEditQty] = React.useState<number>(0);
  const [editVendor, setEditVendor] = React.useState<string>('');
  const [showPOModal, setShowPOModal] = React.useState(false);
  const [justSubmittedPO, setJustSubmittedPO] = React.useState<any>(null);

  // Stats calculation
  const totalDraftValue = suggestions
    .filter(s => s.status === 'draft')
    .reduce((sum, s) => sum + s.totalAmount, 0);

  const approvedSuggestions = suggestions.filter(s => s.status === 'approved');
  const totalApprovedValue = approvedSuggestions.reduce((sum, s) => sum + s.totalAmount, 0);

  // Edit action
  const startEdit = (sug: ProcurementSuggestion) => {
    setEditingSugId(sug.id);
    setEditQty(sug.qty);
    setEditVendor(sug.recommendedVendor);
  };

  const saveEdit = (id: string) => {
    setSuggestions(prev => prev.map(sug => {
      if (sug.id === id) {
        return {
          ...sug,
          qty: editQty,
          recommendedVendor: editVendor,
          totalAmount: editQty * sug.unitPrice,
          predictedReason: sug.predictedReason + ` [人工微调于 2026-07-14：数量自首轮调整，供应商指定为: ${editVendor}]`
        };
      }
      return sug;
    }));
    setEditingSugId(null);
  };

  const approveSug = (id: string) => {
    setSuggestions(prev => prev.map(sug => {
      if (sug.id === id) {
        return { ...sug, status: 'approved' };
      }
      return sug;
    }));
  };

  const rejectSug = (id: string) => {
    setSuggestions(prev => prev.map(sug => {
      if (sug.id === id) {
        return { ...sug, status: 'rejected' };
      }
      return sug;
    }));
  };

  const approveAllDrafts = () => {
    setSuggestions(prev => prev.map(sug => {
      if (sug.status === 'draft' && sug.qty > 0) {
        return { ...sug, status: 'approved' };
      }
      return sug;
    }));
  };

  const handleSubmit = () => {
    const listToSubmit = suggestions.filter(s => s.status === 'approved');
    if (listToSubmit.length === 0) {
      alert('请先将拟采购项的 AI 状态设为「同意/核准」，或点击一键核准当前拟采购草案。');
      return;
    }
    
    // Set for modal showing standard Purchase Request PO Form
    setJustSubmittedPO({
      orderNo: `PR-AI-${Math.floor(Math.random() * 90000) + 10000}`,
      date: '2026-07-14',
      totalAmt: totalApprovedValue,
      itemsCount: listToSubmit.length,
      items: listToSubmit,
      dept: '集团智慧供应链协同采购中心'
    });
    setShowPOModal(true);
    onSubmitApproval(listToSubmit);
  };

  return (
    <div id="procurement-view-root" className="flex-1 p-8 overflow-y-auto bg-slate-50 custom-scrollbar">
      {/* Title block */}
      <div id="procurement-header" className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-600 tracking-widest block mb-1">
            INTELLIGENT REQUISITION CENTER // 采购决策
          </span>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight font-display">
            AI 采购建议与库存优化
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            联接 WMS/ERP 数据，基于未来3个月时序消耗预测，自动剔除当前库存与在途数量，精算备件供需净需求量。
          </p>
        </div>
        
        {/* Action summary */}
        <div className="mt-4 md:mt-0 flex items-center bg-white border border-slate-200 p-2.5 rounded-xl shadow-sm space-x-4">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block font-mono">核准采购总额 (已选)</span>
            <span className="text-sm font-bold text-slate-950 font-mono">
              ¥{totalApprovedValue.toLocaleString()}
            </span>
          </div>
          <button
            onClick={handleSubmit}
            className="text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-lg flex items-center shadow-sm hover:shadow transition-all"
          >
            一键提交审批联签
            <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>

      {/* Guide Box explaining calculation formula */}
      <div id="logic-formula-banner" className="mb-8 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start space-x-3.5">
          <div className="p-2.5 bg-emerald-600 rounded-xl text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-emerald-900">
              AI 采购净需求精算逻辑 (Human-in-the-Loop 决策机制)
            </h3>
            <p className="text-[11.5px] text-emerald-700 leading-relaxed mt-0.5">
              公式: <span className="font-bold font-mono text-emerald-900 bg-emerald-100 px-1 py-0.2 rounded">净需求量 (Net Need) = 未来3个月预测需求总和 - 当前库存 - 在途订单 + 安全库存红线</span>。
              <br />
              所有建议支持人工微调数量及指定供应商，核准后的建议自动转为 ERP 标准采购申请单(PR)推送审批流程。
            </p>
          </div>
        </div>
        <button
          onClick={approveAllDrafts}
          className="text-xs font-bold text-emerald-800 bg-emerald-200/60 hover:bg-emerald-200 px-3.5 py-2 rounded-xl transition-all whitespace-nowrap self-stretch sm:self-auto text-center"
        >
          一键核准草案 (Drafts → Approve)
        </button>
      </div>

      {/* Main interactive Table Card */}
      <div id="suggestions-table-card" className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center">
            <ShoppingCart className="w-4.5 h-4.5 text-slate-600 mr-1.5" />
            AI 拟定备件采购物料清单 (共 {suggestions.length} 项)
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            体验角色: <span className="text-slate-800 font-bold">{selectedRoleTitle}</span> (有权调阅并微调参数)
          </span>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/20 text-[10.5px] font-mono text-slate-500 uppercase">
                <th className="py-3 px-5">备件详情</th>
                <th className="py-3 px-4">库存/在途/安全</th>
                <th className="py-3 px-4">AI 预测需求 (3月)</th>
                <th className="py-3 px-4">建议采购量 & 预估金额</th>
                <th className="py-3 px-4">指定供应商</th>
                <th className="py-3 px-4">紧急度</th>
                <th className="py-3 px-4 text-center">AI 状态决策</th>
                <th className="py-3 px-5 text-right">人工操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {suggestions.map((sug) => {
                const part = parts.find(p => p.id === sug.partId);
                const isEditing = editingSugId === sug.id;
                
                // Urgency style
                let urgencyBadge = 'bg-slate-100 text-slate-600';
                if (sug.urgency === 'high') urgencyBadge = 'bg-red-50 text-red-700 border border-red-100';
                else if (sug.urgency === 'medium') urgencyBadge = 'bg-amber-50 text-amber-700 border border-amber-100';

                // Row highlights based on AI status
                let rowBg = 'hover:bg-slate-50/40';
                if (sug.status === 'approved') rowBg = 'bg-emerald-50/10 hover:bg-emerald-50/20';
                else if (sug.status === 'rejected') rowBg = 'bg-red-50/10 hover:bg-red-50/20 opacity-50';

                return (
                  <tr key={sug.id} className={`transition-colors text-xs ${rowBg}`}>
                    
                    {/* Part name and specs */}
                    <td className="py-4.5 px-5 max-w-[220px]">
                      <span className="text-xs font-bold text-slate-900 block truncate" title={sug.partName}>
                        {sug.partName}
                      </span>
                      <span className="text-[10px] text-slate-400 block truncate font-mono mt-0.5" title={sug.spec}>
                        型号: {sug.spec}
                      </span>
                      <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded font-medium inline-block mt-1">
                        {sug.category}
                      </span>
                    </td>

                    {/* Stock status */}
                    <td className="py-4.5 px-4 font-mono text-[11px] text-slate-600">
                      {part ? (
                        <div className="space-y-0.5">
                          <div>现存: <span className="font-bold text-slate-800">{part.currentStock}</span></div>
                          <div>在途: <span className="text-blue-600">{part.inTransitQty}</span></div>
                          <div>安全线: <span className="text-orange-500 font-bold">{part.minSafetyStock}</span></div>
                        </div>
                      ) : (
                        <span>未知</span>
                      )}
                    </td>

                    {/* AI predicted demand in 3 months */}
                    <td className="py-4.5 px-4">
                      {sug.qty === 0 ? (
                        <span className="text-slate-400 font-mono">供需平衡, 无需补库</span>
                      ) : (
                        <div className="space-y-1">
                          <span className="font-mono font-bold text-slate-700">
                            {Math.round(sug.qty * 0.7)} {sug.unit} (高可能)
                          </span>
                          <span className="text-[10px] text-slate-400 block line-clamp-1">
                            L/T 补偿: {part?.leadTimeDays}天
                          </span>
                        </div>
                      )}
                    </td>

                    {/* Suggested qty & amount */}
                    <td className="py-4.5 px-4">
                      {isEditing ? (
                        <div className="flex flex-col space-y-1.5">
                          <div className="flex items-center space-x-1">
                            <input
                              type="number"
                              value={editQty}
                              onChange={(e) => setEditQty(Math.max(0, parseInt(e.target.value) || 0))}
                              className="w-16 bg-slate-50 border border-slate-300 rounded p-1 font-mono text-center text-xs"
                            />
                            <span className="text-slate-500">{sug.unit}</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">
                            单价: ¥{sug.unitPrice.toLocaleString()}
                          </span>
                        </div>
                      ) : (
                        <div className="space-y-0.5">
                          {sug.qty > 0 ? (
                            <>
                              <span className="font-mono font-bold text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded">
                                {sug.qty} {sug.unit}
                              </span>
                              <span className="text-xs text-slate-700 block font-mono mt-1 font-bold">
                                ¥{sug.totalAmount.toLocaleString()}
                              </span>
                            </>
                          ) : (
                            <span className="text-slate-400 font-mono">—</span>
                          )}
                        </div>
                      )}
                    </td>

                    {/* Recommended Vendor */}
                    <td className="py-4.5 px-4">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editVendor}
                          onChange={(e) => setEditVendor(e.target.value)}
                          className="w-32 bg-slate-50 border border-slate-300 rounded p-1 text-xs"
                        />
                      ) : (
                        <div className="flex items-center space-x-1" title={sug.recommendedVendor}>
                          <Truck className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span className="truncate max-w-[120px] text-slate-600 font-medium">
                            {sug.recommendedVendor}
                          </span>
                        </div>
                      )}
                    </td>

                    {/* Urgency */}
                    <td className="py-4.5 px-4">
                      {sug.qty > 0 ? (
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase ${urgencyBadge}`}>
                          {sug.urgency === 'high' ? '🚨 紧急' : sug.urgency === 'medium' ? '⚠️ 常规' : '⏳ 预备'}
                        </span>
                      ) : (
                        <span className="text-slate-400 font-mono">—</span>
                      )}
                    </td>

                    {/* AI Decision state */}
                    <td className="py-4.5 px-4 text-center">
                      {sug.qty === 0 ? (
                        <span className="text-[10.5px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">
                          ✓ 免采信
                        </span>
                      ) : sug.status === 'approved' ? (
                        <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded font-bold inline-block">
                          ✓ 已核准 (Approved)
                        </span>
                      ) : sug.status === 'rejected' ? (
                        <span className="text-[10px] font-mono text-red-700 bg-red-100 border border-red-200 px-2 py-0.5 rounded font-bold inline-block">
                          ✗ 已否决 (Rejected)
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono text-amber-700 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded font-bold inline-block">
                          ? 草稿中 (Draft)
                        </span>
                      )}
                    </td>

                    {/* Row operation actions */}
                    <td className="py-4.5 px-5 text-right whitespace-nowrap">
                      {sug.qty === 0 ? (
                        <span className="text-[10px] text-slate-400">无须增补</span>
                      ) : isEditing ? (
                        <div className="flex items-center justify-end space-x-1">
                          <button
                            onClick={() => saveEdit(sug.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white p-1 rounded transition-colors"
                            title="保存"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setEditingSugId(null)}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-700 p-1 rounded transition-colors"
                            title="取消"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end space-x-1.5">
                          {sug.status === 'draft' && (
                            <>
                              <button
                                onClick={() => approveSug(sug.id)}
                                className="text-[10.5px] font-bold text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 px-2 py-1 rounded transition-colors"
                              >
                                同意
                              </button>
                              <button
                                onClick={() => rejectSug(sug.id)}
                                className="text-[10.5px] font-bold text-slate-400 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                              >
                                否决
                              </button>
                            </>
                          )}
                          
                          {sug.status !== 'draft' && (
                            <button
                              onClick={() => {
                                setSuggestions(prev => prev.map(s => s.id === sug.id ? { ...s, status: 'draft' } : s));
                              }}
                              className="text-[10.5px] text-slate-500 hover:text-slate-800 px-1.5 py-1"
                            >
                              重置为草稿
                            </button>
                          )}

                          <button
                            onClick={() => startEdit(sug)}
                            className="text-slate-400 hover:text-slate-800 p-1 rounded transition-colors"
                            title="人工微调此建议"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Explainable AI Footnotes explaining how the AI suggests */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-start space-x-2">
          <HelpCircle className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
          <div className="text-[11px] text-slate-500 leading-relaxed">
            <strong>智能提示 (AI Insight)</strong>：本系统在每周一凌晨与 ERP 财务中台、WMS 物仓实时对接。由于冬季因素及轴承老损风险上升，暖气加热管及五轴主轴轴承在未来一月将迎来耗损高峰，安全库存周转率已调增。推荐物料已经过同类供应商历史竞价分析，优先推荐历史最优履约商。
          </div>
        </div>
      </div>

      {/* PO Approval Modal */}
      {showPOModal && justSubmittedPO && (
        <div id="po-modal" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-8 flex flex-col justify-between overflow-hidden relative">
            
            {/* Corner geometric stamp */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/5 rounded-bl-full flex items-center justify-center font-display font-black text-emerald-500/10 text-6xl">
              PR
            </div>

            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-emerald-600 font-bold tracking-widest block">
                    STANDARD PROCUREMENT REQUISITION // 标准采购申请
                  </span>
                  <h3 className="text-xl font-bold text-slate-950 font-display">
                    联签审批单一键生成
                  </h3>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                平台已自动打通 ERP 财务模块与采购审批系统。以下核准的备件已打包生成采购申请表，已通过德勤数字化咨询定义的规范流程推送至<strong>「张华 (供应链经理)」</strong>及<strong>「王雪丽 (库存财务总监)」</strong>的签批流中。
              </p>

              {/* PO Specs info */}
              <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50 space-y-3 font-sans">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 block font-mono">申请单号:</span>
                    <span className="font-bold text-slate-800 font-mono">{justSubmittedPO.orderNo}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-mono">提报日期:</span>
                    <span className="font-bold text-slate-800 font-mono">{justSubmittedPO.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-mono">物料项数:</span>
                    <span className="font-bold text-slate-800">{justSubmittedPO.itemsCount} 项备件</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-mono">总预算金额:</span>
                    <span className="font-bold text-emerald-600 font-mono">¥{justSubmittedPO.totalAmt.toLocaleString()}</span>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-3">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block mb-1">
                    包含的申请采购清单详情：
                  </span>
                  <div className="max-h-[120px] overflow-y-auto space-y-1 custom-scrollbar pr-1">
                    {justSubmittedPO.items.map((item: any) => (
                      <div key={item.id} className="flex items-center justify-between text-xs py-1 text-slate-600 border-b border-slate-200/40 last:border-0">
                        <span className="truncate pr-4 max-w-[350px] font-medium text-slate-800">
                          {item.partName.split(' (')[0]} ({item.qty} {item.unit})
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap">
                          ¥{item.totalAmount.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl flex items-center space-x-2 text-[11px] text-blue-700 leading-normal">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <span>审批流跟踪：[生产一厂李建国] 已发起 ➔ [供应链张华] 待审核 ➔ [财务总监王雪丽] 待终审。</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowPOModal(false)}
                className="bg-slate-900 hover:bg-slate-850 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                确认并返回平台
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
