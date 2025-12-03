import { Task, TaskStatus, TaskType } from './types';

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    timeSlot: '09:25 AM',
    title: '日新之会 (每日晨会)',
    description: '标准流程：数据准备 -> 问题复盘 (找根源) -> 形成改进项 (落地为王)。基于昨日表现驱动今日改进。',
    type: TaskType.AI_GENERATED_MEETING,
    status: TaskStatus.ACTIVE,
    aiGuidancePrompt: '如何在复盘问题时坚持“对事不对人”，引导团队查找流程漏洞而不是互相推诿？',
    subtasks: [
      { id: '1-1', label: '1.0 会前准备：通报昨日客诉、运营数据及关键问题', completed: false },
      { id: '1-2', label: '2.0 问题复盘：聚焦1个核心问题，分析根源 (Root Cause)', completed: false },
      { id: '1-3', label: '3.0 形成改进项：确认今日具体的改进动作并责任到人', completed: false },
    ]
  },
  {
    id: '2',
    timeSlot: '09:30 AM',
    title: '晨会检查 (专业之颜)',
    description: '依照“专业之颜”标准，在晨会前对全员进行仪容仪表复检（头发、工牌、双手等）。',
    type: TaskType.CHECKLIST,
    status: TaskStatus.LOCKED,
    aiGuidancePrompt: '如何用专业且不伤自尊的话术指出员工仪容仪表不合格（如指甲过长、妆容不达标）？',
    subtasks: [
      { id: '2-1', label: '列队检查：全员按规定站好，精神饱满', completed: false },
      { id: '2-2', label: '头部检查：男士无须/发不覆耳，女士淡妆/单麻花辫', completed: false },
      { id: '2-3', label: '工牌与着装：工牌佩戴左胸上方，纽扣扣好（除首粒），无污渍', completed: false },
      { id: '2-4', label: '重点查手：伸手翻转，指甲<1mm，无甲油/饰品(除婚戒)', completed: false },
      { id: '2-5', label: '确认整改：对不合格项（如“小李工牌歪了”）要求即刻整改并复查', completed: false },
    ]
  },
  {
    id: '3',
    timeSlot: '10:00 AM',
    title: '设备开启与调试',
    description: '按标准开启前厅运营设备，确保环境舒适、设备正常运行。',
    type: TaskType.CHECKLIST,
    status: TaskStatus.LOCKED,
    requiresPhotoEvidence: true,
    aiGuidancePrompt: '餐厅设备日常维护有哪些关键点？遇到收银机或网络故障时的应急预案是什么？',
    subtasks: [
      { id: '3-1', label: '开启前厅空调 (设定适宜温度)', completed: false },
      { id: '3-2', label: '开启备餐柜饮水机 (检查水量)', completed: false },
      { id: '3-3', label: '开启收银机/电脑 (确认系统联网)', completed: false },
      { id: '3-4', label: '开启全场灯光 (检查坏灯)', completed: false },
      { id: '3-5', label: '开启大屏/电视 (播放指定素材)', completed: false },
    ]
  },
  {
    id: '4',
    timeSlot: '11:15 AM',
    title: '午高峰准备',
    description: '全面检查门店环境、物料及设备状态，确保午市运营无障碍。',
    type: TaskType.CHECKLIST,
    status: TaskStatus.LOCKED,
    requiresPhotoEvidence: true,
    aiGuidancePrompt: '如何高效进行餐前检查，避免高峰期出现“缺东少西”的混乱？',
    subtasks: [
      { id: '4-1', label: '卫生间检查 (整洁、无异味、耗材充足)', completed: false },
      { id: '4-2', label: '物料准备检查 (餐具、纸巾、打包盒等)', completed: false },
      { id: '4-3', label: '摆台检查 (餐具摆放规范、整齐)', completed: false },
      { id: '4-4', label: '设备开启检查 (确认所有设备运行正常)', completed: false },
      { id: '4-5', label: '6S记录表检查 (确认已按时登记)', completed: false },
      { id: '4-6', label: '环境卫生检查 (地面、死角无垃圾)', completed: false },
      { id: '4-7', label: '餐桌抽屉检查 (清理杂物、补充物品)', completed: false },
    ]
  },
  {
    id: '5',
    timeSlot: '12:00 PM',
    title: '现场巡店',
    description: '午餐高峰期巡检，关注顾客体验与现场运营标准。',
    type: TaskType.CHECKLIST,
    status: TaskStatus.LOCKED,
    aiGuidancePrompt: '巡店时如何敏锐发现顾客的潜在需求？如何优雅地处理餐中突发客诉？',
    subtasks: [
      { id: '5-1', label: '餐中巡检 (关注上菜速度、菜品质量、员工状态)', completed: false },
      { id: '5-2', label: '处理客户诉求 (及时响应呼唤、处理突发客诉)', completed: false },
      { id: '5-3', label: '随机抽查 (抽查一桌顾客满意度、抽查员工SOP执行)', completed: false },
    ]
  },
  {
    id: '6',
    timeSlot: '02:30 PM',
    title: '午市闭市阶段',
    description: '午市运营结束后的收尾工作，确保环境恢复整洁。',
    type: TaskType.CHECKLIST,
    status: TaskStatus.LOCKED,
    aiGuidancePrompt: '高效撤台与摆台的标准动作是什么？如何检查卫生死角？',
    subtasks: [
      { id: '6-1', label: '撤台', completed: false },
      { id: '6-2', label: '摆台（非特殊情况）', completed: false },
      { id: '6-3', label: '餐尾检查', completed: false },
    ]
  },
  {
    id: '7',
    timeSlot: '05:00 PM',
    title: '晚高峰准备',
    description: '调整状态进入晚市，点亮门头，统一部署。',
    type: TaskType.CHECKLIST,
    status: TaskStatus.LOCKED,
    aiGuidancePrompt: '晚市与午市的顾客需求有何不同？如何通过班前会快速提振士气？',
    subtasks: [
      { id: '7-1', label: '开门头灯 (确保招牌与外立面灯光亮起)', completed: false },
      { id: '7-2', label: '开例会 (部署晚市重点、强调服务细节)', completed: false },
      { id: '7-3', label: '做餐前准备 (补齐物料、检查备货)', completed: false },
    ]
  },
  {
    id: '8',
    timeSlot: '07:30 PM',
    title: '现场巡店 (晚市)',
    description: '晚餐高峰期巡检，关注顾客体验与现场运营标准。',
    type: TaskType.CHECKLIST,
    status: TaskStatus.LOCKED,
    aiGuidancePrompt: '巡店时如何敏锐发现顾客的潜在需求？如何优雅地处理餐中突发客诉？',
    subtasks: [
      { id: '8-1', label: '餐中巡检 (关注上菜速度、菜品质量、员工状态)', completed: false },
      { id: '8-2', label: '处理客户诉求 (及时响应呼唤、处理突发客诉)', completed: false },
      { id: '8-3', label: '随机抽查 (抽查一桌顾客满意度、抽查员工SOP执行)', completed: false },
    ]
  },
  {
    id: '9',
    timeSlot: '09:00 PM',
    title: '晚市闭市阶段',
    description: '晚市运营结束后的收尾工作，确保环境恢复整洁。',
    type: TaskType.CHECKLIST,
    status: TaskStatus.LOCKED,
    aiGuidancePrompt: '闭店安全检查的重点有哪些（水电气关闸）？如何高效进行收档清洁？',
    subtasks: [
      { id: '9-1', label: '撤台与摆台', completed: false },
      { id: '9-2', label: '闭店卫生检查 (地面、厨余垃圾处理)', completed: false },
      { id: '9-3', label: '安全检查 (水、电、气关闭确认)', completed: false },
    ]
  },
  {
    id: '10',
    timeSlot: '09:30 PM',
    title: '结业报告与分析',
    description: '提交每日销售数据和运营问题。AI 将为明天进行分析。',
    type: TaskType.INPUT_REPORT,
    status: TaskStatus.LOCKED,
    aiGuidancePrompt: '如何撰写简洁有效的经理日志？',
    subtasks: [
      { id: '10-1', label: '录入净销售额', completed: false },
      { id: '10-2', label: '记录员工问题', completed: false },
      { id: '10-3', label: '提交维修申请', completed: false },
    ]
  }
];

export const MOCK_YESTERDAY_CONTEXT = "昨日销售额为 32,000 元，达成率98%。晚餐高峰期 B区发生客诉（上菜慢，超25分钟）。厨房反馈：打印机卡纸导致漏单。优秀表现：领位员小王安抚排队顾客很有效。";
