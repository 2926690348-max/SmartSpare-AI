/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SparePart, Equipment, ProcurementSuggestion, MaintenanceLog, ActiveAlert, UserRole } from './types';

export const USER_ROLES: UserRole[] = [
  {
    id: 'role-1',
    name: '李建国',
    title: '设备运维部主管 (Plant Maintenance Lead)',
    dept: '生产制造一厂',
    responsibilities: [
      '全面负责厂区设备可用性与故障抢修',
      '提报紧急备件申请、关联维修工单',
      '监控设备生命周期健康度与折旧损耗'
    ]
  },
  {
    id: 'role-2',
    name: '张华',
    title: '物资供应经理 (Procurement & Sourcing Manager)',
    dept: '集团供应链管理部',
    responsibilities: [
      '对接备件供应商、统筹大批量集中采购以降低议价成本',
      '审核AI自动生成的标准备件采购建议单',
      '控制备件交货期(Lead Time)与在途物流风险'
    ]
  },
  {
    id: 'role-3',
    name: '王雪丽',
    title: '库存财务总监 (Inventory & Cost Control Officer)',
    dept: '财务与计划控制部',
    responsibilities: [
      '监控备件库存资金占用率，确保财务健康度',
      '审核异常成本归集，追溯维修备件耗损归属',
      '制定年度备件采购预算与库存周转率红线指标'
    ]
  },
  {
    id: 'role-4',
    name: '陈明远',
    title: '数字化转型VP/副总经理 (VP of Digital Transformation)',
    dept: '数字化发展中心 / 总经办',
    responsibilities: [
      '评估AI备件预测平台的业务价值、ROI回收周期',
      '统筹ERP、WMS与MES系统的数据对接和组织变革',
      '监控非计划停机率(Unplanned Downtime)和精细化成本优化指标'
    ]
  }
];

export const INITIAL_SPARE_PARTS: SparePart[] = [
  {
    id: 'part-01',
    name: '暖风机加热管 (Heating Element T80)',
    category: '暖通温控类',
    spec: 'AC 380V, 15kW, 耐高温合金',
    basePrice: 1200,
    unit: '根',
    currentStock: 5,
    minSafetyStock: 15,
    leadTimeDays: 7,
    inTransitQty: 0,
    lastVendor: '华东电热器件厂'
  },
  {
    id: 'part-02',
    name: '精密主轴轴承 (Precision Spindle Bearing 7014)',
    category: '机械传动类',
    spec: 'P4级超精密角接触球轴承, 内径70mm',
    basePrice: 4800,
    unit: '套',
    currentStock: 2,
    minSafetyStock: 6,
    leadTimeDays: 14,
    inTransitQty: 2,
    lastVendor: 'NSK轴承代理商-锐能五金'
  },
  {
    id: 'part-03',
    name: '液压伺服阀 (Electro-Hydraulic Servo Valve)',
    category: '液压气动类',
    spec: 'D633型, 额定流量40L/min, 21MPa',
    basePrice: 16500,
    unit: '只',
    currentStock: 1,
    minSafetyStock: 3,
    leadTimeDays: 20,
    inTransitQty: 1,
    lastVendor: '博士力士乐授权分销商'
  },
  {
    id: 'part-04',
    name: '高密封性氟橡胶圈 (Viton O-Ring Kit)',
    category: '密封密封类',
    spec: '220mm * 5.7mm, 耐酸碱耐温250℃',
    basePrice: 85,
    unit: '盒',
    currentStock: 45,
    minSafetyStock: 30,
    leadTimeDays: 3,
    inTransitQty: 0,
    lastVendor: '圣戈班密封系统'
  },
  {
    id: 'part-05',
    name: '变频伺服电机 (Servo Drive Motor 2.2kW)',
    category: '电气控制类',
    spec: '3-Phase AC, 2000rpm, 10.5Nm, 带抱闸',
    basePrice: 7500,
    unit: '台',
    currentStock: 1,
    minSafetyStock: 2,
    leadTimeDays: 10,
    inTransitQty: 0,
    lastVendor: '安川电机中国总代理'
  },
  {
    id: 'part-06',
    name: '光电感应接近开关 (Photoelectric Proximity Sensor)',
    category: '电气控制类',
    spec: 'E3Z-D61 PNP, 检测距离100mm',
    basePrice: 210,
    unit: '个',
    currentStock: 8,
    minSafetyStock: 20,
    leadTimeDays: 5,
    inTransitQty: 10,
    lastVendor: '欧姆龙直营商'
  },
  {
    id: 'part-07',
    name: '硬质合金切削刀片 (Carbide Turning Inserts CNMG)',
    category: '刀具磨料类',
    spec: 'CNMG120408-PM, 涂层硬质合金',
    basePrice: 45,
    unit: '盒',
    currentStock: 120,
    minSafetyStock: 100,
    leadTimeDays: 3,
    inTransitQty: 0,
    lastVendor: '山特维克可乐满'
  }
];

export const INITIAL_EQUIPMENTS: Equipment[] = [
  {
    id: 'eq-01',
    name: '超精密五轴数控加工中心 (5-Axis CNC Machine)',
    code: 'EQ-CNC-001',
    dept: '加工一车间-精密切削段',
    status: 'normal',
    installDate: '2022-03-12',
    ageYears: 4.3,
    accumulateMaintenanceCount: 14,
    accumulateMaintenanceCost: 112000,
    futureMaintenanceCostEstimate: 28000,
    healthScore: 92,
    activeAlertsCount: 0
  },
  {
    id: 'eq-02',
    name: '全自动高压液压冲压机 (High-Pressure Hydraulic Press)',
    code: 'EQ-HYD-002',
    dept: '冲压分厂-拉伸工艺段',
    status: 'warning',
    installDate: '2019-08-20',
    ageYears: 6.9,
    accumulateMaintenanceCount: 28,
    accumulateMaintenanceCost: 245000,
    futureMaintenanceCostEstimate: 45000,
    healthScore: 74,
    activeAlertsCount: 1
  },
  {
    id: 'eq-03',
    name: '工业锅炉及暖风循环机组 (Industrial Boiler & Heating Unit)',
    code: 'EQ-BLR-003',
    dept: '公用工程部-动力供给车间',
    status: 'normal',
    installDate: '2021-11-05',
    ageYears: 4.7,
    accumulateMaintenanceCount: 18,
    accumulateMaintenanceCost: 89000,
    futureMaintenanceCostEstimate: 12000,
    healthScore: 88,
    activeAlertsCount: 0
  },
  {
    id: 'eq-04',
    name: '机器人涂装线一号烘干炉 (Robot Paint Oven 01)',
    code: 'EQ-OVN-004',
    dept: '涂装车间-固化保温段',
    status: 'critical',
    installDate: '2018-02-15',
    ageYears: 8.4,
    accumulateMaintenanceCount: 42,
    accumulateMaintenanceCost: 318000,
    futureMaintenanceCostEstimate: 85000,
    healthScore: 59,
    activeAlertsCount: 2
  },
  {
    id: 'eq-05',
    name: '螺杆式空气压缩机组 (Screw Air Compressor Group)',
    code: 'EQ-COM-005',
    dept: '公用工程部-气源供给车间',
    status: 'normal',
    installDate: '2023-05-18',
    ageYears: 3.2,
    accumulateMaintenanceCount: 6,
    accumulateMaintenanceCost: 34000,
    futureMaintenanceCostEstimate: 15000,
    healthScore: 95,
    activeAlertsCount: 0
  }
];

export const INITIAL_MAINTENANCE_LOGS: MaintenanceLog[] = [
  {
    id: 'log-001',
    equipmentId: 'eq-01',
    date: '2026-05-10',
    faultDescription: '主轴高速运转时产生高频啸叫，经检测轴承滚道磨损严重。',
    sparesUsed: [
      { partId: 'part-02', partName: '精密主轴轴承 (Precision Spindle Bearing 7014)', qty: 2, cost: 9600 }
    ],
    serviceCost: 2000,
    operatorName: '李建国',
    workOrderId: 'WO-20260510-02'
  },
  {
    id: 'log-002',
    equipmentId: 'eq-02',
    date: '2026-06-02',
    faultDescription: '冲压系统保压不稳，伺服主回路压力骤降。清洗滤芯后无改善，诊断为伺服阀卡涩磨损。',
    sparesUsed: [
      { partId: 'part-03', partName: '液压伺服阀 (Electro-Hydraulic Servo Valve)', qty: 1, cost: 16500 },
      { partId: 'part-04', partName: '高密封性氟橡胶圈 (Viton O-Ring Kit)', qty: 2, cost: 170 }
    ],
    serviceCost: 3500,
    operatorName: '陈伟平',
    workOrderId: 'WO-20260602-14'
  },
  {
    id: 'log-003',
    equipmentId: 'eq-04',
    date: '2026-06-25',
    faultDescription: '烘干炉中段区域温控报警，内部无法建立设定温度。经红外测温仪排查，一组电加热管断路烧损。',
    sparesUsed: [
      { partId: 'part-01', partName: '暖风机加热管 (Heating Element T80)', qty: 4, cost: 4800 }
    ],
    serviceCost: 1500,
    operatorName: '赵铁民',
    workOrderId: 'WO-20260625-08'
  },
  {
    id: 'log-004',
    equipmentId: 'eq-02',
    date: '2026-04-18',
    faultDescription: '液压管接头渗油，拆解清洗并更换密封圈。',
    sparesUsed: [
      { partId: 'part-04', partName: '高密封性氟橡胶圈 (Viton O-Ring Kit)', qty: 4, cost: 340 }
    ],
    serviceCost: 800,
    operatorName: '李建国',
    workOrderId: 'WO-20260418-05'
  },
  {
    id: 'log-005',
    equipmentId: 'eq-03',
    date: '2025-12-15',
    faultDescription: '冬季防寒试运行中，暖风炉辅助加热管断线。',
    sparesUsed: [
      { partId: 'part-01', partName: '暖风机加热管 (Heating Element T80)', qty: 5, cost: 6000 }
    ],
    serviceCost: 1200,
    operatorName: '王大勇',
    workOrderId: 'WO-20251215-11'
  }
];

export const INITIAL_ALERTS: ActiveAlert[] = [
  {
    id: 'alert-1',
    type: 'stock',
    severity: 'high',
    title: '关键备件库存低于红线',
    message: '暖风机加热管 (T80) 当前库存 5 根，已跌破安全库存水位(15根)。未来气温走低预计发生季节性高耗损。',
    date: '2026-07-13',
    solved: false,
    targetId: 'part-01'
  },
  {
    id: 'alert-2',
    type: 'device',
    severity: 'high',
    title: '一号烘干炉状态告警 (EQ-OVN-004)',
    message: '该设备已运行8.4年步入磨损老化期，上月耗损加热管与密封件共计7400元。AI预测未来半年维护成本激增40%，建议启动大修规划。',
    date: '2026-07-14',
    solved: false,
    targetId: 'eq-04'
  },
  {
    id: 'alert-3',
    type: 'cost',
    severity: 'medium',
    title: '拉伸冲压段备件成本溢出',
    message: '冲压二车间本月由于频繁更换液压高精密阀件，已耗用备件资金16.5万元，高出历史正常均值35%，可能存在油品污染或液压泵脉动超标。',
    date: '2026-07-12',
    solved: false,
    targetId: 'eq-02'
  }
];

// Product names for Deloitte Consulting Output
export const AI_PRODUCT_NAMES = [
  { name: 'Deloitte ApexSpares AI', tagline: '德勤智能备件领航决策平台', desc: '融汇工业预测模型与大语言模型(LLM)，打通ERP/WMS全价值链，实现设备精准预测性备件调度。' },
  { name: 'OptiSpare Core', tagline: '工业备件供需智链引擎', desc: '以工业互联网物联网(IoT)与维修工单流转为底座，通过主动预测抵御临时紧急采购，削减超量安全积压。' },
  { name: 'M-Predictor AI', tagline: '智维全生命周期备件资产统筹系统', desc: '专注于资产密集型企业(Asset-Intensive Enterprise)高价值关键核心部件的可靠性状态监测与协同。' },
  { name: 'ValueChain SpareAI', tagline: '精益制造备件全流程预测管理平台', desc: '全工单级成本归集归因，将粗放的工厂运维支出精准核算到设备单体、领用责任人及产线节点。' },
  { name: 'D-Insight SmartParts', tagline: '德勤精细化智备资产管理云', desc: '面向集团化制造产业集团，多生产园区、多级库存联动的敏捷供应链数字化大脑。' }
];

/**
 * Calculates predictive spare part demand dynamically based on parameters from the Simulator
 * Parameters:
 * - seasonFactor: 0.5 (summer) to 2.5 (winter freeze)
 * - loadFactor: 0.5 (low production load) to 2.0 (high load peak)
 * - wearFactor: 0.8 (brand new machinery) to 1.8 (aging machinery wear out)
 */
export function getDynamicForecast(
  seasonFactor: number,
  loadFactor: number,
  wearFactor: number
) {
  // We predict demand for the next 3 months (August, September, October 2026)
  return [
    {
      partId: 'part-01',
      partName: '暖风机加热管 (Heating Element T80)',
      category: '暖通温控类',
      unit: '根',
      price: 1200,
      months: [
        { month: '8月 (预测)', qty: Math.round(4 * seasonFactor * loadFactor) },
        { month: '9月 (预测)', qty: Math.round(8 * seasonFactor * loadFactor) },
        { month: '10月 (预测)', qty: Math.round(18 * seasonFactor * loadFactor) }
      ],
      reason: seasonFactor > 1.5 
        ? '进入气温转换寒冷期，烘干设备与取暖系统加热负荷升高，预计高频故障频发。' 
        : '常规生产加热管常态磨损规律。'
    },
    {
      partId: 'part-02',
      partName: '精密主轴轴承 (Spindle Bearing 7014)',
      category: '机械传动类',
      unit: '套',
      price: 4800,
      months: [
        { month: '8月 (预测)', qty: Math.round(2 * loadFactor * wearFactor) },
        { month: '9月 (预测)', qty: Math.round(3 * loadFactor * wearFactor) },
        { month: '10月 (预测)', qty: Math.round(2 * loadFactor * wearFactor) }
      ],
      reason: loadFactor > 1.3
        ? '精密五轴加工中心本季度排产量上涨30%，高频转速加速角接触轴承滚珠疲劳磨损。'
        : '轴承更换生命周期滚动演化模型规律预测。'
    },
    {
      partId: 'part-03',
      partName: '液压伺服阀 (Electro-Hydraulic Servo Valve)',
      category: '液压气动类',
      unit: '只',
      price: 16500,
      months: [
        { month: '8月 (预测)', qty: Math.round(1 * loadFactor * wearFactor) },
        { month: '9月 (预测)', qty: Math.round(1 * loadFactor * wearFactor) },
        { month: '10月 (预测)', qty: Math.round(2 * loadFactor * wearFactor) }
      ],
      reason: wearFactor > 1.4
        ? '拉伸冲压分厂液压设备进入大修保养周期，老旧液压管道杂质冲蚀伺服阀高精密阀芯。'
        : '中长期预防性计划维修标准替换消耗。'
    },
    {
      partId: 'part-04',
      partName: '高密封性氟橡胶圈 (Viton O-Ring Kit)',
      category: '密封密封类',
      unit: '盒',
      price: 85,
      months: [
        { month: '8月 (预测)', qty: Math.round(12 * loadFactor * wearFactor) },
        { month: '9月 (预测)', qty: Math.round(15 * loadFactor * wearFactor) },
        { month: '10月 (预测)', qty: Math.round(22 * loadFactor * wearFactor) }
      ],
      reason: '高消耗易损耗密封密封件，结合设备定期清洗维保路线自动触发。'
    },
    {
      partId: 'part-05',
      partName: '变频伺服电机 (Servo Drive Motor 2.2kW)',
      category: '电气控制类',
      unit: '台',
      price: 7500,
      months: [
        { month: '8月 (预测)', qty: Math.round(1 * loadFactor) },
        { month: '9月 (预测)', qty: Math.round(0 * loadFactor) },
        { month: '10月 (预测)', qty: Math.round(1 * loadFactor) }
      ],
      reason: '关键电气核心设备发生偶发性绝缘老化，根据配电网监控与运行温升AI反推诊断。'
    },
    {
      partId: 'part-06',
      partName: '光电感应接近开关 (Photoelectric Proximity Sensor)',
      category: '电气控制类',
      unit: '个',
      price: 210,
      months: [
        { month: '8月 (预测)', qty: Math.round(6 * loadFactor) },
        { month: '9月 (预测)', qty: Math.round(8 * loadFactor) },
        { month: '10月 (预测)', qty: Math.round(12 * loadFactor) }
      ],
      reason: '流水线传感器在满负荷运作中，受粉尘黏连及震动易失效，需常备冗余。'
    },
    {
      partId: 'part-07',
      partName: '硬质合金切削刀片 (Carbide Turning Inserts CNMG)',
      category: '刀具磨料类',
      unit: '盒',
      price: 45,
      months: [
        { month: '8月 (预测)', qty: Math.round(35 * loadFactor) },
        { month: '9月 (预测)', qty: Math.round(45 * loadFactor) },
        { month: '10月 (预测)', qty: Math.round(55 * loadFactor) }
      ],
      reason: '五轴数控工件切削的核心耗材，月均消耗量与金属切除体积(MRR)呈强正相关。'
    }
  ];
}

/**
 * Automatically computes standard procurement suggestion list based on forecasted requirements and stock status
 * Strategy:
 * Recommended Qty = Total Predicted Demand for 3 Months - Current Stock - In Transit Qty + Min Safety Stock
 */
export function generateProcurementSuggestions(
  forecastData: any[],
  parts: SparePart[]
): ProcurementSuggestion[] {
  return parts.map((part) => {
    const forecast = forecastData.find(f => f.partId === part.id);
    const threeMonthForecastTotal = forecast 
      ? forecast.months.reduce((sum: number, m: any) => sum + m.qty, 0)
      : part.minSafetyStock;
    
    // Suggestion logic: Need = Forecast - Stock - InTransit + Safety
    let recommendedQty = Math.max(0, threeMonthForecastTotal - part.currentStock - part.inTransitQty + part.minSafetyStock);
    
    // Round to reasonable batches (e.g. heating tubes standard box is 5, O-rings is 1, indexables is 10)
    let batch = 1;
    if (part.id === 'part-01') batch = 5;
    if (part.id === 'part-07') batch = 10;
    if (part.id === 'part-06') batch = 5;
    
    if (recommendedQty > 0) {
      recommendedQty = Math.ceil(recommendedQty / batch) * batch;
    }

    // Determine urgency
    let urgency: 'high' | 'medium' | 'low' = 'low';
    const currentPlusTransit = part.currentStock + part.inTransitQty;
    if (currentPlusTransit <= part.minSafetyStock * 0.4) {
      urgency = 'high';
    } else if (currentPlusTransit <= part.minSafetyStock) {
      urgency = 'medium';
    }

    // Recommended Purchase Date based on lead time (Lead time deducted from first predicted peak month)
    const orderDaysOffset = Math.max(2, 15 - part.leadTimeDays);
    const dateStr = `2026-07-${Math.min(28, 14 + orderDaysOffset)}`;

    return {
      id: `sug-${part.id}`,
      partId: part.id,
      partName: part.name,
      spec: part.spec,
      category: part.category,
      qty: recommendedQty,
      unit: part.unit,
      unitPrice: part.basePrice,
      totalAmount: recommendedQty * part.basePrice,
      recommendedVendor: part.lastVendor,
      urgency,
      recommendedDate: dateStr,
      predictedReason: recommendedQty > 0 
        ? `基于未来3个月预测消耗需求总量${threeMonthForecastTotal}${part.unit}，当前库存仅${part.currentStock}${part.unit}(红线为${part.minSafetyStock}${part.unit})，综合采购提前期(Lead Time)${part.leadTimeDays}天，建议在限期内组织采购。`
        : `当前可用总库存(${part.currentStock + part.inTransitQty}${part.unit})充沛，足以全面覆盖未来3个月预测总需求(${threeMonthForecastTotal}${part.unit})且不跌破安全水位，本周期免予补充采购。`,
      status: 'draft'
    };
  });
}
