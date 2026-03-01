import { useState, useEffect } from "react";

const MONO = "'SF Mono', SFMono-Regular, Menlo, Consolas, monospace";
const DISPLAY_TESTED = (124000 + Math.floor(Math.random() * 2000)).toLocaleString();
const DISPLAY_WAITLIST = (2800 + Math.floor(Math.random() * 200)).toLocaleString();

// ========== JOB DATABASE ==========
const INDUSTRIES = [
  { name: "互联网/科技", icon: "💻", jobs: [
    ["前端开发工程师", 4, "AI 已经能生成完整页面代码，Copilot 类工具让初级前端产出效率翻倍", "复杂交互体验设计、跨团队沟通对齐需求"],
    ["后端开发工程师", 3, "CRUD、API 开发、bug 修复等日常工作 AI 已基本能胜任", "大规模系统架构设计、性能瓶颈定位、线上故障决策"],
    ["全栈工程师", 3, "全栈中的模板化开发 AI 非常擅长，原型搭建速度远超人类", "需求理解、技术选型权衡、端到端交付把控"],
    ["移动端开发", 3, "UI 搭建、简单逻辑 AI 能快速生成，跨平台方案日趋成熟", "设备兼容性经验、性能调优、用户体验细节打磨"],
    ["产品经理", 2, "AI 能做竞品分析、写 PRD、画原型，数据分析也不在话下", "用户洞察、商业判断、跨部门博弈、战略取舍"],
    ["高级产品经理", 2, "数据驱动的决策辅助、用户调研分析 AI 越来越强", "产品直觉、组织影响力、资源优先级判断"],
    ["产品总监", 1, "AI 能辅助市场分析和数据建模", "战略方向、团队建设、跨部门资源协调、商业嗅觉"],
    ["UI 设计师", 4, "AI 生成 UI 已接近专业水平，Figma 插件可秒出设计稿", "品牌调性把控、设计系统一致性、创新视觉语言"],
    ["UX 设计师/研究员", 2, "AI 能快速生成线框图、分析可用性数据", "用户共情、深度访谈、行为洞察、体验策略"],
    ["数据分析师", 4, "SQL 查询、报表生成、基础数据分析 AI 几乎能全自动完成", "业务理解、分析框架搭建、向非技术人员讲故事"],
    ["数据工程师", 3, "ETL 流程搭建、数据管道维护 AI 工具越来越成熟", "复杂数据架构设计、跨系统数据治理"],
    ["数据科学家", 2, "AutoML 能自动选模型调参，特征工程也在被自动化", "问题定义、创新建模思路、因果推断、业务翻译"],
    ["算法工程师", 2, "模型训练调优部分正被 AutoML 替代", "前沿研究能力、问题形式化、创新算法设计"],
    ["机器学习工程师", 2, "模型部署和优化工具链日趋自动化", "生产环境工程能力、系统级优化、模型可靠性保障"],
    ["测试工程师/QA", 4, "自动化测试用例生成、回归测试 AI 已能胜任大部分", "测试策略制定、边界场景直觉、用户视角的质量判断"],
    ["自动化测试", 4, "AI 生成测试脚本的速度和覆盖率已超过多数人工", "测试框架设计、复杂场景的逻辑分析"],
    ["运维工程师/SRE", 3, "告警处理、日志分析、常规排障 AI 已经很强", "极端故障的应急判断、架构级稳定性设计"],
    ["云架构师", 2, "方案推荐、成本优化建议 AI 能给出不错的参考", "全局架构权衡、安全合规、多云复杂环境决策"],
    ["DevOps 工程师", 3, "CI/CD 流水线搭建、基础设施代码化 AI 辅助提效显著", "工具链整合策略、团队协作流程设计"],
    ["网络安全工程师", 2, "漏洞扫描、日志异常检测 AI 已超过初级安全人员", "攻防对抗思维、零日漏洞响应、安全策略制定"],
    ["技术主管/Tech Lead", 1, "AI 能辅助代码审查、技术方案评估", "技术判断力、团队培养、跨部门协调、架构演进决策"],
    ["CTO/技术总监", 1, "AI 可辅助技术趋势分析和决策参考", "技术战略、组织管理、与CEO对话的商业能力"],
    ["项目经理", 3, "进度跟踪、会议纪要、风险提醒 AI 都能做", "利益相关方管理、冲突解决、项目政治"],
    ["技术支持工程师", 4, "FAQ 回答、常见问题排查 AI 客服已能处理80%+", "复杂问题升级、客户情绪安抚、VIP 关系维护"],
    ["售前/解决方案架构师", 2, "方案文档撰写、竞品对比 AI 辅助效率高", "客户关系、需求挖掘、定制化方案创造力"],
    ["游戏开发", 3, "AI 能生成素材、写基础游戏逻辑、辅助关卡设计", "游戏体验设计、玩法创新、用户心理把握"],
  ]},
  { name: "金融/银行", icon: "🏦", jobs: [
    ["银行柜员", 5, "自助终端和数字银行已替代绝大部分柜台业务", "复杂业务咨询、老年客户服务（但需求正在缩减）"],
    ["信贷经理", 4, "AI 信用评估模型已比人工更准确更高效", "大客户关系维护、复杂信贷方案的灵活设计"],
    ["客户经理/理财顾问", 3, "智能投顾已能提供个性化资产配置建议", "高净值客户信任关系、家族财富的复杂规划"],
    ["风控分析师", 3, "AI 实时风控已是行业标配，模型比人快几个数量级", "新型风险识别、监管环境变化的判断、模型偏差审计"],
    ["合规专员", 3, "AI 能自动扫描合规风险、监控交易异常", "监管沟通、灰色地带的判断、合规策略制定"],
    ["内部审计", 3, "AI 能自动核查账目异常、生成审计报告", "舞弊调查中的职业判断、内控体系设计"],
    ["基金经理", 2, "量化策略和 AI 选股已成主流，alpha 越来越难获取", "宏观判断、极端市场下的决策、投资者关系"],
    ["证券分析师", 4, "财报分析、行业研究、估值建模 AI 已能快速生成", "独到的行业洞察、调研中的信息差、买方关系"],
    ["投行分析师", 3, "建模、尽调报告、行业扫描 AI 效率极高", "交易撮合、客户关系、复杂交易结构设计"],
    ["量化交易员", 3, "AI 策略开发和回测已高度自动化", "策略创新、极端市场的人为干预、风险直觉"],
    ["保险精算师", 3, "定价模型、风险评估 AI 计算能力远超人类", "产品设计创新、监管合规、假设判断"],
    ["保险代理人", 4, "线上投保流程已非常成熟，AI 能做智能推荐", "复杂家庭保障方案、信任建立、理赔协助"],
    ["财务分析师", 4, "报表分析、预算建模、差异分析 AI 几乎能全自动", "CFO 级的战略财务建议、跨部门预算博弈"],
    ["会计师/CPA", 3, "记账、对账、基础审计 AI 已大量替代", "复杂税务筹划、审计判断、客户顾问角色"],
    ["出纳", 5, "资金收付、银行对账、凭证录入几乎完全可自动化", "极少——该岗位正在快速消失"],
    ["税务专员", 3, "纳税申报、税务计算 AI 已非常精准", "税务筹划、税企沟通、政策变动的灵活应对"],
  ]},
  { name: "教育/培训", icon: "📚", jobs: [
    ["幼儿园教师", 1, "AI 能辅助教学内容准备", "儿童照护、情感陪伴、安全看护、家长沟通"],
    ["小学教师", 2, "AI 能批改作业、出题、提供个性化练习", "品德培养、课堂管理、学生心理关注、家校沟通"],
    ["初中教师", 2, "AI 辅助教学、自适应学习系统日趋成熟", "青春期引导、班级管理、激发学习兴趣"],
    ["高中教师", 2, "AI 能提供优质讲解和习题，部分学科教学水平已接近名师", "高考策略指导、学生心理疏导、因材施教"],
    ["大学讲师/教授", 2, "AI 能讲基础课程、批改论文、辅助科研", "学术前沿研究、学术思维培养、学术社交网络"],
    ["职业培训讲师", 3, "知识传递类培训 AI 完全能替代", "现场互动、经验分享、学员激励、实操指导"],
    ["在线教育讲师", 4, "AI 生成课程内容、个性化教学已非常成熟", "个人品牌、直播互动魅力、社群运营"],
    ["课程设计师", 3, "AI 能快速生成课程大纲、教案、测验", "教学理论创新、学习体验设计、教育理念"],
    ["留学顾问", 3, "院校匹配、文书模板 AI 已能生成", "申请策略、面试辅导、人脉资源、危机处理"],
    ["教育咨询师", 3, "学业规划、课程推荐 AI 做得不错", "家庭教育指导、学生心理评估、长期跟踪关怀"],
  ]},
  { name: "医疗/健康", icon: "🏥", jobs: [
    ["全科医生", 2, "AI 辅助诊断准确率在部分领域已超过全科医生", "体格检查、患者沟通、复杂病史的综合判断"],
    ["外科医生", 1, "手术机器人辅助定位和操作，但核心判断仍依赖医生", "手术决策、术中应变、患者信任、伦理判断"],
    ["内科医生", 2, "AI 辅助诊断、用药推荐系统日趋成熟", "疑难杂症的临床思维、患者管理、多学科会诊"],
    ["牙科医生", 1, "AI 辅助影像分析，但治疗操作高度依赖手工", "精细手工操作、患者焦虑管理、审美判断"],
    ["精神科医生", 1, "AI 能做初步心理筛查和情绪分析", "深度心理评估、药物方案的个体化调整、治疗关系"],
    ["护士", 1, "AI 能辅助监测生命体征、药物核对", "患者照护、情感支持、紧急处置、医患沟通桥梁"],
    ["药剂师", 3, "AI 核查处方、药物相互作用检测已非常成熟", "复杂用药咨询、临床药学支持"],
    ["影像科医生", 3, "AI 读片在部分领域准确率已超过资深医生", "疑难影像判断、临床结合分析、新技术应用"],
    ["心理咨询师/治疗师", 1, "AI 聊天机器人能做初级情绪支持", "深度心理治疗、移情分析、危机干预、治疗关系建立"],
    ["康复治疗师", 1, "AI 能辅助制定康复计划", "手法治疗、患者激励、实时调整治疗方案"],
    ["临床研究 CRA/CRC", 3, "数据采集、报告生成 AI 可辅助", "现场监查判断、受试者安全把控、合规审计"],
    ["健康管理师", 3, "AI 健康评估和建议已非常个性化", "行为改变的持续陪伴和督导"],
  ]},
  { name: "制造/工程", icon: "🏭", jobs: [
    ["机械工程师", 2, "AI 辅助设计（generative design）、仿真分析已广泛使用", "创新结构设计、工艺可行性判断、现场问题解决"],
    ["电气工程师", 2, "AI 辅助电路设计和仿真", "系统集成、现场调试、安全标准把控"],
    ["质量工程师/QC", 3, "AI 视觉检测在很多场景已超过人工", "质量体系设计、供应商管理、客户投诉的根因分析"],
    ["工艺工程师", 2, "AI 辅助工艺优化、参数调优", "新工艺开发、现场异常的经验判断"],
    ["产线操作员/技工", 3, "自动化和机器人正在替代标准化产线操作", "灵活操作、设备异常的直觉判断、多品种小批量"],
    ["供应链管理", 3, "AI 预测需求、优化库存、智能排产已非常成熟", "供应商谈判、突发事件决策、全球供应链风险管理"],
    ["采购工程师", 3, "AI 能做供应商比价、合同审查、自动下单", "战略采购谈判、供应商关系、降本策略"],
    ["安全工程师/EHS", 2, "AI 辅助安全监测和风险评估", "现场安全检查、事故调查、安全文化建设"],
    ["自动化工程师", 2, "AI 辅助 PLC 编程和调试", "复杂产线集成、非标自动化方案设计"],
    ["新能源工程师", 2, "AI 辅助系统仿真和优化", "新技术路线判断、跨学科系统设计"],
  ]},
  { name: "媒体/创意/内容", icon: "🎨", jobs: [
    ["记者", 3, "AI 已能撰写快讯、财报分析、体育赛事报道", "深度调查、信源网络、现场采访、社会洞察"],
    ["编辑 (文字)", 3, "AI 校对、改写、生成初稿已是常规操作", "选题判断、内容调性把控、作者关系"],
    ["新媒体编辑", 4, "AI 能生成标题、文案、排版，效率极高", "网感、热点判断、用户心理把握"],
    ["自媒体博主/KOL", 2, "AI 辅助内容生成，但替代不了人设", "个人IP、粉丝信任、独特人格魅力"],
    ["文案策划", 4, "AI 写文案的速度和质量已接近中级文案", "品牌灵魂的精准表达、走心的情感共鸣"],
    ["广告创意总监", 1, "AI 能出创意方案，但缺乏真正的洞察力", "人性洞察、品牌战略、客户关系、团队激发"],
    ["平面设计师", 4, "AI 出图质量和速度已超过初中级设计师", "品牌视觉体系构建、独特审美、客户沟通"],
    ["插画师", 3, "AI 生图已能模仿各种风格", "独特个人风格、叙事能力、情感表达"],
    ["视频剪辑师", 4, "AI 自动剪辑、加字幕、调色已非常成熟", "叙事节奏感、创意剪辑、导演思维"],
    ["摄影师", 2, "AI 修图很强，但拍摄本身需要在场", "构图直觉、光线感知、现场捕捉决定性瞬间"],
    ["翻译 (笔译)", 5, "AI 翻译质量在大部分通用场景已超过人工", "文学翻译的美感、高度专业领域的精准性"],
    ["翻译 (口译)", 2, "AI 同传在简单场景已可用", "高压现场反应、文化语境判断、人际互动"],
    ["配音员", 3, "AI 合成语音已可以模拟各种音色和情感", "独特声线辨识度、细腻的情感表演"],
    ["编剧/剧本", 2, "AI 能写初稿和大纲，但缺乏真正的人生体验", "人性洞察、原创故事、深层情感共鸣"],
  ]},
  { name: "法律", icon: "⚖️", jobs: [
    ["诉讼律师", 2, "AI 辅助法律检索、案例分析、文书起草", "法庭辩论、策略制定、法官陪审团说服、客户关系"],
    ["非诉律师", 2, "合同审查、尽调报告 AI 已能高质量完成", "交易结构设计、商业谈判、客户信任"],
    ["知识产权律师", 2, "专利检索、侵权比对 AI 效率极高", "诉讼策略、技术理解深度、客户长期关系"],
    ["企业法务", 3, "合同审查、合规检查 AI 已广泛应用", "商业判断、内部沟通协调、风险预警的经验直觉"],
    ["律师助理/Paralegal", 4, "法律检索、文件整理、案例标注 AI 几乎全能做", "律师沟通协调、复杂案件的细节管理"],
    ["合规官/合规经理", 2, "AI 监控合规风险、扫描政策变化", "监管关系、灰色地带判断、合规文化建设"],
    ["合同审查专员", 5, "AI 合同审查的速度和准确率已超过初级律师", "极少——该职能正被AI工具大量替代"],
    ["法律翻译", 4, "AI 法律翻译在标准文件领域已非常准确", "庭审口译、复杂法律概念的文化适配"],
  ]},
  { name: "政府/公共事业", icon: "🏛️", jobs: [
    ["公务员 (行政)", 2, "AI 能辅助公文撰写、数据统计、流程审批", "政策执行的灵活性、群众沟通、突发事件处置"],
    ["公务员 (执法)", 1, "AI 辅助信息检索和案例分析", "现场执法判断、人身安全风险、公众沟通"],
    ["政策研究员", 3, "AI 能快速汇总分析海量政策文件和数据", "政策洞察力、政治敏感度、利益相关方分析"],
    ["社区工作者", 1, "AI 能辅助信息管理和通知", "居民信任关系、矛盾调解、现场服务"],
    ["事业单位管理", 2, "AI 辅助行政流程和数据管理", "组织协调、资源分配、人员管理"],
    ["档案管理", 4, "AI 数字化归档和检索远超人工效率", "历史档案的专业判断、保密管理"],
    ["统计员", 4, "数据采集、清洗、基础分析 AI 完全能胜任", "调查方案设计、数据质量的专业把控"],
  ]},
  { name: "零售/电商", icon: "🛍️", jobs: [
    ["门店销售", 3, "AI 能做精准推荐，自助购物趋势明显", "高客单价的信任建立、现场体验、售后维系"],
    ["店长/区域经理", 2, "AI 辅助排班、库存管理、业绩分析", "团队管理、现场决策、商圈关系"],
    ["收银员", 5, "自助收银和无人支付已大规模普及", "几乎没有——该岗位正在快速消失"],
    ["客服专员", 4, "AI 客服已能处理 80%+ 的标准咨询", "复杂投诉处理、情绪安抚、VIP 客户关系"],
    ["电商运营", 3, "AI 能做商品上架、标题优化、数据看板、自动调价", "品类策略、大促节奏把控、平台规则博弈"],
    ["直播带货", 2, "AI 虚拟主播已在部分品类应用", "个人魅力、临场应变、粉丝情感连接"],
    ["私域运营", 3, "AI 能做用户分层、自动触达、内容分发", "社群温度感、用户关系经营、活动创意"],
    ["快递/配送", 2, "无人配送在测试，但落地还需时间", "上门服务、复杂地形配送、用户沟通"],
  ]},
  { name: "房地产/建筑", icon: "🏗️", jobs: [
    ["建筑设计师", 2, "AI 生成方案图、效果图、参数化设计已很强", "空间体验、文化表达、在地性设计、与甲方的创意博弈"],
    ["结构工程师", 2, "AI 辅助计算和仿真", "复杂结构的创新方案、规范的灵活应用"],
    ["工程监理", 2, "AI 辅助进度监控和质量记录", "现场判断、施工质量的经验识别、多方协调"],
    ["造价工程师", 3, "AI 自动算量、套价效率极高", "争议造价的谈判、复杂项目的清单编制策略"],
    ["室内设计师", 3, "AI 出效果图已经很快很好看", "空间感知、材质搭配的细腻度、客户生活方式理解"],
    ["房产经纪人", 3, "AI 推荐匹配房源、虚拟看房已很成熟", "线下带看体验、谈判技巧、社区人脉"],
    ["物业经理", 2, "AI 辅助智能管理、报修调度", "业主关系、突发事件处理、社区治理"],
    ["BIM 工程师", 3, "AI 辅助建模和碰撞检测", "多专业协调、施工可行性判断"],
  ]},
  { name: "餐饮/酒店/旅游", icon: "🏨", jobs: [
    ["厨师/主厨", 1, "AI 能推荐食谱和搭配", "烹饪手艺、创意菜品、味觉审美、厨房管理"],
    ["西餐厨师", 1, "AI 辅助菜品开发", "精细料理技术、食材感知、摆盘美学"],
    ["烘焙师", 1, "AI 推荐配方", "手工制作工艺、口感调控、造型创意"],
    ["餐厅经理", 2, "AI 辅助排班、订餐管理、顾客分析", "现场管理、团队激励、顾客关系、危机处理"],
    ["酒店前台", 3, "自助入住终端和 AI 客服逐步普及", "VIP 接待、个性化服务、投诉处理"],
    ["导游", 2, "AI 语音讲解已在景区应用", "现场应变、故事感染力、游客情绪管理"],
    ["旅游顾问", 3, "AI 行程规划、比价推荐已非常成熟", "小众路线发掘、突发状况处理、高端定制旅行"],
  ]},
  { name: "物流/运输", icon: "🚛", jobs: [
    ["物流经理", 2, "AI 路径优化、调度算法已非常成熟", "异常处理、团队管理、客户关系"],
    ["调度员", 4, "AI 智能调度系统效率远超人工", "极端天气/突发事件的应急调度"],
    ["仓库管理员", 3, "AI 库存管理、自动化仓储正在普及", "非标货品处理、现场安全管理"],
    ["快递员/配送员", 2, "无人配送尚在试点阶段", "末端配送灵活性、客户沟通"],
    ["货车司机", 2, "自动驾驶商用仍需时间", "复杂路况判断、货物安全、客户对接"],
    ["报关员", 4, "AI 自动报关、单据审核已广泛应用", "海关关系、特殊货物的合规判断"],
    ["供应链分析师", 3, "AI 需求预测和库存优化已非常精准", "跨部门协调、战略采购决策"],
  ]},
  { name: "能源/环保", icon: "⚡", jobs: [
    ["电力工程师", 2, "AI 辅助电网调度和故障诊断", "现场操作、复杂故障的经验判断"],
    ["新能源工程师", 2, "AI 辅助仿真和系统优化", "技术路线判断、项目整体方案设计"],
    ["ESG 分析师", 3, "AI 能快速抓取和分析 ESG 数据", "报告框架设计、利益相关方沟通"],
    ["碳交易分析师", 3, "AI 辅助数据建模和政策分析", "市场判断、政策解读、交易策略"],
    ["环保工程师", 2, "AI 辅助环评和监测数据分析", "现场调研、工程方案设计、与政府沟通"],
  ]},
  { name: "农业/生物", icon: "🌱", jobs: [
    ["农艺师", 2, "AI 精准农业（病虫害识别、产量预测）日趋成熟", "田间经验、因地制宜的种植策略"],
    ["畜牧兽医", 1, "AI 辅助诊断和监控", "现场诊疗、手术操作、动物行为判断"],
    ["食品研发", 2, "AI 辅助配方优化", "口味创新、消费者洞察、工艺开发"],
    ["宠物医生", 1, "AI 辅助影像诊断", "动物诊疗操作、宠物主沟通、急救处理"],
    ["生物研究员", 2, "AI 辅助文献分析、实验设计", "假说提出、实验操作、跨学科创新"],
    ["园林设计师", 2, "AI 能生成效果图和方案", "生态知识、植物搭配美学、现场适配"],
  ]},
  { name: "咨询/专业服务", icon: "💼", jobs: [
    ["管理咨询顾问", 2, "AI 能做行业分析、数据建模、幻灯片生成", "客户关系、高管对话能力、组织变革引导"],
    ["战略咨询分析师", 3, "AI 数据分析和案例研究速度极快", "战略洞察、问题结构化、客户汇报"],
    ["IT 咨询顾问", 3, "AI 能评估技术方案、生成实施计划", "客户需求理解、项目交付管理、变革管理"],
    ["猎头/招聘顾问", 3, "AI 简历筛选、匹配推荐已非常高效", "高端人才说服、薪酬谈判、职业发展咨询"],
    ["审计师", 3, "AI 审计工具已能自动核查大量数据", "职业判断、舞弊调查、客户沟通"],
    ["ERP 实施顾问", 2, "AI 辅助配置和问题排查", "客户业务流程理解、上线风险管理"],
    ["数字化转型顾问", 2, "AI 能评估数字化方案", "组织变革管理、跨部门推进、战略规划"],
  ]},
  { name: "人力/行政/综合", icon: "📋", jobs: [
    ["HR 专员/助理", 4, "AI 筛选简历、安排面试、算薪资已非常成熟", "员工关系的温度、劳动纠纷的灵活处理"],
    ["招聘专员/HRBP", 3, "AI 匹配人才、初筛对话效率极高", "高端人才的识别和说服、组织诊断、员工辅导"],
    ["薪酬福利专员", 4, "AI 自动算薪、社保处理、报税已非常成熟", "薪酬体系设计、激励方案的创造性"],
    ["行政专员/助理", 4, "AI 安排日程、订会议室、写通知、报销审核", "现场协调、突发事件处理、老板偏好的细腻感知"],
    ["前台/接待", 3, "AI 语音接待和机器人已在部分场景应用", "高端接待礼仪、访客情绪判断"],
    ["总经理助理/秘书", 2, "AI 辅助信息整理、日程管理、文件撰写", "对老板决策风格的深度理解、机密信息的判断"],
    ["会计", 4, "AI 自动记账、生成报表、税务申报已非常成熟", "财务分析判断、与审计师的沟通"],
    ["出纳", 5, "资金收付、银行对账完全可自动化", "极少——该岗位正在快速消失"],
    ["财务主管/CFO", 1, "AI 辅助财务分析和预测", "战略财务规划、投融资决策、董事会沟通"],
  ]},
];

const QUESTIONS = [
  { q: "你的日常工作中，重复性任务占多大比例？", tag: "重复性", options: [
    { text: "几乎全是重复劳动", score: 4 }, { text: "大概一半一半", score: 3 },
    { text: "偶尔有些重复的", score: 2 }, { text: "每天都在处理新问题", score: 1 },
  ]},
  { q: "你的工作需要多少「面对面」的人际互动？", tag: "社交依赖", options: [
    { text: "基本对着电脑就行", score: 4 }, { text: "偶尔需要开会沟通", score: 3 },
    { text: "经常需要跟人打交道", score: 2 }, { text: "核心就是跟人互动", score: 1 },
  ]},
  { q: "你的工作产出，容易被量化评价吗？", tag: "标准化", options: [
    { text: "完全可以用数据衡量", score: 4 }, { text: "大部分可以量化", score: 3 },
    { text: "有一些主观判断成分", score: 2 }, { text: "很难用标准去衡量", score: 1 },
  ]},
  { q: "你的工作需要「到现场」或「动手操作」吗？", tag: "物理属性", options: [
    { text: "纯线上，哪都能干", score: 4 }, { text: "偶尔需要到场", score: 3 },
    { text: "经常需要在现场", score: 2 }, { text: "必须亲自动手操作", score: 1 },
  ]},
  { q: "你觉得自己工作中最核心的能力是？", tag: "核心壁垒", options: [
    { text: "信息整理和数据处理", score: 4 }, { text: "执行流程和规范操作", score: 3 },
    { text: "创意策略和复杂决策", score: 2 }, { text: "共情、领导力或审美判断", score: 1 },
  ]},
  { q: "你目前使用 AI 工具的频率？", tag: "AI 适应力", options: [
    { text: "完全没用过", score: 4 }, { text: "偶尔玩玩 ChatGPT", score: 3 },
    { text: "工作中经常用 AI 辅助", score: 2 }, { text: "已经离不开 AI 了", score: 1 },
  ]},
  { q: "你所在的行业数字化程度如何？", tag: "行业风险", options: [
    { text: "高度数字化，全是线上", score: 4 }, { text: "正在快速数字化转型", score: 3 },
    { text: "部分数字化", score: 2 }, { text: "还是很传统的行业", score: 1 },
  ]},
  { q: "你的工作是否涉及法律责任或合规审批？", tag: "责任壁垒", options: [
    { text: "不涉及，出错了也没什么后果", score: 4 }, { text: "有一些，但不是核心", score: 3 },
    { text: "经常涉及，需要签字确认", score: 2 }, { text: "核心就是把关风险和责任", score: 1 },
  ]},
  { q: "你的决策是否需要整合多个领域的知识？", tag: "复杂度", options: [
    { text: "不需要，按照规则来就行", score: 4 }, { text: "偶尔需要跨部门协调", score: 3 },
    { text: "经常需要综合多方信息判断", score: 2 }, { text: "每个决定都要考虑一堆变量", score: 1 },
  ]},
  { q: "如果让 AI 来做你今天的工作，你觉得它能完成多少？", tag: "终极审判", options: [
    { text: "80%以上没问题", score: 4 }, { text: "大概能搞定一半", score: 3 },
    { text: "最多完成30%", score: 2 }, { text: "它根本干不了我的活", score: 1 },
  ]},
];

const RESULT_TIERS = [
  { min: 0, max: 25, title: "暂时安全，别太嘚瑟", emoji: "😏", daysRange: [1600, 2000] },
  { min: 26, max: 45, title: "有点危险，建议焦虑", emoji: "😬", daysRange: [400, 700] },
  { min: 46, max: 70, title: "警报拉响，简历更新了吗", emoji: "🚨", daysRange: [90, 250] },
  { min: 71, max: 100, title: "已经来不及了，润吧", emoji: "💀", daysRange: [15, 89] },
];

function computeThreat(quizScore, jobRisk) {
  const quizNorm = ((quizScore - 10) / 30) * 100;
  const jobNorm = ((jobRisk - 1) / 4) * 100;
  return Math.round(Math.min(97, Math.max(3, quizNorm * 0.5 + jobNorm * 0.5)));
}

function getResultTier(threat) { return RESULT_TIERS.find(r => threat >= r.min && threat <= r.max) || RESULT_TIERS[RESULT_TIERS.length - 1]; }
function getTargetDate(tier) { const [a, b] = tier.daysRange; return new Date(Date.now() + Math.round(a + Math.random() * (b - a)) * 86400000); }

// ========== COMPONENTS ==========
function GaugeSVG({ value, color, size = 180 }) {
  const r = 52, cx = 65, cy = 62;
  const angle = 180 + (Math.min(value, 99) / 100) * 180;
  const toXY = (a) => ({ x: cx + r * Math.cos((a * Math.PI) / 180), y: cy + r * Math.sin((a * Math.PI) / 180) });
  const arcPath = (s, e) => { const sp = toXY(s), ep = toXY(e); return `M ${sp.x} ${sp.y} A ${r} ${r} 0 ${Math.abs(e - s) > 180 ? 1 : 0} 1 ${ep.x} ${ep.y}`; };
  const nd = toXY(angle);
  return (
    <svg viewBox="0 0 130 75" style={{ width: size }}>
      <defs><linearGradient id="ag" x1="0%" y1="0%" x2="100%"><stop offset="0%" stopColor="#059669"/><stop offset="50%" stopColor="#D97706"/><stop offset="100%" stopColor="#DC2626"/></linearGradient></defs>
      <path d={arcPath(180, 360)} fill="none" stroke="var(--border, #f0f0f0)" strokeWidth="7" strokeLinecap="round"/>
      <path d={arcPath(180, Math.min(angle, 359.5))} fill="none" stroke="url(#ag)" strokeWidth="7" strokeLinecap="round" style={{ transition: "all 1.5s cubic-bezier(.16,1,.3,1)" }}/>
      <circle cx={nd.x} cy={nd.y} r="5.5" fill={color} style={{ transition: "all 1.5s cubic-bezier(.16,1,.3,1)", filter: `drop-shadow(0 0 4px ${color}80)` }}/>
      <circle cx={cx} cy={cy} r="2.5" fill="var(--text-muted, #555)"/>
    </svg>
  );
}

function Countdown({ targetDate, color }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  const diff = Math.max(0, targetDate.getTime() - now.getTime());
  const b = [{ val: Math.floor(diff / 86400000), label: "天" }, { val: Math.floor((diff % 86400000) / 3600000), label: "时" }, { val: Math.floor((diff % 3600000) / 60000), label: "分" }, { val: Math.floor((diff % 60000) / 1000), label: "秒" }];
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
      {b.map((x, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: MONO, fontSize: i === 0 ? 36 : 28, fontWeight: 800, color: i === 3 ? color : "#fff", minWidth: i === 0 ? 60 : 40, lineHeight: 1 }}>{i === 0 ? x.val : String(x.val).padStart(2, "0")}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,.35)", marginTop: 4, fontWeight: 600 }}>{x.label}</div>
          </div>
          {i < 3 && <span style={{ fontSize: 20, color: "rgba(255,255,255,.2)", marginBottom: 14, fontFamily: MONO }}>:</span>}
        </div>
      ))}
    </div>
  );
}

function AnimNum({ target, suffix = "" }) {
  const [c, setC] = useState(0);
  useEffect(() => { const s = Date.now(); const t = setInterval(() => { const p = Math.min((Date.now() - s) / 1200, 1); setC(Math.round((1 - Math.pow(1 - p, 3)) * target)); if (p >= 1) clearInterval(t); }, 16); return () => clearInterval(t); }, [target]);
  return <>{c}{suffix}</>;
}

function BackBtn({ onClick }) {
  return (
    <button className="press" onClick={onClick} style={{ width: 44, height: 44, borderRadius: 12, border: "1.5px solid var(--border-strong, #eee)", background: "var(--card-bg, #fff)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: "var(--text-muted, #999)", flexShrink: 0, transition: "all .15s" }}>
      ←
    </button>
  );
}

// ========== ANALYZING SCREEN ==========
function AnalyzingScreen({ profile, onDone }) {
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [complete, setComplete] = useState(false);
  const steps = ["正在分析你的职业数据...", "对比 AI 能力模型...", "计算替代风险系数...", "生成专属报告..."];

  useEffect(() => {
    const interval = setInterval(() => setProgress(p => Math.min(p + 1.2, 100)), 30);
    const timers = [
      setTimeout(() => setStepIdx(1), 800),
      setTimeout(() => setStepIdx(2), 1600),
      setTimeout(() => setStepIdx(3), 2200),
      setTimeout(() => setComplete(true), 3000),
    ];
    return () => { clearInterval(interval); timers.forEach(clearTimeout); };
  }, []);

  useEffect(() => { if (complete) onDone(); }, [complete, onDone]);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 28px", textAlign: "center" }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", border: "3px solid var(--border, #f0f0f0)", borderTopColor: "var(--text-primary, #111)", animation: "spin 0.8s linear infinite", marginBottom: 32 }}/>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary, #111)", marginBottom: 12 }}>AI 正在分析</h2>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 20, background: "var(--tag-bg, #f5f5f5)", fontSize: 13, color: "var(--text-secondary, #888)", fontWeight: 500, marginBottom: 28 }}>
        {profile.industry.icon} {profile.jobData[0]}
      </div>
      <div style={{ width: "100%", maxWidth: 260, height: 4, background: "var(--border, #f0f0f0)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #059669, #D97706, #DC2626)", borderRadius: 2, transition: "width 0.05s linear" }}/>
      </div>
      <div style={{ fontSize: 13, color: "var(--text-muted, #999)", marginTop: 16, minHeight: 20, transition: "opacity .3s" }}>{steps[stepIdx]}</div>
    </div>
  );
}

// ========== SCREENS ==========
function StartScreen({ onStart }) {
  const [s, setS] = useState(false);
  useEffect(() => { setTimeout(() => setS(true), 100); }, []);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 28px", textAlign: "center", opacity: s ? 1 : 0, transform: s ? "none" : "translateY(20px)", transition: "all .7s cubic-bezier(.16,1,.3,1)" }}>
      <GaugeSVG value={68} color="#DC2626" size={180}/>
      <div style={{ fontSize: 11, color: "var(--text-hint, #aaa)", letterSpacing: 3, marginBottom: 20, marginTop: -4, fontFamily: MONO, fontWeight: 600 }}>AI THREAT LEVEL</div>
      <h1 style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.45, color: "var(--text-primary, #111)", marginBottom: 8 }}>你的工作还有多久<br/>会被 AI 替代？</h1>
      <p style={{ fontSize: 13, color: "var(--text-muted, #999)", marginBottom: 36, lineHeight: 1.6 }}>选择你的职业，回答 10 个问题<br/>生成你的专属 AI 威胁报告</p>
      <button className="press" onClick={onStart} style={{ padding: "14px 48px", fontSize: 15, fontWeight: 700, border: "none", borderRadius: 50, cursor: "pointer", background: "var(--btn-bg, #111)", color: "var(--btn-text, #fff)", transition: "all .15s" }}>开始检测</button>
      <div style={{ marginTop: 36, display: "flex", gap: 20, fontSize: 11, color: "var(--text-hint, #aaa)", fontFamily: MONO }}>
        <span>⏱ ~3 MIN</span><span>👥 {DISPLAY_TESTED} TESTED</span>
      </div>
    </div>
  );
}

function ProfileScreen({ onConfirm }) {
  const [s, setS] = useState(false);
  const [step, setStep] = useState("industry");
  const [selInd, setSelInd] = useState(null);
  const [search, setSearch] = useState("");
  useEffect(() => { setTimeout(() => setS(true), 50); }, []);
  const industry = selInd !== null ? INDUSTRIES[selInd] : null;
  const filteredJobs = industry ? industry.jobs.filter(j => j[0].toLowerCase().includes(search.toLowerCase())) : [];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "24px 24px", opacity: s ? 1 : 0, transform: s ? "none" : "translateY(20px)", transition: "all .5s cubic-bezier(.16,1,.3,1)" }}>
      {step === "industry" ? (<>
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: "var(--text-hint, #aaa)", fontWeight: 500, marginBottom: 4 }}>第 1 步，共 2 步</div>
          <h2 style={{ fontSize: 21, fontWeight: 800, color: "var(--text-primary, #111)" }}>你在哪个行业？</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, overflow: "auto", flex: 1, alignContent: "start", paddingBottom: 20 }}>
          {INDUSTRIES.map((ind, i) => (
            <button className="press" key={i} onClick={() => { setSelInd(i); setSearch(""); setTimeout(() => setStep("job"), 200); }}
              style={{ padding: "14px 10px", borderRadius: 12, cursor: "pointer", border: "2px solid var(--border, #f0f0f0)", background: "var(--card-bg, #fff)", color: "var(--text-secondary, #555)", fontSize: 12.5, fontWeight: 600, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, transition: "all .15s" }}>
              <span style={{ fontSize: 22 }}>{ind.icon}</span>{ind.name}
            </button>
          ))}
        </div>
      </>) : (<>
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <BackBtn onClick={() => setStep("industry")}/>
            <div>
              <div style={{ fontSize: 12, color: "var(--text-hint, #aaa)", marginBottom: 2 }}>第 2 步，共 2 步</div>
              <div style={{ fontSize: 12, color: "var(--text-muted, #888)" }}>{industry.icon} {industry.name}</div>
            </div>
          </div>
          <h2 style={{ fontSize: 21, fontWeight: 800, color: "var(--text-primary, #111)", marginBottom: 12 }}>你的具体职业是？</h2>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 搜索职业..."
            style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1.5px solid var(--border-strong, #eee)", fontSize: 14, outline: "none", color: "var(--text-primary, #333)", background: "var(--card-bg, #fff)" }}/>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1, overflow: "auto", paddingBottom: 20 }}>
          {filteredJobs.map((job, i) => (
            <button className="press" key={i} onClick={() => { setTimeout(() => onConfirm({ industry, jobData: job }), 250); }}
              style={{ padding: "13px 16px", borderRadius: 10, cursor: "pointer", border: "1.5px solid var(--border, #f0f0f0)", background: "var(--card-bg, #fff)", color: "var(--text-secondary, #555)", fontSize: 14, fontWeight: 500, textAlign: "left", transition: "all .15s", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>{job[0]}</span>
              <span style={{ fontSize: 11, color: job[1] >= 4 ? "#DC2626" : job[1] >= 3 ? "#D97706" : "#059669", fontWeight: 700, fontFamily: MONO }}>
                {job[1] >= 4 ? "高危" : job[1] >= 3 ? "中危" : "低危"}
              </span>
            </button>
          ))}
          {search && filteredJobs.length < 3 && !filteredJobs.find(j => j[0] === search) && (
            <button className="press" onClick={() => onConfirm({ industry, jobData: [search, 3, "该职业 AI 替代分析需要进一步评估", "你的独特经验和判断力"] })}
              style={{ padding: "13px 16px", borderRadius: 10, cursor: "pointer", border: "1.5px dashed var(--text-hint, #ccc)", background: "var(--tag-bg, #FAFAFA)", color: "var(--text-muted, #888)", fontSize: 14, textAlign: "left" }}>
              使用「{search}」作为我的职业
            </button>
          )}
        </div>
      </>)}
    </div>
  );
}

function QuestionScreen({ question, index, total, onAnswer, currentThreat, onBack, profile }) {
  const [show, setShow] = useState(false);
  const [sel, setSel] = useState(null);
  useEffect(() => { setShow(false); setSel(null); setTimeout(() => setShow(true), 50); }, [index]);
  const progress = ((index + 1) / total) * 100;
  const tColor = currentThreat < 30 ? "#059669" : currentThreat < 55 ? "#D97706" : "#DC2626";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", opacity: show ? 1 : 0, transform: show ? "none" : "translateX(30px)", transition: "all .45s cubic-bezier(.16,1,.3,1)" }}>
      {/* Full-width progress bar at top */}
      <div style={{ width: "100%", height: 4, background: "var(--border, #f0f0f0)", flexShrink: 0 }}>
        <div style={{ height: "100%", width: `${progress}%`, background: "var(--btn-bg, #111)", borderRadius: "0 2px 2px 0", transition: "width .4s ease" }}/>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 24px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <BackBtn onClick={onBack}/>
            <div style={{ fontSize: 13, color: "var(--text-hint, #aaa)", fontWeight: 500 }}>问题 {index + 1} / {total}</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 56 }}><GaugeSVG value={currentThreat} color={tColor} size={56}/></div>
            <div style={{ fontSize: 9, color: "var(--text-hint, #aaa)", marginTop: 2, fontWeight: 600 }}>当前风险</div>
          </div>
        </div>

        {profile && (
          <div style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 20, background: "var(--tag-bg, #f5f5f5)", fontSize: 11, color: "var(--text-muted, #888)", fontWeight: 500, marginBottom: 8 }}>
            {profile.industry.icon} {profile.jobData[0]}
          </div>
        )}

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ display: "inline-flex", alignSelf: "flex-start", padding: "4px 10px", borderRadius: 6, background: "var(--tag-bg, #f5f5f5)", color: "var(--text-muted, #999)", fontSize: 11, fontWeight: 600, marginBottom: 14 }}>{question.tag}</div>
          <h2 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.6, color: "var(--text-primary, #111)", marginBottom: 28 }}>{question.q}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {question.options.map((o, i) => (
              <button className="press" key={i} onClick={() => setSel(i)}
                style={{
                  padding: "15px 18px", fontSize: 14, fontWeight: 500, borderRadius: 12, cursor: "pointer", textAlign: "left", transition: "all .2s",
                  border: sel === i ? "2px solid var(--btn-bg, #111)" : "2px solid var(--border, #f0f0f0)",
                  background: sel === i ? "var(--btn-bg, #111)" : "var(--card-bg, #fff)",
                  color: sel === i ? "var(--btn-text, #fff)" : "var(--text-secondary, #555)",
                }}>
                {o.text}
              </button>
            ))}
          </div>
        </div>

        <button className="press"
          onClick={() => { if (sel !== null) onAnswer(question.options[sel].score); }}
          disabled={sel === null}
          style={{
            width: "100%", padding: "14px", fontSize: 15, fontWeight: 700, border: "none", borderRadius: 12, marginTop: 20, transition: "all .3s",
            cursor: sel !== null ? "pointer" : "default",
            background: sel !== null ? "var(--btn-bg, #111)" : "var(--border, #e5e5e5)",
            color: sel !== null ? "var(--btn-text, #fff)" : "var(--text-hint, #bbb)",
            opacity: sel !== null ? 1 : 0.5,
          }}>
          {index < total - 1 ? "下一题" : "查看结果"}
        </button>
      </div>
    </div>
  );
}

function ResultScreen({ score, profile, onRestart }) {
  const [show, setShow] = useState(false);
  const [showWaitlist, setShowWaitlist] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [wechatTip, setWechatTip] = useState(false);
  const [jobName, jobRisk, aiCanDo, humanEdge] = profile.jobData;
  const threat = computeThreat(score, jobRisk);
  const tier = getResultTier(threat);
  const [targetDate] = useState(() => getTargetDate(tier));
  const tColor = threat < 30 ? "#059669" : threat < 55 ? "#D97706" : threat < 85 ? "#DC2626" : "#7F1D1D";
  const tLabel = threat < 30 ? "LOW" : threat < 55 ? "MEDIUM" : threat < 85 ? "HIGH" : "CRITICAL";
  useEffect(() => { setTimeout(() => setShow(true), 200); }, []);
  const totalDays = Math.floor(Math.max(0, targetDate.getTime() - Date.now()) / 86400000);

  const shareText = `我测了「${jobName}」被 AI 替代的风险：${threat}%！倒计时只剩 ${totalDays} 天 ${tier.emoji}\n你的工作还安全吗？来测测👉`;

  const handleShareNative = async () => {
    console.log("[TRACK] share_click", { job: jobName, industry: profile.industry.name, threat, timestamp: Date.now() });
    if (navigator.share) {
      try { await navigator.share({ title: "AI 职业威胁指数", text: shareText }); } catch {}
    } else {
      handleCopy();
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      prompt("复制以下文字分享：", shareText);
    }
  };

  const handleWechatShare = () => {
    setWechatTip(true);
    setTimeout(() => setWechatTip(false), 3000);
  };

  const handleWaitlistSubmit = () => {
    if (!email || !email.includes("@")) return;
    const payload = {
      event: "waitlist_signup", email, job: jobName,
      industry: profile.industry.name, threat_score: threat,
      tier: tLabel, quiz_score: score, job_risk: jobRisk,
      timestamp: new Date().toISOString(), user_agent: navigator.userAgent,
    };
    console.log("[TRACK] waitlist_signup", JSON.stringify(payload));
    setSubmitted(true);
  };

  const handleProClick = () => {
    console.log("[TRACK] pro_click", { job: jobName, industry: profile.industry.name, threat, timestamp: Date.now() });
    setShowWaitlist(true);
  };

  const roast = threat >= 71
    ? `朋友，「${jobName}」这份工作基本是为 AI 量身定制的。${aiCanDo}。如果你的公司还没用 AI 替换你，大概率是因为采购流程太慢了。`
    : threat >= 46
    ? `怎么说呢，作为${jobName}，你的大部分日常工作 AI 已经能做了。${aiCanDo}。你现在唯一的优势？${humanEdge}——但这个窗口期不会太长。`
    : threat >= 26
    ? `作为${jobName}，你的工作有一半 AI 已经能插手了。${aiCanDo}。好在你还有护城河：${humanEdge}。但别高兴太早，AI 进化的速度比你升职快。`
    : `作为${jobName}，你暂时还算安全。虽然${aiCanDo}，但你的核心价值——${humanEdge}——AI 短期内还够不着。不过别忘了，「暂时」这个词在 AI 时代可能只意味着几年。`;

  const advice = threat >= 71
    ? `立刻行动：你在「${humanEdge}」方面的经验是转型的资本。与其等着被替代，不如研究如何用 AI 重新定义你的角色。`
    : threat >= 46
    ? `强化「${humanEdge}」这些 AI 做不了的能力，同时学会用 AI 提效至少 3 倍——让你的老板离不开你。`
    : threat >= 26
    ? `花 20% 的时间研究 AI 工具怎么融入你的工作流，重点发展「${humanEdge}」方向的能力。`
    : `保持警惕，持续关注 AI 在你领域的最新进展。你的优势在于${humanEdge}，继续深耕。`;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px 20px", opacity: show ? 1 : 0, transform: show ? "none" : "scale(.95)", transition: "all .8s cubic-bezier(.16,1,.3,1)" }}>

      {/* Waitlist Modal */}
      {showWaitlist && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,.6)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(4px)" }} onClick={(e) => { if (e.target === e.currentTarget) setShowWaitlist(false); }}>
          <div style={{ background: "var(--card-bg, #fff)", borderRadius: 20, padding: "32px 24px", maxWidth: 380, width: "100%", textAlign: "center", position: "relative", animation: "modalIn .3s ease" }}>
            {!submitted ? (<>
              <div style={{ fontSize: 36, marginBottom: 12 }}>🚀</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: "var(--text-primary, #111)", marginBottom: 6 }}>深度报告即将上线</h3>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 16 }}>
                <span style={{ fontSize: 13, color: "var(--text-hint, #aaa)", textDecoration: "line-through" }}>¥99</span>
                <span style={{ fontSize: 20, fontWeight: 800, color: "#6366F1" }}>¥49.9</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: "#fff", background: "#DC2626", padding: "2px 6px", borderRadius: 4, animation: "blink 2s ease-in-out infinite" }}>BETA 限时</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-muted, #888)", lineHeight: 1.6, marginBottom: 20 }}>
                留下你的邮箱，第一时间收到<br/>「{jobName}」专属深度报告
              </p>
              <input value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" type="email"
                style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: "1.5px solid var(--border-strong, #eee)", fontSize: 15, outline: "none", textAlign: "center", marginBottom: 12, fontFamily: MONO, color: "var(--text-primary, #111)", background: "var(--card-bg, #fff)" }}
                onFocus={e => e.target.style.borderColor = "#6366F1"} onBlur={e => e.target.style.borderColor = ""}
              />
              <button className="press" onClick={handleWaitlistSubmit} style={{ width: "100%", padding: "13px", fontSize: 15, fontWeight: 700, border: "none", borderRadius: 12, cursor: "pointer", background: email.includes("@") ? "linear-gradient(135deg, #6366F1, #8B5CF6)" : "var(--border, #e5e5e5)", color: email.includes("@") ? "#fff" : "var(--text-hint, #bbb)", boxShadow: email.includes("@") ? "0 4px 20px rgba(99,102,241,.3)" : "none", transition: "all .2s" }}>
                加入等候名单
              </button>
              <div style={{ fontSize: 11, color: "var(--text-hint, #aaa)", marginTop: 10 }}>已有 {DISPLAY_WAITLIST} 人加入等候名单</div>
            </>) : (<>
              <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: "var(--text-primary, #111)", marginBottom: 8 }}>已加入等候名单！</h3>
              <p style={{ fontSize: 13, color: "var(--text-muted, #888)", lineHeight: 1.6, marginBottom: 6 }}>
                「{jobName}」深度报告上线后<br/>我们会第一时间通知你
              </p>
              <p style={{ fontSize: 12, color: "var(--text-hint, #aaa)", marginBottom: 20 }}>{email}</p>
              <button className="press" onClick={() => setShowWaitlist(false)} style={{ padding: "10px 32px", fontSize: 14, fontWeight: 600, border: "1.5px solid var(--border-strong, #eee)", borderRadius: 10, cursor: "pointer", background: "var(--card-bg, #fff)", color: "var(--text-muted, #888)" }}>好的</button>
            </>)}
          </div>
        </div>
      )}

      {/* Screenshot-friendly hero card */}
      <div style={{ width: "100%", padding: "28px 20px 24px", borderRadius: 20, border: "1.5px solid var(--border, #eee)", background: "var(--card-bg, #fff)", textAlign: "center", marginBottom: 16 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 20, background: "var(--tag-bg, #f5f5f5)", marginBottom: 20, fontSize: 13, fontWeight: 600, color: "var(--text-secondary, #555)" }}>
          {profile.industry.icon} {profile.industry.name} · {jobName}
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, color: tColor, fontFamily: MONO, lineHeight: 1 }}><AnimNum target={threat} suffix="%"/></div>
        <div style={{ fontSize: 10, fontWeight: 700, color: tColor, letterSpacing: 4, marginTop: 6, marginBottom: 16, fontFamily: MONO, padding: "3px 10px", borderRadius: 4, background: `${tColor}10`, display: "inline-block" }}>⚠ THREAT: {tLabel}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 16, fontWeight: 700, color: "var(--text-primary, #111)" }}>
          <span style={{ fontSize: 24 }}>{tier.emoji}</span> {tier.title}
        </div>
      </div>

      {/* Countdown */}
      <div style={{ width: "100%", padding: "24px 20px", borderRadius: 16, background: "#111", marginBottom: 16, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 100, height: 100, borderRadius: "50%", background: tColor, opacity: .08, filter: "blur(30px)", animation: "glow 3s ease-in-out infinite" }}/>
        <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,.4)", letterSpacing: 3, marginBottom: 18, fontFamily: MONO, position: "relative" }}>「{jobName}」被 AI 替代的倒计时</div>
        <div style={{ position: "relative" }}><Countdown targetDate={targetDate} color={tColor}/></div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,.35)", marginTop: 14, fontWeight: 500 }}>预计替代日期：{targetDate.getFullYear()} 年 {targetDate.getMonth()+1} 月 {targetDate.getDate()} 日</div>
        {totalDays < 100 && <div style={{ marginTop: 12, padding: "4px 12px", borderRadius: 4, background: `${tColor}25`, color: tColor, fontSize: 11, fontWeight: 700, display: "inline-block", fontFamily: MONO, animation: "blink 1.5s ease-in-out infinite" }}>⚠ 不足 {totalDays} 天</div>}
      </div>

      {/* Roast */}
      <div style={{ width: "100%", padding: "20px", borderRadius: 16, background: "var(--card-bg, #fff)", border: "1.5px solid var(--border-strong, #eee)", marginBottom: 16 }}>
        <p style={{ fontSize: 13.5, lineHeight: 1.85, color: "var(--text-secondary, #666)" }}>{roast}</p>
      </div>

      {/* AI vs Human breakdown */}
      <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        <div style={{ padding: "16px", borderRadius: 14, background: "#FEF2F2", border: "1.5px solid #FECACA" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#DC2626", marginBottom: 8, letterSpacing: 1 }}>🤖 AI 已经能做</div>
          <p style={{ fontSize: 12, lineHeight: 1.7, color: "#991B1B" }}>{aiCanDo}</p>
        </div>
        <div style={{ padding: "16px", borderRadius: 14, background: "#F0FDF4", border: "1.5px solid #BBF7D0" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#059669", marginBottom: 8, letterSpacing: 1 }}>🛡️ 你的护城河</div>
          <p style={{ fontSize: 12, lineHeight: 1.7, color: "#166534" }}>{humanEdge}</p>
        </div>
      </div>

      {/* Advice */}
      <div style={{ width: "100%", padding: "14px 16px", borderRadius: 12, background: `${tColor}06`, border: `1.5px solid ${tColor}15`, fontSize: 13, color: "var(--text-secondary, #555)", lineHeight: 1.7, marginBottom: 16 }}>
        <span style={{ fontWeight: 700, color: tColor }}>💡 生存建议：</span>{advice}
      </div>

      {/* Share section */}
      <button className="press" onClick={handleShareNative} style={{ width: "100%", padding: "14px", fontSize: 15, fontWeight: 700, border: "none", borderRadius: 12, cursor: "pointer", background: "#07C160", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 4px 16px rgba(7,193,96,.25)", marginBottom: 8, transition: "all .15s" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
        分享给好友，看看谁先被替代
      </button>
      <div style={{ display: "flex", gap: 8, width: "100%", marginBottom: 8, position: "relative" }}>
        <button className="press" onClick={handleWechatShare} style={{ flex: 1, padding: "10px", fontSize: 12, fontWeight: 600, border: "1.5px solid var(--border-strong, #eee)", borderRadius: 10, cursor: "pointer", background: "var(--card-bg, #fff)", color: "var(--text-muted, #888)", transition: "all .15s" }}>📱 截图分享朋友圈</button>
        <button className="press" onClick={handleCopy} style={{ flex: 1, padding: "10px", fontSize: 12, fontWeight: 600, border: `1.5px solid ${copied ? "#059669" : "var(--border-strong, #eee)"}`, borderRadius: 10, cursor: "pointer", background: copied ? "#F0FDF4" : "var(--card-bg, #fff)", color: copied ? "#059669" : "var(--text-muted, #888)", transition: "all .2s" }}>
          {copied ? "✓ 已复制" : "📋 复制结果"}
        </button>
      </div>
      {wechatTip && (
        <div style={{ width: "100%", padding: "10px 14px", borderRadius: 10, background: "#FFFBEB", border: "1.5px solid #FDE68A", fontSize: 12, color: "#92400E", textAlign: "center", marginBottom: 8, animation: "modalIn .2s ease" }}>
          💡 请截图保存上方结果卡片，然后分享到朋友圈
        </div>
      )}

      {/* PRO teaser */}
      <div style={{ width: "100%", padding: "20px", borderRadius: 16, background: "linear-gradient(135deg, #111, #1a1a2e)", marginBottom: 16, marginTop: 4, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: "#6366F1", opacity: .1, filter: "blur(20px)" }}/>
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 18 }}>🔒</span>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>深度报告</div>
            <div style={{ fontSize: 9, fontWeight: 700, color: "#fff", background: "#DC2626", padding: "2px 6px", borderRadius: 4, marginLeft: "auto", animation: "blink 2s ease-in-out infinite" }}>BETA 限时</div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 14 }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,.3)", textDecoration: "line-through" }}>¥99</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#8B5CF6" }}>¥49.9</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,.3)" }}>限时 5 折</span>
          </div>
          {[
            { icon: "📋", title: `${jobName}完整替代分析`, desc: "12 项核心技能逐一分析，哪些最先被替代" },
            { icon: "🗺️", title: "个性化转型路线图", desc: "基于你的技能画像，定制 3 条转型路径" },
            { icon: "📈", title: "同岗位替代追踪", desc: `实时追踪「${jobName}」被 AI 替代的最新案例` },
            { icon: "🎯", title: "30天 AI 技能行动计划", desc: "把 AI 从威胁变成你的竞争力" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 12px", borderRadius: 10, background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.06)", marginBottom: i < 3 ? 8 : 0 }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,.9)", marginBottom: 2 }}>{item.title}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,.4)", lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            </div>
          ))}
          <button className="press" onClick={handleProClick}
            style={{ width: "100%", marginTop: 16, padding: "13px", fontSize: 14, fontWeight: 700, border: "none", borderRadius: 12, cursor: "pointer", background: "linear-gradient(135deg, #6366F1, #8B5CF6)", color: "#fff", boxShadow: "0 4px 20px rgba(99,102,241,.3)", transition: "all .15s" }}>
            抢先加入等候名单 · ¥49.9
          </button>
          <div style={{ textAlign: "center", marginTop: 8, fontSize: 11, color: "rgba(255,255,255,.25)" }}>已有 {DISPLAY_WAITLIST} 人加入等候名单</div>
        </div>
      </div>

      <div style={{ fontSize: 11, color: "var(--text-hint, #aaa)", marginBottom: 16 }}>📱 也可以直接截图分享</div>
      <button className="press" onClick={onRestart} style={{ padding: "12px 36px", fontSize: 14, fontWeight: 600, border: "1.5px solid var(--border-strong, #eee)", borderRadius: 50, cursor: "pointer", background: "var(--card-bg, #fff)", color: "var(--text-muted, #999)", transition: "all .15s" }}>重新测试</button>
      <div style={{ marginTop: 20, marginBottom: 10, fontSize: 10, color: "var(--text-hint, #aaa)", fontFamily: MONO, letterSpacing: 1 }}>AI THREAT INDEX™ 2026</div>
    </div>
  );
}

// ========== MAIN ==========
export default function App() {
  const [screen, setScreen] = useState("start");
  const [profile, setProfile] = useState(null);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [threat, setThreat] = useState(0);
  const [answers, setAnswers] = useState([]);

  const onStart = () => setScreen("profile");
  const onProfile = (p) => { setProfile(p); setQIdx(0); setScore(0); setThreat(0); setAnswers([]); setScreen("quiz"); };
  const onAnswer = (s) => {
    const na = [...answers.slice(0, qIdx), s]; setAnswers(na);
    const ns = na.reduce((a, b) => a + b, 0); setScore(ns);
    setThreat(computeThreat(ns, profile.jobData[1]));
    if (qIdx < QUESTIONS.length - 1) setQIdx(qIdx + 1);
    else setScreen("analyzing");
  };
  const onBack = () => {
    if (qIdx > 0) { const na = answers.slice(0, qIdx - 1); setAnswers(na); const ns = na.reduce((a, b) => a + b, 0); setScore(ns); setThreat(na.length > 0 ? computeThreat(ns, profile.jobData[1]) : 0); setQIdx(qIdx - 1); }
    else setScreen("profile");
  };
  const onRestart = () => { setScreen("start"); setProfile(null); setQIdx(0); setScore(0); setThreat(0); setAnswers([]); };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg, #FAFAFA)", fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue', 'Microsoft YaHei', sans-serif", display: "flex", flexDirection: "column" }}>
      <style>{`
        :root {
          --bg: #FAFAFA; --card-bg: #fff; --text-primary: #111; --text-secondary: #555;
          --text-muted: #888; --text-hint: #aaa; --border: #f0f0f0; --border-strong: #eee;
          --tag-bg: #f5f5f5; --btn-bg: #111; --btn-text: #fff;
        }
        @media (prefers-color-scheme: dark) {
          :root {
            --bg: #0a0a0a; --card-bg: #161616; --text-primary: #e8e8e8; --text-secondary: #bbb;
            --text-muted: #777; --text-hint: #555; --border: #222; --border-strong: #333;
            --tag-bg: #1a1a1a; --btn-bg: #e8e8e8; --btn-text: #111;
          }
        }
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", "Microsoft YaHei", sans-serif; }
        body { background: var(--bg); }
        button { -webkit-tap-highlight-color: transparent; font-family: inherit; }
        .press:active { transform: scale(0.97) !important; opacity: 0.85; }
        @keyframes glow { 0%,100% { opacity:.06; transform:scale(1) } 50% { opacity:.12; transform:scale(1.2) } }
        @keyframes blink { 0%,100% { opacity:1 } 50% { opacity:.4 } }
        @keyframes modalIn { from { opacity:0; transform:scale(.9) translateY(10px) } to { opacity:1; transform:scale(1) translateY(0) } }
        @keyframes spin { to { transform: rotate(360deg) } }
      `}</style>
      <div style={{ maxWidth: 440, width: "100%", margin: "0 auto", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        {screen === "start" && <StartScreen onStart={onStart}/>}
        {screen === "profile" && <ProfileScreen onConfirm={onProfile}/>}
        {screen === "quiz" && <QuestionScreen question={QUESTIONS[qIdx]} index={qIdx} total={QUESTIONS.length} onAnswer={onAnswer} currentThreat={threat} onBack={onBack} profile={profile}/>}
        {screen === "analyzing" && <AnalyzingScreen profile={profile} onDone={() => setScreen("result")}/>}
        {screen === "result" && <ResultScreen score={score} profile={profile} onRestart={onRestart}/>}
      </div>
    </div>
  );
}
