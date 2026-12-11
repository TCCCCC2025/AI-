export type PolicyBase = {
  title: string;
  issuer: string;
  date: string;
  themes: string;
  href?: string;
  status: "持续适用" | "滚动核验" | "待回核";
};

export type Policy = PolicyBase & {
  id: string;
};

export type PolicyValidity = "现行有效" | "滚动事项" | "待核实" | "已截止" | "已废止" | "被替代";

export type OpportunityLevel = "高" | "中" | "观察";

export type RelatedPolicy = {
  type: "上位依据" | "配套细则" | "同主题";
  policyId: string;
};

export type PolicyAnalysis = {
  validity: PolicyValidity;
  opportunityLevel: OpportunityLevel;
  judgement: string;
  customerTypes: string[];
  scenarios: string[];
  relatedPolicies: RelatedPolicy[];
  analysisBasis: "官方事实 + 业务研判";
};

export type PolicyWithBrief = Policy & PolicyAnalysis & {
  summary: string;
  businessImpact: string;
  complianceImpact: string;
  action: string;
};

export type PolicyGroup = { id: "national" | "beijing" | "districts" | "regions"; title: string; note: string; policies: PolicyWithBrief[] };

export const siteCutoff = {
  date: "2026-12-11",
  isoWeek: 50,
} as const;

function shiftDate(date: string, days: number) {
  const shifted = new Date(`${date}T00:00:00Z`);
  shifted.setUTCDate(shifted.getUTCDate() + days);
  return shifted.toISOString().slice(0, 10);
}

function mondayOf(date: string) {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay();
  return shiftDate(date, -((day + 6) % 7));
}

// Weekly updates always report the last fully completed Monday–Sunday week,
// even if a scheduled run is delayed or retried later in the week.
const cutoffWeekMonday = mondayOf(siteCutoff.date);
const reportEnd = shiftDate(cutoffWeekMonday, -1);
const reportStart = shiftDate(cutoffWeekMonday, -7);

export const weeklyPeriods = {
  current: `${reportStart}—${reportEnd}`,
  previous: `${shiftDate(reportStart, -7)}—${shiftDate(reportStart, -1)}`,
} as const;

const policyGroupsBase = [
  {
    id: "national" as const,
    title: "国家部委（38 项）",
    note: "与北京企业机会、合规或基础设施直接相关的国家政策基线。",
    policies: [
      { title: "新一代人工智能国家科技重大专项2027年度第一批公开项目申报指南", issuer: "科学技术部", date: "2026-11-27", themes: "AI / 大模型 / 智能体 / 科研申报", href: "https://service2.most.gov.cn/kjjh_tztg_all/20261127/5946.html", status: "滚动核验" },
      { title: "住房城乡建设部等9部门关于实施“人工智能+城市治理”行动的意见", issuer: "住房城乡建设部等9部门", date: "2026-12-04", themes: "AI / 智能体 / 城市治理 / 数据 / 云网 / 安全", href: "https://www.cac.gov.cn/2026-12/04/c_1798143423712626.htm", status: "持续适用" },
      { title: "工业和信息化部办公厅关于规范互联网数据中心业务计费管理工作的通知", issuer: "工业和信息化部办公厅", date: "2026-12-04", themes: "算力 / 数据中心 / Token计费 / 合规", href: "https://www.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2026/art_251a00b61a8e40b89aca16012e059fed.html", status: "持续适用" },
      { title: "国家数据局组织实施数字经济发展“十五五”行动计划", issuer: "国家数据局", date: "2026-11-24", themes: "数据 / 高质量数据集 / 算力 / AI / 智能制造", href: "https://www.nda.gov.cn/sjj/ywpd/szjj/1124/20261124203714873213896_mobile.html", status: "持续适用" },
      { title: "《新一代通信网建设实施方案》印发", issuer: "工业和信息化部、国家互联网信息办公室、国家发展改革委", date: "2026-11-17", themes: "AI / 算力 / 云网 / 通信网络 / 网络安全 / 智能运维", href: "https://www.cac.gov.cn/2026-11/26/c_1797453575920530.htm", status: "持续适用" },
      { title: "关于印发《分布式数字身份互通互认应用规定》的通知", issuer: "国家互联网信息办公室等十一部门", date: "2026-11-13", themes: "数据 / 安全 / 数字身份 / 智能体", href: "https://www.cac.gov.cn/2026-11/27/c_1797537998148556.htm", status: "滚动核验" },
      { title: "关于完善数据规则 赋能人工智能创新发展的若干意见（公开征求意见稿）", issuer: "国家数据局综合司", date: "2026-11-26", themes: "AI / 数据 / 高质量数据集 / 数据安全", href: "https://www.nda.gov.cn/sjj/hdjl/yjzq/yjzqform/list/index_pc.html?code=ff808081-a1d5596e-01a2-17aa8b5d-096b", status: "滚动核验" },
      { title: "关于发布生成式人工智能服务已备案信息的公告（2026年9月至10月）", issuer: "国家互联网信息办公室", date: "2026-11-20", themes: "AI / 大模型 / 备案 / 合规", href: "https://www.cac.gov.cn/2026-11/20/c_1796918603542950.htm", status: "滚动核验" },
      { title: "自然资源部 国家发展改革委关于“人工智能+自然资源”的实施意见", issuer: "自然资源部、国家发展改革委", date: "2026-11-11", themes: "AI / 数据 / 高质量数据集 / 可信数据空间 / 智能体", href: "https://www.forestry.gov.cn/lyj/1/gsgg/20261111/695713.html", status: "持续适用" },
      { title: "国家自然科学基金委员会关于发布国家重点研发计划“重大需求导向的数学理论及应用”等重点专项2026年度项目申报指南的通知", issuer: "国家自然科学基金委员会", date: "2026-11-10", themes: "AI / 科研 / 申报", href: "https://service2.most.gov.cn/kjjh_tztg_all/20261110/5933.html", status: "滚动核验" },
      { title: "国家数据局综合司关于组织开展第二批可信数据空间创新发展试点工作的通知", issuer: "国家数据局综合司", date: "2026-11-13", themes: "高质量数据集 / 可信数据空间 / AI / 数据流通 / 申报", href: "https://www.nda.gov.cn/sjj/zwgk/tzgg/1118/20261118203149832876736_pc.html", status: "滚动核验" },
      { title: "高质量数据集和数据标注先行先试现场会在厦门市召开", issuer: "国家数据局", date: "2026-11-14", themes: "数据 / 高质量数据集 / 数据标注 / AI", href: "https://www.nda.gov.cn/sjj/jgsz/jld/xb/xbldhd/1114/20261114110623086743990_pc.html", status: "持续适用" },
      { title: "全国数据标准化技术委员会2026年第二次“标准周”活动在厦门举行", issuer: "国家数据局、全国数据标准化技术委员会", date: "2026-11-13", themes: "数据 / 高质量数据集 / 具身智能 / 标准", href: "https://www.nda.gov.cn/sjj/jgsz/jld/xb/xbldhd/1113/20261113153701287999907_pc.html", status: "持续适用" },
      { title: "工业和信息化部办公厅关于加强智能体终端设备进网管理的通知", issuer: "工业和信息化部办公厅", date: "2026-11-06", themes: "AI / 大模型 / 安全", href: "https://www.miit.gov.cn/jgsj/xgj/sbgl/art/2026/art_1a83077d0f334f41a00d468e56df5303.html", status: "持续适用" },
      { title: "中共中央办公厅 国务院办公厅关于推动科技创新和产业创新深度融合的意见", issuer: "中共中央办公厅、国务院办公厅", date: "2026-10-21", themes: "AI / 大模型 / 数据 / 算力", href: "https://www.most.gov.cn/xxgk/xinxifenlei/fdzdgknr/fgzc/gfxwj/gfxwj2026/202610/t20261021_197540.html", status: "持续适用" },
      { title: "国务院办公厅关于适应人工智能技术发展助力构建就业友好型发展方式的意见", issuer: "国务院办公厅", date: "2026-10-24", themes: "AI / 大模型 / 人才", href: "https://www.mee.gov.cn/zcwj/gwywj/202610/t20261024_1184583.shtml", status: "持续适用" },
      { title: "工业和信息化部办公厅关于开展人工智能应用服务商培育专项行动的通知", issuer: "工业和信息化部办公厅", date: "2026-08-31", themes: "AI / 大模型 / 算力 / 数据 / 安全", href: "https://www.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2026/art_6fbc038bf15c445ab53b2a94a3f9d4e4.html", status: "持续适用" },
      { title: "2026年工业和信息化领域创新任务揭榜挂帅工作通知", issuer: "工信部等七部门", date: "2026-07-29", themes: "AI / 大模型", status: "待回核" },
      { title: "第二批央企AI战略性高价值场景和行业高质量数据集", issuer: "国务院国资委", date: "2026-07-27", themes: "AI / 数据", href: "https://wap.sasac.gov.cn/n2588020/n2588072/n2590902/n2590904/c35690985/content.html", status: "持续适用" },
      { title: "智能体互信互联互操作全球合作倡议", issuer: "国家网信办", date: "2026-07-26", themes: "AI", href: "https://www.cac.gov.cn/", status: "待回核" },
      { title: "手机端侧生成式人工智能服务已备案信息公告（7款）", issuer: "国家网信办", date: "2026-07", themes: "大模型", href: "https://www.cac.gov.cn/", status: "待回核" },
      { title: "关于推动互联网基础资源高质量发展的指导意见", issuer: "工信部、中央网信办、国家发改委、国家数据局", date: "2026-07-13", themes: "AI / 算力 / 数据", href: "https://www.miit.gov.cn/zwgk/zcwj/wjfb/yj/art/2026/art_fefdddaaa4ac49edb130c85d048a2933.html", status: "持续适用" },
      { title: "生成式AI服务已备案信息公告（2026年5—6月）", issuer: "国家网信办", date: "2026-07-10", themes: "大模型", href: "https://www.cac.gov.cn/2026-07/10/c_1785427810632554.htm", status: "滚动核验" },
      { title: "数据产权登记工作指引（试行）", issuer: "国家数据局", date: "2026-07-01", themes: "数据", href: "https://www.nda.gov.cn/sjj/zwgk/zcfb/0704/20260703230745065425855_pc.html", status: "持续适用" },
      { title: "《人工智能 智能体互联》系列7项国家标准", issuer: "国家市场监管总局、国家标准委", date: "2026-06-26", themes: "AI / 大模型", href: "https://www.gov.cn/lianbo/202606/content_7073465.htm", status: "持续适用" },
      { title: "“人工智能+信息通信”创新发展实施意见（2026—2028年）", issuer: "工信部", date: "2026-06-03", themes: "AI", href: "https://www.gov.cn/zhengce/zhengceku/202606/content_7071755.htm", status: "持续适用" },
      { title: "关于推进行业高质量数据集建设行动的实施方案", issuer: "国家数据局", date: "2026-06-03", themes: "AI / 数据", href: "https://www.nda.gov.cn/sjj/zwgk/tzgg/0608/20260608172117399715004_pc.html", status: "持续适用" },
      { title: "2026年数字经济发展工作要点", issuer: "国家数据局", date: "2026-05-19", themes: "AI / 数据", href: "https://www.nda.gov.cn/sjj/ywpd/szjj/0519/20260519194643007508935_pc.html", status: "持续适用" },
      { title: "生成式AI服务已备案信息公告（2026年3—4月）", issuer: "国家网信办", date: "2026-05-13", themes: "大模型", href: "https://www.cac.gov.cn/2026-05/13/c_1780413225190669.htm", status: "滚动核验" },
      { title: "智能体规范应用与创新发展实施意见", issuer: "国家网信办、国家发改委、工信部", date: "2026-05-08", themes: "AI", href: "https://www.cac.gov.cn/2026-05/08/c_1779979789523320.htm", status: "持续适用" },
      { title: "关于举办2026年“数据要素×”大赛的通知", issuer: "国家数据局等20部门", date: "2026-04-27", themes: "数据", href: "https://www.nda.gov.cn/sjj/zwgk/tzgg/0427/20260427215820802616908_pc.html", status: "滚动核验" },
      { title: "人工智能拟人化互动服务管理暂行办法", issuer: "网信办等五部门", date: "2026-04-10", themes: "AI / 大模型", href: "https://www.cac.gov.cn/2026-04/10/c_1777558395078289.htm", status: "持续适用" },
      { title: "关于促进人工智能与能源双向赋能的行动方案", issuer: "国家发改委等", date: "2026-04-08", themes: "AI / 算力 / 数据", href: "https://www.gov.cn/zhengce/zhengceku/202605/content_7068153.htm", status: "持续适用" },
      { title: "关于开展普惠算力赋能中小企业发展专项行动的通知", issuer: "工信部办公厅", date: "2026-03-27", themes: "算力", href: "https://www.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2026/art_58259bfb30924d6bb225b82b66d1008d.html", status: "持续适用" },
      { title: "人工智能科技伦理审查与服务办法（试行）", issuer: "工信部等十部门", date: "2026-03-20", themes: "AI", href: "https://www.miit.gov.cn/jgsj/kjs/wjfb/art/2026/art_2995f16b28504ddcbb604e918eb15759.html", status: "持续适用" },
      { title: "关于组织开展国家算力互联互通节点建设工作的通知", issuer: "工信部办公厅", date: "2026-01-27", themes: "算力", href: "https://www.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2026/art_1e5f954ec70a44499acf63655c34b35e.html", status: "持续适用" },
      { title: "“人工智能+制造”专项行动实施意见", issuer: "工信部等八部门", date: "2026-01-07", themes: "AI", href: "https://www.gov.cn/zhengce/zhengceku/202601/content_7054201.htm", status: "持续适用" },
      { title: "2026年“数据要素×”大赛全国总决赛通知", issuer: "国家数据局等部门", date: "2026-09-08", themes: "数据 / AI / 场景", href: "https://www.nda.gov.cn/sjj/zwgk/tzgg/0908/20260908100236590767189_mobile.html", status: "滚动核验" },
    ],
  },
  {
    id: "beijing" as const,
    title: "北京市级（46 项）",
    note: "北京本市的政策、实施方案及可与企业行动直接关联的兑现机制。",
    policies: [
      { title: "北京市经济和信息化局关于印发《北京市高精尖产业数据高质量发展行动计划（2026—2028年）》的通知", issuer: "北京市经济和信息化局", date: "2026-12-02", themes: "高质量数据集 / 数据 / AI / 具身智能 / 工业", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202612/t20261202_4962184.html", status: "持续适用" },
      { title: "北京市科委、中关村管委会关于转发新一代人工智能国家科技重大专项2027年度第一批公开项目申报指南的通知", issuer: "北京市科学技术委员会、中关村科技园区管理委员会", date: "2026-12-04", themes: "AI / 大模型 / 科研 / 申报", href: "https://kw.beijing.gov.cn/zwgk/zcwj/202612/t20261204_4967527.html", status: "滚动核验" },
      { title: "北京市政务服务和数据管理局关于组织开展北京市第一批可信数据空间创新发展试点暨国家数据局第二批可信数据空间创新发展试点征集工作的通知", issuer: "北京市政务服务和数据管理局", date: "2026-11-21", themes: "高质量数据集 / 可信数据空间 / AI / 数据流通 / 智能体 / 申报", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202611/t20261124_4956259.html", status: "滚动核验" },
      { title: "北京市经济和信息化局关于印发《北京市零碳工厂培育建设工作方案（2026—2030年）》的通知", issuer: "北京市经济和信息化局", date: "2026-11-16", themes: "AI / 算力 / 数据 / 工业 / 绿色低碳", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202611/t20261117_4949332.html", status: "持续适用" },
      { title: "北京市科委、中关村管委会关于转发推荐国家重点研发计划“人工智能的数理基础”等重点专项2026年度项目申报指南的通知", issuer: "北京市科学技术委员会、中关村科技园区管理委员会", date: "2026-11-16", themes: "AI / 科研 / 申报", href: "https://kw.beijing.gov.cn/zwgk/zcwj/202611/t20261116_4947713.html", status: "滚动核验" },
      { title: "关于公布2026年度符合条件的OPC成长社区名单的通知", issuer: "北京市经济和信息化局", date: "2026-11-16", themes: "AI / OPC / 中小企业服务券 / 服务生态", href: "https://jxj.beijing.gov.cn/jxdt/tzgg/202611/t20261116_4947213.html", status: "持续适用" },
      { title: "北京市经济和信息化局关于组织开展北京市工业领域数据安全典型案例征集工作的通知", issuer: "北京市经济和信息化局", date: "2026-11-14", themes: "数据安全 / 工业 / 云网 / 智能运维", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202611/t20261113_4945499.html", status: "滚动核验" },
      { title: "北京市国防科学技术工业办公室关于征集2026年网络信息技术领域创新成果的通知", issuer: "北京市国防科学技术工业办公室", date: "2026-11-18", themes: "AI / 数据治理 / 网络安全 / 智能应用", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202611/t20261120_4954699.html", status: "滚动核验" },
      { title: "北京市政务服务和数据管理局关于组织开展2026北京市智慧城市场景创新需求清单（第六批）揭榜工作的通知", issuer: "北京市政务服务和数据管理局", date: "2026-11-04", themes: "AI / 数据 / 场景 / 智能体 / 智能运维", href: "https://zwfwj.beijing.gov.cn/zwgk/2024zcwj/202611/t20261104_4932459.html", status: "滚动核验" },
      { title: "北京市经济和信息化局关于印发《北京市具身智能机器人产业高质量发展行动方案（2026—2028年）》的通知", issuer: "北京市经济和信息化局", date: "2026-11-11", themes: "AI / 具身智能 / 机器人 / 高质量数据集 / 算力 / 安全治理", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202611/t20261111_4942067.html", status: "持续适用" },
      { title: "关于发布2026年度“新一代信息通信技术创新”专项AI应用方向拟立项课题公示的通知", issuer: "北京市科学技术委员会、中关村科技园区管理委员会", date: "2026-11-13", themes: "AI / 产业应用 / 科研", href: "https://kw.beijing.gov.cn/zwgk/tzgg/202611/t20261113_4944515.html", status: "滚动核验" },
      { title: "北京市经济和信息化局关于征集智能机器人创新产品、典型应用场景及集成应用解决方案的通知", issuer: "北京市经济和信息化局", date: "2026-11-02", themes: "AI / 具身智能 / 机器人 / 场景", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202611/t20261102_4928200.html", status: "滚动核验" },
      { title: "北京市科学技术委员会、中关村科技园区管理委员会关于征集2026年第二批重点应用场景储备项目的通知", issuer: "北京市科学技术委员会、中关村科技园区管理委员会", date: "2026-10-28", themes: "AI / 数据 / 场景", href: "https://kw.beijing.gov.cn/zwgk/zcwj/202610/t20261028_4921409.html", status: "滚动核验" },
      { title: "北京新增6款已完成备案的生成式人工智能服务", issuer: "北京市人民政府门户网站（来源：北京日报）", date: "2026-10-29", themes: "大模型 / 安全", href: "https://www.beijing.gov.cn/fuwu/lqfw/gggs/202610/t20261029_4922929.html", status: "滚动核验" },
      { title: "北京市科学技术委员会、中关村科技园区管理委员会关于开展北京科学数据中心建设项目申报工作的通知", issuer: "北京市科学技术委员会、中关村科技园区管理委员会", date: "2026-10-15", themes: "AI / 数据 / 算力", href: "https://kw.beijing.gov.cn/zwgk/zcwj/202610/t20261015_4903481.html", status: "滚动核验" },
      { title: "北京市科学技术委员会、中关村科技园区管理委员会关于公开征集2026年度AI赋能网络安全防御领域储备课题的通知", issuer: "北京市科学技术委员会、中关村科技园区管理委员会", date: "2026-10-20", themes: "AI / 安全 / 数据", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202610/t20261021_4912463.html", status: "滚动核验" },
      { title: "关于公开征集人工智能领域颠覆性技术方向储备课题的通知", issuer: "北京市科学技术委员会、中关村科技园区管理委员会", date: "2026-10-23", themes: "AI / 大模型 / 算力", href: "https://kw.beijing.gov.cn/zwgk/zwgksbrl/202610/t20261023_4916719.html", status: "滚动核验" },
      { title: "北京市加快词元经济发展的行动方案（2026—2028年）", issuer: "北京市经济和信息化局、北京市发展和改革委员会", date: "2026-09-18", themes: "AI / 大模型 / Token / 算力 / 数据", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202609/t20260918_4870474.html", status: "持续适用" },
      { title: "北京市人工智能应用服务商资源池征集通知", issuer: "北京市经济和信息化局", date: "2026-09-18", themes: "AI / 大模型 / 数据 / 算力 / 安全", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202609/t20260918_4869930.html", status: "滚动核验" },
      { title: "北京市城市科技与精细化管理领域第二批揭榜挂帅任务榜单", issuer: "北京市科学技术委员会、中关村科技园区管理委员会", date: "2026-09-17", themes: "AI / 数据 / 场景 / 智能运维", href: "https://kw.beijing.gov.cn/zwgk/zwgksbrl/202609/t20260917_4868421.html", status: "滚动核验" },
      { title: "北京市科学技术委员会、中关村科技园区管理委员会等部门关于发布2026年度“AI+”方向“揭榜挂帅”专项榜单及公开征集AI赋能生物育种方向储备课题的通知", issuer: "北京市科委、中关村管委会等部门", date: "2026-09-04", themes: "AI / 大模型 / 数据 / 场景", href: "https://kw.beijing.gov.cn/zwgk/zwgksbrl/202609/t20260904_4851307.html", status: "滚动核验" },
      { title: "北京市科委等单位关于发布2026年度AI+气象“揭榜挂帅”专项榜单的通知", issuer: "北京市科委、中关村管委会、北京市气象局", date: "2026-08-17", themes: "AI / 大模型 / 数据 / 场景", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202608/t20260818_4827195.html", status: "滚动核验" },
      { title: "北京市科委、中关村管委会关于转发新一代人工智能国家科技重大专项2026年度“以赛代评”公开项目申报指南的通知", issuer: "北京市科委、中关村管委会", date: "2026-08-12", themes: "AI / 大模型", href: "https://kw.beijing.gov.cn/zwgk/zcwj/202608/t20260812_4820137.html", status: "滚动核验" },
      { title: "北京市科委、中关村管委会关于征集2026年“人工智能+新材料”创新发展储备课题的通知", issuer: "北京市科委、中关村管委会", date: "2026-08-06", themes: "AI / 数据 / 场景", href: "https://www.beijing.gov.cn/fuwu/lqfw/gggs/202608/t20260807_4812761.html", status: "滚动核验" },
      { title: "北京市经济和信息化局关于开展2026年度智能工厂梯度培育行动的通知", issuer: "北京市经济和信息化局", date: "2026-07-23", themes: "AI / 数据 / 算力", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202607/t20260723_4780574.html", status: "滚动核验" },
      { title: "北京市促进“人工智能+视听”产业高质量发展重点项目申报指南（2026年）", issuer: "北京市广播电视局", date: "2026-05-07", themes: "AI / 大模型 / 数据", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202605/t20260513_4649184.html", status: "滚动核验" },
      { title: "北京市关于加快智能体引领发展的若干措施", issuer: "市发改委等四部门", date: "2026-07-23", themes: "AI / 大模型 / 算力 / 数据", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202607/t20260723_4781085.html", status: "持续适用" },
      { title: "北京市促进“人工智能+视听”产业高质量发展重点项目支持管理办法（2026—2029年）", issuer: "北京市广播电视局", date: "2026-09-24", themes: "AI / 大模型 / 数据 / 安全 / 视联网", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202609/t20260924_4879514.html", status: "持续适用" },
      { title: "北京市关于征集2027年市重点工程的通知", issuer: "北京市发展和改革委员会、北京市住房和城乡建设委员会", date: "2026-09-22", themes: "AI / 算力 / 数据 / 智能制造 / 安全", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202609/t20260923_4878231.html", status: "滚动核验" },
      { title: "北京市公共数据资源授权运营管理办法", issuer: "北京市政数局", date: "2026-07-02", themes: "数据", href: "https://zwfwj.beijing.gov.cn/zwgk/2024zcwj/202607/t20260707_4750937.html", status: "持续适用" },
      { title: "2026智慧城市场景创新需求（第四批）及智慧教育专项揭榜", issuer: "北京市政数局", date: "2026-06-30", themes: "AI / 数据", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202607/t20260701_4742201.html", status: "滚动核验" },
      { title: "2026年第三批AI赋能新型工业化高质量数据集需求清单", issuer: "北京市经信局", date: "2026-06-30", themes: "AI / 数据", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202606/t20260630_4739968.html", status: "滚动核验" },
      { title: "推动高精尖产业深化产教融合行动方案（2026—2028年）", issuer: "北京市经信局、市教委", date: "2026-06-29", themes: "AI", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202607/t20260703_4744989.html", status: "持续适用" },
      { title: "支持人工智能OPC创新发展行动方案（试行）", issuer: "北京市经信局", date: "2026-06-17", themes: "AI / 大模型 / 算力 / 数据", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202606/t20260622_4710194.html", status: "持续适用" },
      { title: "北京市AI赋能工业互联网高质量发展实施方案（2026—2028年）", issuer: "北京市经信局", date: "2026-05-10", themes: "AI / 大模型 / 算力 / 数据", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202605/t20260513_4649243.html", status: "持续适用" },
      { title: "北京市智能眼镜产业高质量发展行动方案（2026—2030年）", issuer: "北京市经信局", date: "2026-04-01", themes: "AI / 大模型", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202604/t20260403_4574651.html", status: "持续适用" },
      { title: "北京市2026年推动经济稳中有进的若干措施", issuer: "北京市政府办公厅", date: "2026-03-09", themes: "AI / 算力 / 数据", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202603/t20260318_4560553.html", status: "持续适用" },
      { title: "2026年高精尖产业发展项目资金实施指南（第一批）", issuer: "北京市经信局、市财政局", date: "2026-02-14", themes: "AI / 大模型 / 算力 / 数据", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202602/t20260214_4516700.html", status: "滚动核验" },
      { title: "2026年北京市高精尖产业发展项目资金和支持中小企业发展资金实施指南（第二批）", issuer: "北京市经信局、市财政局", date: "2026-07-30", themes: "AI / 大模型 / Token / 数据", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202607/t20260730_4801241.html", status: "滚动核验" },
      { title: "促进商业卫星遥感数据资源开发利用的若干措施（2026—2030年）", issuer: "北京市经信局等", date: "2026-01-23", themes: "数据", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202601/t20260123_4459532.html", status: "持续适用" },
      { title: "北京人工智能创新高地建设行动计划", issuer: "北京市经信局等", date: "2026-01-05", themes: "AI / 算力", href: "https://jxj.beijing.gov.cn/ztzl/ywzt/hbjh/hbdt/zcwj/rgznzc/202603/t20260316_4557526.html", status: "持续适用" },
      { title: "关于征集2026年科技服务业专项企业效能提升项目（第二批）的通知", issuer: "北京市科委、中关村管委会", date: "2026-09-01", themes: "AI / 大模型 / 数据 / 算力 / 安全", href: "https://kw.beijing.gov.cn/zwgk/zwgksbrl/202609/t20260901_4845672.html", status: "滚动核验" },
      { title: "关于征集北京市住房城乡建设领域创新应用场景的通知", issuer: "北京市住房和城乡建设委员会", date: "2026-09-02", themes: "AI / 数据 / 场景 / 智能运维", href: "https://zjw.beijing.gov.cn/bjjs/kjcxytg/znjz/zjtz76/744118225/index.shtml", status: "滚动核验" },
      { title: "北京市经济和信息化局关于组织开展2026年度北京市先进级智能工厂（第三批）申报工作的通知", issuer: "北京市经济和信息化局", date: "2026-09-28", themes: "AI / 算力 / 数据 / 智能制造", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202609/t20260928_4883264.html", status: "滚动核验" },
      { title: "北京市经济和信息化局关于印发《北京市软件和信息服务业企业重点领域安全工作指引》的通知", issuer: "北京市经济和信息化局", date: "2026-09-23", themes: "安全 / 数据 / 智能运维", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202609/t20260930_4886656.html", status: "持续适用" },
      { title: "关于印发《北京市人工智能专业职称评价办法》的通告", issuer: "北京市人力资源和社会保障局", date: "2026-07-02", themes: "AI / 人才 / 安全", href: "https://rsj.beijing.gov.cn/xxgk/2024zcwj/202607/t20260703_4745330.html", status: "持续适用" },
    ],
  },
  {
    id: "districts" as const,
    title: "北京各区（17 项）",
    note: "区级支持政策应结合注册地、项目落地地和当期申报要求使用。",
    policies: [
      { title: "北京市石景山区人民政府关于印发《“十五五”时期“数智石景山”发展规划》的通知", issuer: "北京市石景山区人民政府", date: "2026-11-06", themes: "AI / 数据 / 高质量数据集 / 可信数据空间 / 算力 / 智能运维", href: "https://www.bjsjs.gov.cn/gongkai/zcwj/202611/t20261112_765724.shtml", status: "持续适用" },
      { title: "经开区：关于加快建设开源开放信创产业高地的若干措施", issuer: "北京经济技术开发区管理委员会", date: "2026-11-02", themes: "AI / 安全 / 信创 / 数据 / 算力", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202611/t20261104_4932421.html", status: "持续适用" },
      { title: "经开区：关于征集AI4Chip人工智能赋能集成电路项目的通知", issuer: "北京市集成电路重大项目办公室", date: "2026-11-05", themes: "AI / 大模型 / 算力 / 数据 / 集成电路", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/tzgg/202611/t20261106_4935603.html", status: "滚动核验" },
      { title: "北京经济技术开发区信息技术产业局关于开展2026年人工智能产业交流活动支持申报的通知", issuer: "北京经济技术开发区信息技术产业局", date: "2026-11-10", themes: "AI / 产业活动 / 申报", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202611/t20261110_4940382.html", status: "滚动核验" },
      { title: "经开区：关于开展2026年“OPC券”专项奖励申报的通知", issuer: "北京经济技术开发区信息技术产业局", date: "2026-10-26", themes: "AI / OPC / 词元经济 / 创业支持", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202610/t20261023_4916246.html", status: "滚动核验" },
      { title: "经开区：关于延长2026年数据券补贴申报时间的通知", issuer: "北京市智慧城市基础设施与智能网联汽车协同发展工作办公室", date: "2026-11-03", themes: "数据 / AI / 算力", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202611/t20261103_4930870.html", status: "滚动核验" },
      { title: "经开区：关于支持词元驱动智能经济高质量发展的若干措施（试行）", issuer: "北京经济技术开发区管理委员会", date: "2026-08-03", themes: "AI / 大模型 / 算力 / 数据 / 场景", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202608/t20260805_4809951.html", status: "持续适用" },
      { title: "经开区：2026年人工智能行业大模型应用落地支持申报通知", issuer: "北京经济技术开发区信息技术产业局", date: "2026-07-31", themes: "AI / 大模型 / 场景", href: "https://open.beijing.gov.cn/html/yizhuang/zcqd/2026/8/1785742151631.html", status: "滚动核验" },
      { title: "经开区：关于支持人工智能原生人才发展的若干措施（AI人才八条）", issuer: "北京经济技术开发区管理委员会", date: "2026-08-18", themes: "AI / 大模型 / 人才", href: "https://kfqgw.beijing.gov.cn/ywdt/tt/cxzc/202608/t20260819_4828225.html", status: "滚动核验" },
      { title: "经开区：关于开展2026年亦城人才备案认定申报的通知", issuer: "中共北京市委经济技术开发区工委组织人事部", date: "2026-10-08", themes: "AI / 大模型 / 人才", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202610/t20261008_4892665.html", status: "滚动核验" },
      { title: "经开区：2026年亦城人才·人工智能超级个体（OPC）认定申报通知", issuer: "北京经开区工委组织人事部", date: "2026-07-08", themes: "AI / 大模型 / 人才", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202607/t20260707_4750995.html", status: "滚动核验" },
      { title: "经开区：2026年数据领域核心技术攻关补贴申报通知", issuer: "北京市智慧城市基础设施与智能网联汽车协同发展工作办公室", date: "2026-07-03", themes: "数据 / AI", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202607/t20260703_4745935.html", status: "滚动核验" },
      { title: "通州区：支持数字经济高质量发展的若干措施", issuer: "通州区经信局", date: "2026-06-22", themes: "AI / 算力 / 数据", href: "https://www.bjtzh.gov.cn/bjtz/xxfb/202606/1792651.shtml", status: "持续适用" },
      { title: "昌平区：推动“人工智能+”创新发展行动计划（2026—2028年）", issuer: "昌平区政府办", date: "2026-04-27", themes: "AI", href: "https://www.bjchp.gov.cn/cpqzf/xxgk2671/zcwj/2026042815575798679/index.html", status: "持续适用" },
      { title: "海淀区：关于全面打造OPC创业生态的若干措施", issuer: "中关村科学城管委会", date: "2026-04-08", themes: "AI / 大模型", href: "https://zyk.bjhd.gov.cn/zwdt/zcwj/202604/t20260414_4811721.shtml", status: "持续适用" },
      { title: "北京经开区：进一步加快建设全域人工智能之城实施方案（2026—2027年）", issuer: "北京经开区管委会", date: "2026-01-29", themes: "AI / 大模型 / 算力 / 数据", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202601/t20260130_4478660.html", status: "持续适用" },
      { title: "经开区：2026年具身智能产业政策相关事项申报通知", issuer: "北京经济技术开发区机器人和智能制造产业局", date: "2026-09-22", themes: "AI / 具身智能 / 机器人 / 场景", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202609/t20260921_4874528.html", status: "滚动核验" },
    ],
  },
  {
    id: "regions" as const,
    title: "外省市重点（18 项）",
    note: "优先收录上海、广东、浙江、江苏及重点城市的官方政策；外省市政策不等同于北京主体可申报。",
    policies: [
      { title: "杭州市滨江区加快推进人工智能产业高质量发展的若干政策", issuer: "杭州市滨江区人民政府", date: "2026-09-11", themes: "AI / 大模型 / Token / 算力 / 数据", href: "https://www.hzbjzx.gov.cn/data/2026/09/t20260902105056841.htm", status: "持续适用" },
      { title: "江苏省促进词元经济高质量发展行动方案（2026年）", issuer: "江苏省发展改革委、江苏省数据局", date: "2026-09-20", themes: "AI / 大模型 / Token / 算力 / 数据 / 安全", href: "https://fzggw.jiangsu.gov.cn/art/2026/9/20/art_51012_11832454.html", status: "持续适用" },
      { title: "江苏省支持人工智能创新发展有关实施方案", issuer: "江苏省发展改革委、省委网信办、省工业和信息化厅、省财政厅、省数据局", date: "2026-10-09", themes: "AI / 大模型 / Token / 算力 / 数据", href: "https://fzggw.jiangsu.gov.cn/art/2026/10/9/art_84097_11839356.html", status: "持续适用" },
      { title: "关于公开征集苏州市词元（Token）券供应商的公告", issuer: "苏州市发展和改革委员会", date: "2026-11-16", themes: "Token / 大模型服务 / 供应商备案 / 补贴", href: "https://fg.suzhou.gov.cn/szfgw/ggl/202611/300cf2107c9642b4849df1f51c64f798.shtml", status: "滚动核验" },
      { title: "深圳市打造人工智能先锋城市项目扶持计划（第二批）申请指南", issuer: "深圳市工业和信息化局", date: "2026-08-27", themes: "AI / 大模型 / 算力", href: "https://gxj.sz.gov.cn/gkmlpt/content/12/12956/post_12956819.html?jump=true", status: "滚动核验" },
      { title: "2026年第一批上海市城市数字化转型（区块链创新应用）申请类项目拟支持情况公示", issuer: "上海市数据局", date: "2026-08-24", themes: "数据 / 安全", href: "https://sdb.sh.gov.cn/gsgg/20260824/148702e0f0f74443a81b259f4582ce21.html", status: "滚动核验" },
      { title: "2026年第一批算力生态合作伙伴名单公示", issuer: "上海市数据局、上海市通信管理局", date: "2026-08-25", themes: "算力 / 数据", href: "https://sdb.sh.gov.cn/gsgg/20260825/cd1a719b889b4d8584e6cb2d5d0fbbc4.html", status: "滚动核验" },
      { title: "南京市人工智能服务商、智能体开发商征集通知", issuer: "南京市工业和信息化局", date: "2026-08-13", themes: "AI / 大模型 / 算力 / 数据 / 安全", href: "https://gxj.nanjing.gov.cn/njsjjhxxhwyh/202608/t20260813_5893091.html", status: "滚动核验" },
      { title: "广州政务人工智能与城市可信数据空间建设答复", issuer: "广州市政务服务和数据管理局", date: "2026-08-24", themes: "AI / 数据 / 安全", href: "https://zsj.gz.gov.cn/gkmlpt/content/10/10976/post_10976669.html", status: "持续适用" },
      { title: "南京市抢占人工智能发展先机专题部署", issuer: "中共南京市委、南京市人民政府", date: "2026-08-28", themes: "AI / 大模型 / 算力 / 数据", href: "https://www.nanjing.gov.cn/zgnjsjb/jrtt/202608/t20260828_5900927.html", status: "滚动核验" },
      { title: "关于印发《南京江北新区促进软件产业高质量发展的若干政策措施》的通知", issuer: "南京江北新区管理委员会", date: "2026-07-29", themes: "AI / 软件 / 算力 / 安全", href: "https://njna.nanjing.gov.cn/njsjbxqglwyh/202607/t20260731_5887148.html", status: "持续适用" },
      { title: "广东省人工智能与机器人技能大赛（2026年）通知", issuer: "广东省工业和信息化厅等部门", date: "2026-09-01", themes: "AI / 机器人 / 人才", href: "https://gxj.gz.gov.cn/yw/tzgg/content/post_10987433.html", status: "滚动核验" },
      { title: "江苏省增补2026年贸易促进计划及重点展会资金（江苏数智电商展）", issuer: "江苏省商务厅", date: "2026-09-01", themes: "AI / 产业应用 / 资金", href: "https://doc.jiangsu.gov.cn/art/2026/9/3/art_78712_11824614.html", status: "滚动核验" },
      { title: "上海市经济信息化委关于组织开展人工智能应用服务商征集工作的通知", issuer: "上海市经济和信息化委员会", date: "2026-09-11", themes: "AI / 安全 / 智能运维", href: "https://sheitc.sh.gov.cn/cyfz/20260911/efa1c634559c44d7a61e9400a63acdb8.html", status: "滚动核验" },
      { title: "关于征集2026年上海市行业高质量数据集案例的通知", issuer: "上海市数据局", date: "2026-09-07", themes: "数据 / AI / 具身智能", href: "https://dt.sheitc.sh.gov.cn/cms/slddt/2861.jhtml", status: "滚动核验" },
      { title: "市工业和信息化局关于发布2026年模型券（申领）项目（第二批）申请指南的通知", issuer: "深圳市工业和信息化局", date: "2026-09-07", themes: "AI / 大模型 / 算力 / 资金", href: "https://gxj.sz.gov.cn/szsgyhxxhjwzgkml/szsgyhxxhjwzgkml/qt/tzgg/content/post_12970192.html", status: "滚动核验" },
      { title: "深圳市工业和信息化局等关于印发《深圳市推动人工智能与应用发展行动计划（2026—2028年）》的通知", issuer: "深圳市工业和信息化局、发展改革委、科技创新局", date: "2026-09-04", themes: "AI / 大模型 / 数据 / 算力 / 安全 / 视联网", href: "https://gxj.sz.gov.cn/gkmlpt/content/12/12965/post_12965466.html", status: "持续适用" },
      { title: "深圳市龙岗区人工智能（机器人）署关于延长2026年龙岗区场景应用揭榜项目榜单征集申报受理时限的通知", issuer: "深圳市龙岗区人工智能（机器人）署", date: "2026-09-03", themes: "AI / 场景 / 机器人", href: "https://www.lg.gov.cn/xxgk/zwgk/tzgg/content/post_12966833.html", status: "滚动核验" },
    ],
  },
];

const tailoredBriefs: Record<string, Pick<PolicyWithBrief, "summary" | "businessImpact" | "complianceImpact" | "action">> = {
  "新一代人工智能国家科技重大专项2027年度第一批公开项目申报指南": { summary: "科技部发布2027年度第一批新一代人工智能国家科技重大专项公开项目指南，申报期为2026年12月4日10:00至12月27日12:00，通过国家科技管理信息系统提交；项目方向、资格、预算以指南正文及附件为准。", businessImpact: "对具备研发团队、明确技术路线和项目管理能力的AI企业、高校及科研院所形成国家级研发项目机会，也可带动算力、数据、模型验证与行业场景合作。", complianceImpact: "这是竞争性科研项目申报，不是普惠补贴；申请单位、项目负责人、推荐渠道及经费安排须逐项符合指南，获批金额不得预先承诺。", action: "立即核对指南任务方向、牵头资格及附件材料；北京单位同时遵循市科委转发通知的本地组织要求，12月27日12:00前完成系统提交并留存回执。" },
  "住房城乡建设部等9部门关于实施“人工智能+城市治理”行动的意见": { summary: "住建部等9部门部署人工智能融入城市治理，涉及高质量数据集、模型与智能体、城市信息模型、感知设施、交通、物业和应急等重点场景，强调安全韧性与集约建设。", businessImpact: "城市运行平台、政务和住建系统、交通物业、应急治理可产生数据治理、模型应用、云网集成、视联网感知、智能运维和安全服务需求；这是场景与建设方向，不是直接财政补贴。", complianceImpact: "项目需遵循数据授权、网络与个人信息保护、关键信息基础设施和城市运行安全要求；不得把行动意见表述为已开放的采购或补贴窗口。", action: "按住建、交通、物业、应急与城市运行客户梳理可落地场景，准备数据来源、系统接口、安全责任和运营指标，跟踪地方年度清单及后续实施方案。" },
  "工业和信息化部办公厅关于规范互联网数据中心业务计费管理工作的通知": { summary: "工信部要求规范互联网数据中心等业务的计费管理，强化计费项目、规则、价格和账单透明度，并对人工智能智能体等复合服务计费、Token调用量、告警与账单查询提出要求。", businessImpact: "算力、云服务及模型服务商需要完善可解释计量、账单核验、用量告警和客户服务能力；Token计量透明也有利于政企采购核价和项目审计。", complianceImpact: "属于行业经营管理要求，不是补贴政策；适用服务商须按通知及主管部门后续要求完善计费规则、合同和账单留痕，不能只以内部口径替代客户可查询明细。", action: "云、IDC、算力平台和Token服务团队应盘点套餐、计费单位、复合服务拆分、用量告警及争议处理流程，留存账单样例并制定整改计划。" },
  "北京市经济和信息化局关于印发《北京市高精尖产业数据高质量发展行动计划（2026—2028年）》的通知": { summary: "北京提出到2028年建设200个高质量数据集、服务100个行业模型和智能体应用、培育100个数据赋能场景、建设10个“模数共振”空间并培育50家数据智能企业，重点覆盖高端装备、新一代信息技术、具身智能、汽车、医药、航天及材料能源等领域。", businessImpact: "数据集建设由资源归集进一步走向场景、模型、产业协同，可带动数据治理、采集标注、质量评测、授权运营、可信流通与行业模型集成；计划含支持措施方向，但本文件未给出可直接申报的统一金额和入口。", complianceImpact: "数据来源、权属授权、质量、安全治理及场景真实性是项目基础；目标数量是政府工作目标，不等于企业名额、补贴承诺或自动入选。", action: "围绕目标行业筛选链主和场景方，形成数据授权、质量标准、模型验证与运营收益闭环方案；在配套申报通知发布前，不向客户承诺额度或申报资格。" },
  "北京市科委、中关村管委会关于转发新一代人工智能国家科技重大专项2027年度第一批公开项目申报指南的通知": { summary: "北京市科委、中关村管委会转发科技部2027年度第一批新一代人工智能重大专项公开项目指南，明确北京单位按国家指南通过国家科技管理信息系统申报，受理窗口为2026年12月4日10:00至12月27日12:00。", businessImpact: "北京高校、科研院所和有研发能力的企业可围绕专项任务组织联合攻关，并带动模型、算力、数据及测试验证合作。", complianceImpact: "本地转发不改变国家指南中的资格、任务及经费规则；需核对推荐要求和附件，项目申报不等于获批或固定财政补助。", action: "市属单位与在京企业先核验国家指南和市级组织要求，准备主体证明、任务书、预算与合作材料，并在12月27日12:00前完成线上提交。" },
  "国家数据局组织实施数字经济发展“十五五”行动计划": { summary: "国家数据局发布数字经济发展“十五五”行动安排，提出到2030年数字经济核心产业增加值占GDP比重达到12.5%，重点推进数据流通规则、全国一体化算力网、国家数据基础设施、行业高质量数据集和数智服务交付。", businessImpact: "北京客户的中长期项目机会将更多由数据、算力和场景协同驱动，智能制造、数据服务机构、算力运营、数智化转型服务商和高技能人才培养均被纳入国家工作框架。", complianceImpact: "这是国家行动部署，不是面向企业的当期补贴指南；正文未形成具体申报金额、主体资格或兑现入口，不能把目标值当作企业承诺。", action: "把全国一体化算力网、行业高质量数据集、数据流通服务和智能制造转型纳入北京重点客户的年度项目储备，后续按国家与北京市专项指南核对资金和入口。" },
  "《新一代通信网建设实施方案》印发": { summary: "经国务院同意，工信部、国家网信办和国家发展改革委印发实施方案，提出到2030年建成覆盖完善、性能领先的新一代通信网，推进5G-A、万兆光网、6G、卫星互联网、工业互联网及云网融合、通感导算智一体化。", businessImpact: "通信网络升级、算力互联、工业互联网、卫星与地面网络融合及网络韧性建设将带来云网集成、网络规划、机房和设备维保、智能运维、安全保障及行业应用机会。", complianceImpact: "这是基础设施建设的国家方向，方案不等同于具体采购或补贴项目；项目机会仍需结合后续年度任务、地方清单、招标与资金文件确认。", action: "按运营商、算力设施、园区、制造业和政务客户建立云网融合/算网协同项目清单，优先准备网络现状评估、性能指标、韧性与安全运维方案。" },
  "关于印发《分布式数字身份互通互认应用规定》的通知": { summary: "国家网信办等十一部门发布分布式数字身份规则，明确身份链、可验证凭证及跨行业互认机制，鼓励数字身份用于数据授权、公共服务和智能体身份标识；规定自2027年3月1日起施行。", businessImpact: "身份认证、可信凭证、区块链基础设施、数据授权、安全审计和智能体互信服务将出现标准衔接与系统改造需求，云网集成和智能运维可参与身份链接入及安全运营。", complianceImpact: "相关服务机构需按规定接入并备案，落实密钥与商用密码要求、最小必要收集、自愿使用、数据安全和个人信息保护；规则尚未到生效日，现阶段应按正式文本做准备，不应误称已全面施行。", action: "盘点涉及企业/设备/智能体身份、授权凭证和跨系统认证的项目，预留密码应用评估、接口标准、用户告知同意与备案准备，并跟踪2027年3月1日生效前的配套要求。" },
  "关于完善数据规则 赋能人工智能创新发展的若干意见（公开征求意见稿）": { summary: "国家数据局就公开征求意见稿征求意见至2026年12月6日，围绕合法数据用于训练和推理、采集生成与衍生数据利用、数据授权和付费、输出风险及安全治理提出制度设想。", businessImpact: "数据持有/使用/经营权、训练语料授权、数据采买、模型输出治理和全流程溯源可能成为数据集、模型训练及智能体项目的共同商务与交付要素。", complianceImpact: "文件目前是公开征求意见稿，尚未生效，不得作为现行规则或申报依据；企业仍需依据现行法律、合同和既有数据安全要求开展数据处理。", action: "征求意见已于12月6日结束；该稿仍非生效规则，关注正式稿及后续配套，并继续整理数据来源、授权用途、衍生加工、训练/推理用途和输出风险控制台账。" },
  "关于发布生成式人工智能服务已备案信息的公告（2026年9月至10月）": { summary: "国家网信办公告披露2026年9—10月新增133款生成式人工智能服务备案、224款应用或功能登记，并列明服务备案信息及一款备案变更。", businessImpact: "登记备案数量与模型应用扩张意味着应用接入、上线运营和供应商选型需要同步关注备案信息；已备案模型API集成仍需核对产品实际使用的服务名称和编号。", complianceImpact: "上线应用或功能应在显著位置或产品详情页公示所用已备案/登记服务的模型名称、备案号或上线编号；涉及舆论属性或社会动员能力的服务须按属地流程备案或登记。", action: "对已上线产品和客户交付逐一核对模型服务供应商、模型名称、备案号/上线编号与公示位置，变更后及时更新产品说明及合规台账。" },
  "北京市政务服务和数据管理局关于组织开展北京市第一批可信数据空间创新发展试点暨国家数据局第二批可信数据空间创新发展试点征集工作的通知": { summary: "北京启动市级首批可信数据空间试点并择优推荐国家第二批试点，覆盖企业、行业、城市三类运营主体，试点期3年；线上申报已于12月4日截止，区级/行业推荐截至12月7日。", businessImpact: "这是把可信数据空间、高质量数据集、模型/智能体、真实场景、数据运营和收益分配串成项目的入口，适合链主、行业运营方和城市数据平台牵头，集成商、数据治理与安全团队作为交付伙伴。", complianceImpact: "原则上须由在京独立法人或指定国家级平台运营主体申报，不支持多主体联合申报；企业空间须为龙头/链主，行业空间需有资源整合能力，城市空间须获市政府同意且按全市申报；数据须有授权。试点不等于直接补贴。", action: "本轮线上申报和区级/行业推荐均已截止；已提交单位留存平台回执并跟进评审，未提交单位可把数据授权、运营机制和真实场景材料整理为下一轮储备。" },
  "北京市经济和信息化局关于印发《北京市零碳工厂培育建设工作方案（2026—2030年）》的通知": { summary: "北京以汽车、电子电器、智能装备、医药、都市工业及算力设施为重点，推动能碳核算、数字化能碳管理中心、绿电和节能改造，力争到2030年培育建设100家零碳工厂。", businessImpact: "AI、大数据、数字孪生与智能运维可用于能碳计量、生产预测优化、设备能效提升、数据中心节能和碳足迹管理，形成制造、园区和算力客户的规划、集成、改造与持续运营需求。", complianceImpact: "这是年度培育与建设方案，不是固定金额的直接补贴；各区组织申报、项目建设周期原则上不超过3年，入库后需按年度报送绩效并接受复核。", action: "筛选具备能耗计量基础、真实节能改造空间的工厂和算力设施客户，准备能源/碳基线、数字化能碳管理、绿电与改造路径、建设周期和量化绩效指标，跟踪年度区级申报。" },
  "自然资源部 国家发展改革委关于“人工智能+自然资源”的实施意见": { summary: "国家推动AI进入国土空间治理、时空地理信息、海洋、地质矿产和林草等场景，要求建设对应高质量数据集、大模型与智能体，提出2028年示范应用、2030年深度融入治理全链条目标。", businessImpact: "自然资源数据治理、遥感与时空数据、可信数据流通、行业模型、智能体、算力及场景集成服务将形成长期需求；意见提出可依托重大科技项目推动攻关，但不是当前专项申报或直接补贴。", complianceImpact: "自然资源数据和治理场景需兼顾权属、涉密、重要数据、个人信息与安全边界；项目申报和财政支持仍需对应后续专项指南。", action: "按自然资源数据集、遥感/空间智能、规划治理、一张图升级及场景落地建客户清单，持续跟踪部省联动的项目指南与数据授权规则。" },
  "国家自然科学基金委员会关于发布国家重点研发计划“重大需求导向的数学理论及应用”等重点专项2026年度项目申报指南的通知": { summary: "国家重点研发计划2026年度指南包含“人工智能的数理基础”专项，网上申报窗口为2026年11月13日8:00至12月8日16:00；具体研究方向、经费和任务以附件指南为准。", businessImpact: "面向AI基础理论、算法、数学方法和科研协同的高校、科研院所及企业可联合申报，适合已有明确研究任务和科研团队的客户。", complianceImpact: "申报单位需符合指南资格、推荐渠道和项目负责人条件；企业主体需按指南核对成立时间、独立法人和信用要求。财政额度未在通知正文中逐项披露，不应推估。", action: "立即核对附件4“人工智能的数理基础”任务方向、牵头单位条件、负责人资格与推荐渠道，并在12月8日16:00前通过国家科技管理信息系统提交。" },
  "国家数据局综合司关于组织开展第二批可信数据空间创新发展试点工作的通知": { summary: "国家数据局启动第二批可信数据空间试点，线上申报已于12月4日截止，推荐单位须于12月11日前完成推荐；试点期3年。", businessImpact: "数据空间运营、行业高质量数据集、授权运营、数据治理、安全计算和AI模型应用可以围绕真实场景组成联合交付链；政策重点是数据—模型—场景闭环，不是普惠性补贴。", complianceImpact: "不支持多主体联合申报；企业空间须由链主企业申报，城市空间需获市政府同意，数据资源须有授权；试点入选不等于直接获得资金，中央预算内投资或政策性金融支持以后续条件和评估结果为准。", action: "企业线上申报窗口已关闭；截至12月11日，符合条件的推荐单位应按国家通知完成推荐。未进入本批次的企业可整理运营机制、数据授权、安全合规、收益分配和AI应用效果材料，储备下一轮。" },
  "高质量数据集和数据标注先行先试现场会在厦门市召开": { summary: "国家数据局强调数据集建设应由真实场景和模型需求牵引，围绕需求定义、数据治理、专业标注、质量测评形成闭环，并推动专家参与和人机协同标注。", businessImpact: "行业数据集规划、数据治理、专家标注、质量评测、数据服务和模型效果验证可以打包成可验收交付；机会从“堆数据”转向“能提升模型/行业业务效果”。", complianceImpact: "数据集的质量、合法来源、授权边界、更新责任和安全控制应可验证；现场会是工作方向信号，不是独立申报通知或财政支持承诺。", action: "将数据集项目模板升级为场景需求—数据治理—标注规范—质量测评—模型验证闭环，留存授权链、版本记录、质量报告和效果指标。" },
  "全国数据标准化技术委员会2026年第二次“标准周”活动在厦门举行": { summary: "全国数据标准化工作启动多行业标准研制，并设立具身智能数据标准起草组，显示数据集、标注和行业数据治理正从项目实践走向标准化。", businessImpact: "数据标注、具身智能采集、数据质量评价、工业/气象/健康/电力数据服务商需提前建设可对接标准的交付与证据能力。", complianceImpact: "活动发布的是标准工作进展，不等同于已经生效的强制标准或申报入口；执行时应以正式标准文本和实施日期为准。", action: "建立标准跟踪表，关注具身智能及行业数据集标准草案、征求意见和正式发布节点，避免把起草方向当作现行要求。" },
  "北京市经济和信息化局关于印发《北京市具身智能机器人产业高质量发展行动方案（2026—2028年）》的通知": { summary: "北京市将具身智能作为未来产业主线，布局VLA、世界模型、强化学习、机器人软硬件、数据采集和测试评估，提出到2028年培育整机企业、建成多类工业/服务/特种应用场景并完善安全治理。", businessImpact: "机器人本体、核心部件、模型、训练数据、仿真测试、算力、场景运营与系统集成可形成联合方案；视联网、云网集成和智能运维可切入实景采集、巡检、运维和安全场景。", complianceImpact: "方案是产业行动部署，不是单项现金补贴或开放申报入口；项目应关注人机协同、现场安全、数据采集授权、设备身份和全生命周期治理。", action: "按整机/部件、模型数据、测试平台、工业场景、服务场景和特种应用筛选客户，跟踪后续项目指南、场景开放和资金实施细则。" },
  "北京市科委、中关村管委会关于转发推荐国家重点研发计划“人工智能的数理基础”等重点专项2026年度项目申报指南的通知": { summary: "北京转发推荐国家重点研发计划2026年度项目指南，含“人工智能的数理基础”专项；项目牵头单位网上申报窗口为11月13日8:00至12月8日16:00。", businessImpact: "高校、科研院所和具备研发能力的企业可围绕人工智能数学基础、算法理论和科研应用组织产学研联合攻关。", complianceImpact: "牵头单位须满足国家指南的主体、负责人和推荐渠道条件；具体任务及预算以指南附件和系统字段为准，不以转发通知推断资助额度。", action: "本批申报已于12月8日16:00截止；已提交单位留存回执并跟进评审，未提交单位关注下一批指南，不再将该窗口作为当前机会。" },
  "关于公布2026年度符合条件的OPC成长社区名单的通知": { summary: "市经信局公布17家符合2026年度中小企业服务券（第二批）OPC专项服务券条件的成长社区名单。名单明确服务生态和适用社区，不是新增现金补贴，也不代表企业自动获得服务券。", businessImpact: "OPC创业团队、服务商和园区可据名单确认服务承接社区及所在地资源，客户经理可以据此核对上架服务、企业资格和实际消费凭证。", complianceImpact: "服务券仍以第二批实施指南和政策兑现平台的企业申领条件、服务目录、额度及核销规则为准；入选社区名单不等于补贴额度或自动资格。", action: "先对照官方名单确认合作社区，再在北京市服务券平台核验上架服务及实时额度；向企业说明名单和服务券申领是两个不同环节。" },
  "北京市经济和信息化局关于组织开展北京市工业领域数据安全典型案例征集工作的通知": { summary: "北京面向工业企业及软件和信息技术服务企业征集工业数据安全管理与技术防护案例，重点是分类分级、重要数据识别备案、生命周期防护和共享、委托处理、上云及远程运维场景，材料截止12月15日。", businessImpact: "安全、云网集成、泛行业IT运维和软件服务团队可把数据分类分级、风险评估、监测整改和远程运维安全能力沉淀为可复制案例，服务工业客户的合规整改与项目招投标。", complianceImpact: "典型案例征集不是资金补贴；案例须有真实实施成效、数据来源及授权边界，材料需按要求盖章且纸电一致，严禁暴露客户敏感信息。", action: "筛选2024年以来完成的工业或软件服务项目，准备制度、目录备案、风险评估、整改闭环和场景证据；各区/产业处室推荐后于12月15日前报送。" },
  "北京市国防科学技术工业办公室关于征集2026年网络信息技术领域创新成果的通知": { summary: "北京市国防科工办征集网络信息技术创新成果，涉及人工智能、数据治理、网络安全和智能应用；申报要求需持单位介绍信现场查询，材料截止11月27日。", businessImpact: "AI、安全、数据治理、网络集成与智能运维团队可先核实征集边界和成果适配度，再判断是否具备提交条件。", complianceImpact: "具体征集内容和申报资格未在公开正文披露，不能推测支持金额或形成可直接申报的公开入口；涉及国防科技工业信息时需遵守保密与成果管理要求。", action: "由有资质人员持单位介绍信联系主管部门查询具体要求，确认保密边界和成果授权后再决定是否申报；咨询电话010-55521302。" },
  "北京经济技术开发区信息技术产业局关于开展2026年人工智能产业交流活动支持申报的通知": { summary: "经开区开放人工智能产业交流活动支持申报，申报期为11月11日至11月30日，入口为北京市政策兑现专区或经开区政策兑现综合服务平台；支持标准以办事指南或平台项目页为准。", businessImpact: "AI产业活动组织方可围绕真实产业交流、供需对接和生态活动争取政策支持；会务、宣传、行业资源与平台服务能力可形成联合方案。", complianceImpact: "公开通知正文未披露具体金额和完整资格，不能按媒体摘要或其他活动项目类推；需以官方办事指南和平台字段核实活动时间、主体、成本口径及证明材料。", action: "在11月30日前登录平台检索该项目，先下载官方办事指南核验活动范围、申报主体和可计成本，再准备合同、票据及活动成效材料；咨询010-67857878转4或010-67803290。" },
  "经开区：关于开展2026年“OPC券”专项奖励申报的通知": { summary: "经开区2026年OPC券专项奖励批次于10月26日启动、11月16日截止，官方政策库已将通知标为失效；该批次依托词元经济政策第九条，后续不再受理。", businessImpact: "该批次显示经开区将OPC支持从社区和服务券延伸到产品打样、软硬适配等创新支出奖励，但本轮已关闭；客户经理应区分该奖励与仍有效的市级OPC服务券、模型即时抵扣。", complianceImpact: "不得把本批次与常态化服务券合并或承诺继续受理；金额、资格和实际支出范围应回看办事指南及后续批次通知。", action: "本轮已截止；为下一批预备亦庄主体与固定经营场所证明、项目合同/发票和交付材料，持续关注经开区政策兑现平台的新批次。" },
  "关于公开征集苏州市词元（Token）券供应商的公告": { summary: "苏州市公开征集Token服务供应商并实行备案管理，供应商申报截止11月23日17:00；本公告是供应商入库，不是企业客户补贴申领通知。", businessImpact: "模型推理、智能体服务和Token计量供应商可通过入库触达苏州购买方；企业客户后续申领需采购名录内供应商服务并保留合同、发票和Token用量明细。", complianceImpact: "供应商需依法存续、具备模型备案或相应算力/服务资质，并保证用量计费可追溯、服务价格合理及数据安全；该政策仅适用于苏州规则下的采购，不适用于北京主体。", action: "符合条件的供应商应于11月23日17:00前按公告提交纸质与电子材料；客户经理同步核验客户属地、供应商是否入名录及合同、发票、Token计量证据，公告未给出补贴金额，暂不承诺比例或上限。" },
  "北京市政务服务和数据管理局关于组织开展2026北京市智慧城市场景创新需求清单（第六批）揭榜工作的通知": { summary: "北京第六批智慧城市场景清单开放8项真实需求，涵盖智能救助、住建大模型与智能审查、资格核验、热线智能体及党校知识服务/协同办公智能体。", businessImpact: "大模型、智能体、数据、视联网、云网集成和智能运维产线可与场景需求方联合形成一年内可验收的技术攻关和集成项目。", complianceImpact: "主体需依法设立、信用良好，允许联合体申报、需明确牵头单位，攻关周期不超过1年；这是场景揭榜，不是直接补贴承诺。", action: "于11月20日17:00前通过数智北京创新中心门户的“场景创新”栏目查看需求并提交材料，优先匹配公司已有行业案例和可验收指标。" },
  "关于发布2026年度“新一代信息通信技术创新”专项AI应用方向拟立项课题公示的通知": { summary: "北京市科委公布新一代信息通信技术创新专项AI应用方向拟立项课题名单，公示期为11月13日至11月19日；这是拟立项结果公示，不是新申报窗口。", businessImpact: "名单可用于识别北京近期重点AI课题与可能形成的项目实施、技术合作和供应链需求。", complianceImpact: "公示期异议应按通知渠道提交，拟立项不等于最终立项或拨款；勿将拟立项名单宣传为已获资金。", action: "将名单作为客户与项目线索，关注公示后的正式立项、任务书和采购信息，并核对企业参与方式。" },
  "北京市石景山区人民政府关于印发《“十五五”时期“数智石景山”发展规划》的通知": { summary: "石景山“十五五”数智规划将AI、数据集、可信数据空间和算力纳入区级数字化主线，提出数据服务平台、高质量数据集、数据要素案例、算力供给及城市治理场景等目标。", businessImpact: "数据治理、可信数据空间、行业数据集、AI平台、城市大脑、算力和智能运维均有规划牵引，可围绕区属行业客户、园区和公共服务部门梳理项目储备。", complianceImpact: "这是中长期发展规划而非当期补贴申报通知；文中目标是规划目标，不代表已形成项目预算、企业资格或兑现额度。", action: "围绕高质量数据集、司法/文博/文旅、可信空间、城市治理和算力基础设施对接本地场景，等待项目清单、专项资金和采购通知。" },
  "工业和信息化部办公厅关于加强智能体终端设备进网管理的通知": { summary: "工信部将预置智能体的手机、平板和可穿戴设备纳入适配验证、反诈评测、现网升级和分发管理要求。", businessImpact: "智能体终端、端侧模型、应用分发、云网安全和测试评估服务商将出现适配验证、版本治理、身份码和安全评测需求。", complianceImpact: "开发者要公示适配终端与系统列表，终端企业须在进网和重大升级环节履行检测、报备与安全评估义务，应用分发平台还需落实未适配应用的限制措施。", action: "将端侧智能体客户按开发者、终端厂商、分发平台和测评机构分组，优先建立适配清单、权限调用、反诈评测和OTA报备材料模板。" },
  "北京市经济和信息化局关于征集智能机器人创新产品、典型应用场景及集成应用解决方案的通知": { summary: "北京面向人形、四足、工业、服务、移动作业等机器人征集创新产品、真实场景需求和集成解决方案，材料截止11月30日。", businessImpact: "视联网感知、智能运维、云网集成、机器人本体和行业客户可联合形成产品+场景+运维方案，进入后续供需对接和典型案例编制。", complianceImpact: "这是征集和遴选事项，不是本轮固定财政补贴；产品需具备知识产权、样机和场景验证，解决方案至少包含两种不同形态和功能的机器人。", action: "在11月30日前按产品、场景或解决方案选择申报表，补齐部署案例、运维方案、数据安全说明和盖章PDF，发送至 liqi@jxj.beijing.gov.cn。" },
  "经开区：关于加快建设开源开放信创产业高地的若干措施": { summary: "经开区修订信创产业政策，覆盖AI、超级智能体、算力、开源大模型、网络安全、集成创新和平台建设，有效期至2029年12月31日。", businessImpact: "AI、大数据、安全、视联网和智能运维产线均可在信创园找到落点，研发项目最高按项目额50%支持，首试首用/中试验证最高3000万元，平台建设连续三年每年最高3000万元。", complianceImpact: "适用主体需在亦庄新城225平方公里内依法经营且信用良好；同一项目遵循从优不重复，具体兑现须等待政策兑现平台发布的申报通知。", action: "把客户按AI原生、信创适配、安全测评、开源社区、平台建设和首试首用六类建档，持续跟踪政策兑现平台入口，不提前承诺最高金额。" },
  "经开区：关于征集AI4Chip人工智能赋能集成电路项目的通知": { summary: "经开区面向集成电路相关企业征集AI4Chip研发课题，覆盖AI原生全链、智能设计、制造封测、设备材料和产业生态五个方向，项目实施期原则上不超过24个月。", businessImpact: "算力芯片、EDA、工业大模型、数字孪生、智能制造、数据集和AI辅助中试平台均有联合攻关机会，适合把AI、算力、安全和智能运维能力嵌入芯片产业链。", complianceImpact: "每家企业只能申报一个项目，支持金额待核，申报截止11月20日；需先发电子版申报书至 emica@exmoore.cn，形式审查通过后再提交盖章纸质材料。", action: "在11月20日前锁定一个主任务，准备近两年审计报告、技术路线、考核指标和经费概算，先邮件提交并留存形式审查回执。" },
  "经开区：关于延长2026年数据券补贴申报时间的通知": { summary: "经开区将2026年数据券补贴申报期延长至11月6日，允许符合条件的企业通过市级或经开区政策兑现平台补报。", businessImpact: "数据集、接口、模型数据和可信数据空间服务商可在本轮补报中补齐交易和使用凭证，形成数据治理、交易和AI应用组合客户机会。", complianceImpact: "延长通知不改变原办事指南的支持方向和材料要求；逾期未提交视为自动放弃，具体金额仍以办事指南和平台项目页为准。", action: "本轮已于11月6日截止；保留数据交易合同、发票、付款和使用证明，跟踪下一年度数据券批次和政策兑现通知。" },
  "北京市加快词元经济发展的行动方案（2026—2028年）": { summary: "北京将词元经济作为模型应用和智能体产业化的新抓手，覆盖 Token 工厂、算力适配、数据产品、智能体和工程师生态。", businessImpact: "模型服务、算力适配、数据产品、智能体交付和平台运营都可围绕词元计量、分发和消耗形成新业务入口。", complianceImpact: "行动方案是发展导向文件，不等同于当前财政补贴；具体支持比例、兑现批次和申报材料仍需配套通知。", action: "把 Token 用量、模型调用、算力合同、数据产品和智能体交付记录纳入统一台账，跟踪后续配套细则。" },
  "北京市人工智能应用服务商资源池征集通知": { summary: "北京征集人工智能应用服务商资源池，覆盖咨询规划、交付实施、运营管理、安全治理、培训测试等可交付能力。", businessImpact: "大模型、云网算力、数据、安全和智能运维等产线可通过服务商资源池和服务团获得后续场景对接机会。", complianceImpact: "申报主体须为在京独立法人或机构，具备稳定团队、项目案例和良好信用；这是资源池征集，不是直接补贴。", action: "在10月15日前按区经信主管部门要求准备服务案例、合同验收、团队与安全治理材料，避免把资源池认定误写成资金承诺。" },
  "北京市城市科技与精细化管理领域第二批揭榜挂帅任务榜单": { summary: "北京发布城市科技与精细化管理第二批揭榜挂帅任务，强调企业牵头、产学研协同、真实场景部署和可验收指标。", businessImpact: "智能运维、视联网、城市治理、数据平台和安全服务商可与高校院所及场景单位组成联合攻关团队。", complianceImpact: "参与单位原则上不超过4家，企业配套经费与财政科技经费比例不低于2:1，并承担两年维护和验收责任。", action: "在10月13日17:00前锁定榜单任务、场景用户、联合单位、预算和验收指标，通过科技项目平台提交。" },
  "工业和信息化部办公厅关于开展人工智能应用服务商培育专项行动的通知": { summary: "工信部启动人工智能应用服务商培育专项行动，建立全国服务商资源池，推动咨询规划、交付实施、运营管理和安全治理能力标准化。", businessImpact: "泛行业 IT 集成、云网算力、模型应用、安全治理和长期运维服务商可进入地方资源池、服务团和真实场景供需对接，形成跨产线联合交付机会。", complianceImpact: "该文件是服务商培育与信息报送行动，不是面向企业的直接补贴；地方资源池信息需按要求报送，服务商须将网络安全、数据安全、伦理治理和业务合规嵌入全流程。", action: "整理公司五条产线的服务商档案、典型项目、合同验收与安全治理能力，准备与北京市工信部门资源池和服务团对接。" },
  "第二批央企AI战略性高价值场景和行业高质量数据集": { summary: "国务院国资委发布第二批央企人工智能战略性高价值场景和行业高质量数据集，并同步上线 AI 开源社区、启动智能软件工厂联合筑基工程。", businessImpact: "央企高价值场景、行业数据集、智能软件与算力基础设施将形成更多上下游联合建设和场景开放机会。", complianceImpact: "本次为成果发布而非公开申报通知，具体参与方式、项目清单和采购条件需以各央企后续公告为准。", action: "梳理重点央企客户的场景与数据能力，跟踪后续场景开放、联合建设和采购信息。" },
  "北京市关于加快智能体引领发展的若干措施": { summary: "围绕基础模型、智能体原生应用、Token 经济、算力保障和安全治理推出十项措施。", businessImpact: "可关注智能体场景、Token 服务、算力券及重点项目支持。", complianceImpact: "智能体分级分类监管仍在探索，补贴和揭榜以配套通知为准。", action: "梳理智能体产品、算力和场景项目，跟进后续揭榜及券类细则。" },
  "北京市科学技术委员会、中关村科技园区管理委员会等部门关于发布2026年度“AI+”方向“揭榜挂帅”专项榜单及公开征集AI赋能生物育种方向储备课题的通知": { summary: "北京发布“AI+”方向揭榜挂帅榜单，并同步征集 AI 赋能生物育种储备课题，覆盖智慧感知安检、视频物联网络安全、人力资源智能体、科技项目管理和育种科学智能等方向。", businessImpact: "大模型、视频物联安全、智能运维、数据治理、科研智能体和生物育种团队可通过联合攻关进入真实场景，形成技术研发、集成实施和持续运营机会。", complianceImpact: "揭榜项目需全覆盖任务、具备可量化指标并接受真实场景验收，企业配套经费与财政科技经费比例不低于2:1；生物育种课题周期原则上不超过2年，具体经费以系统字段和附件为准。", action: "在9月23日18:00前筛选榜单方向，组织不超过4家联合单位，准备盖章简表、技术路线、数据合规说明、指标和配套经费证明。" },
  "北京市经济和信息化局关于开展2026年度智能工厂梯度培育行动的通知": { summary: "北京市组织基础级、先进级、卓越级和领航级智能工厂梯度培育，卓越级和领航级项目需在8月15日前完成线上申报并提交纸质材料。", businessImpact: "制造业客户的 AI 视觉、智能体、工业软件和数据治理项目可围绕智能工厂要素条件形成申报或交付方案。", complianceImpact: "申报主体需在京注册并接受现场核查；这是培育认定，不等同于财政补贴承诺。", action: "筛选已获先进级或具备申报基础的制造客户，按要素条件、场景指引和材料清单倒排准备。" },
  "北京市促进“人工智能+视听”产业高质量发展重点项目申报指南（2026年）": { summary: "面向视听技术、视听内容、视听场景等方向征集重点项目，本轮申报截止时间已由9月30日延至10月31日。", businessImpact: "多模态工具、视听大模型/智能体、AIGC 内容和智能修复项目可与广电视听客户形成申报与交付机会。", complianceImpact: "同一项目只能选择一个支持方向，需准备知识产权、投资凭证、版权、备案和播出证明等材料；延期只调整截止时间，不改变其他条件。", action: "在10月31日前按技术、内容、场景方向筛选项目，核对政策兑现入口和项目投资/版权证据。" },
  "北京市促进“人工智能+视听”产业高质量发展重点项目支持管理办法（2026—2029年）": { summary: "北京修订人工智能+视听重点项目支持管理办法，覆盖视听技术、视听内容、视听场景、视听安全和视听服务五个方向，并建立年度申报机制。", businessImpact: "视听大模型、智能体、AIGC 内容、智能修复、版权安全、数据治理和平台运维服务商可围绕年度项目申报形成持续交付机会。", complianceImpact: "技术、内容、场景方向单项支持上限最高300万元，安全、服务方向最高100万元；原则上采取事后支持，同一项目只能选择一个方向，原京广发〔2026〕27号同时废止。", action: "按五个方向重做项目归类，提前准备知识产权、版权、备案、投资和运营证明，等待年度申报指南后再确认具体入口与批次。" },
  "北京市关于征集2027年市重点工程的通知": { summary: "北京面向2027年市重点工程征集项目，将人工智能、算力基础设施、机器人、智能制造和安全应急等方向纳入投资项目储备。", businessImpact: "算力中心、数据基础设施、AI+产业重大项目、机器人和智能运维/安全应急项目可通过重点工程储备获得跨部门协调和投资统筹机会。", complianceImpact: "重点工程征集是项目储备和投资统筹机制，不等同于直接财政补贴；仍需接受项目成熟度、投资计划、规划用地和建设条件审核。", action: "为重点客户准备项目建议书、投资计划、建设条件和可研要点，按通知及系统节点完成线上填报和线下确认。" },
  "北京市经济和信息化局关于组织开展2026年度北京市先进级智能工厂（第三批）申报工作的通知": { summary: "北京启动2026年度先进级智能工厂第三批申报，要求企业已完成基础级备案并达到智能制造能力成熟度二级及以上。", businessImpact: "工业 AI、视觉质检、工业软件、网络设备、数据治理和智能运维服务商可围绕制造客户的工厂诊断、方案建设和材料准备形成项目机会。", complianceImpact: "申报主体须为在京规上工业企业，已获基础级智能工厂备案；关键装备、工业软件、操作系统、网络和数据安全风险须可控，这属于培育认定而非直接财政补贴。", action: "按各区节点倒排材料，企业先完成自评和区级初审；市级通知要求各区于11月6日前报送推荐名单及材料，申报材料和评估证据要与电子版保持一致。" },
  "北京市经济和信息化局关于印发《北京市软件和信息服务业企业重点领域安全工作指引》的通知": { summary: "北京发布软件和信息服务业重点领域安全工作指引，统筹实体安全、网络安全、数据安全和灾害防范，原2016年安全指导意见同时废止。", businessImpact: "安全服务、云网集成、智能运维、数据治理和 AI 平台运营团队可把安全生产、网络数据安全、应急响应和审计能力纳入行业交付包。", complianceImpact: "指引自2026年9月23日起实施，企业需压实安全生产主体责任，建立风险识别、隐患排查、数据安全和应急管理机制；不得以旧版指导意见作为现行依据。", action: "对现有软件、云网和 AI 项目做一次安全责任矩阵复核，补齐网络数据安全、日志留存、应急预案和供应商管理证据。" },
  "关于印发《北京市人工智能专业职称评价办法》的通告": { summary: "北京修订人工智能专业职称评价办法，设置技术研发、硬件平台、行业应用和安全治理四个方向，强化业绩成果和工程实践评价。", businessImpact: "可将 AI 研发、行业交付、平台运维和安全治理骨干纳入人才发展与客户项目资质建设，提升服务团队的可信度。", complianceImpact: "新办法自2026年7月3日起执行，同时废止2020年人工智能专业技术资格评价试行办法；职称申报应按新专业方向和标准条件准备材料。", action: "梳理公司 AI、算力、数据、安全和智能运维岗位的职称适配关系，提前准备项目业绩、知识产权、技术报告和安全治理成果。" },
  "经开区：2026年具身智能产业政策相关事项申报通知": { summary: "经开区围绕具身智能机器人十条开放年度申报，覆盖首试首用、实训场、整机推广、租赁、核心部组件流通、二次开发社区、整机保险和首台套等八类事项。", businessImpact: "机器人本体、核心部组件、实训场、场景运营、保险、二次开发和智能运维服务商均可按事项匹配客户与联合申报机会。", complianceImpact: "申报期为9月23日至10月12日，须通过北京市政策兑现专区或经开区政策兑现平台提交；具体金额、材料和认定条件以各项办事指南为准，不能从通知标题推断补贴额度。", action: "按八类事项逐项建立项目清单，核对主体注册、产品认定、场景证明、合同发票、保险凭证和测试报告，尽快完成平台提交并留存回执。" },
  "北京市公共数据资源授权运营管理办法": { summary: "明确公共数据整体授权、授权期限、定价和收益分配的管理框架。", businessImpact: "可信数据空间、北数所交易及公共数据应用成为可进入的合作方向。", complianceImpact: "须符合授权协议、使用范围和数据安全要求。", action: "评估可申请的数据场景及授权运营合作路径。" },
  "支持人工智能OPC创新发展行动方案（试行）": { summary: "支持 AI 一人公司社区建设，并配置 Token、算力和数据券等创业支持。", businessImpact: "OPC 企业可关注社区入驻、券类支持、融资和路演机会。", complianceImpact: "支持对象、额度和兑现条件以当期申报要求为准。", action: "核对企业身份与入驻资格，准备产品和融资材料。" },
  "北京市AI赋能工业互联网高质量发展实施方案（2026—2028年）": { summary: "提出工业高质量数据集、工业智能体和解决方案供应商的建设目标。", businessImpact: "行业模型、智能体和软件智能化项目可争取相关支持。", complianceImpact: "项目需满足工业场景、数据质量和验收要求。", action: "围绕制造业客户形成可验收的数据集或智能体方案。" },
  "2026年高精尖产业发展项目资金实施指南（第一批）": { summary: "明确算力券、模型、软件智能化和服务券等资金支持方向。", businessImpact: "可按机构、行业模型、开源和备案模型等路径匹配资助。", complianceImpact: "该类指南具有批次与截止期，须以当期申报通知为准。", action: "核对申报主体、备案情况和项目材料，持续跟踪下一批指南。" },
  "2026年北京市高精尖产业发展项目资金和支持中小企业发展资金实施指南（第二批）": { summary: "第二批实施指南将人工智能高质量数据集建设奖励、Token 实际使用补贴和 OPC 全栈服务券纳入同一批次。数据集首次交易奖励最高 100 万元、累计最高 200 万元；Token 按认定费用最高 30% 补贴、单项目最高 1000 万元；OPC 三个月 Token、算力、数据消费达到 1000 元后可申请全额补贴，单家最高 10 万元。", businessImpact: "模型应用客户、工业数据集建设单位、OPC 企业和服务商均有明确切入口，适合把 Token 订单、数据交易和服务券产品放进同一客户清单。", complianceImpact: "申报主体须在京且无失信惩戒，同一单位原则上只能获得 2026 年高精尖项目资金一个方向支持；同一项目不得重复获得市级财政支持。", action: "在 8 月 31 日 17:30 前按方向锁定项目，分别准备 Token 账单和非关联方证明、数据集合规交易凭证或 OPC 三个月消费流水，并通过北京市政策兑现专区提交。" },
  "北京经开区：进一步加快建设全域人工智能之城实施方案（2026—2027年）": { summary: "提出建设全域人工智能之城，覆盖企业集聚、开发者、Token 和 OPC 生态。", businessImpact: "经开区落地企业可关注模型券、社区和产业场景机会。", complianceImpact: "需结合注册地、项目落地和区级具体兑现规则判断。", action: "评估亦庄落地可行性，并对接对应园区和场景资源。" },
  "经开区：2026年亦城人才·人工智能超级个体（OPC）认定申报通知": { summary: "经开区将人工智能超级个体纳入亦城人才体系，2026年申报窗口为7月9日至8月10日。", businessImpact: "符合条件的 AI 核心负责人和小团队可获得人才认定、奖励及企业服务配套，适合纳入 OPC 客户筛选。", complianceImpact: "申报人只能依托一个主体，主体须在经开区依法经营并按办事指南提交材料。", action: "今天优先检查申报状态、主体实地办公和团队人数等条件，逾期不再受理。" },
  "经开区：2026年数据领域核心技术攻关补贴申报通知": { summary: "经开区面向数据领域核心技术攻关项目开展2026年申报，窗口为7月6日至8月14日，统一通过政策兑现平台提交。", businessImpact: "数据基础设施、数据流通、数据安全和 AI 数据应用项目可寻找联合申报或交付机会。", complianceImpact: "具体支持方向、材料和金额以附件办事指南及平台项目页为准，不从通知标题推断补贴额度。", action: "在8月14日前核对办事指南、项目边界、预算和数据合规材料，联系经开区政策申报窗口。" },
  "北京市科委等单位关于发布2026年度AI+气象“揭榜挂帅”专项榜单的通知": { summary: "市科委、中关村管委会与市气象局围绕首都及京津冀极端天气预报发布3个 AI+气象榜单，覆盖0—6小时短临、0—72小时短期和15—60天次季节预测。", businessImpact: "气象模型、时空数据、算力平台和行业应用团队可联合申报，适合把模型研发、示范应用和防灾减灾场景打包推进。", complianceImpact: "申报不设注册年限、年龄、学历和职称门槛，但需覆盖榜单任务、企业配套经费与财政科技经费不低于2:1，并接受真实场景验收。", action: "在9月4日18:00前锁定榜单方向、联合单位和示范用户，准备盖章简表、技术路线、量化指标及配套经费证明。" },
  "北京市科委、中关村管委会关于转发新一代人工智能国家科技重大专项2026年度“以赛代评”公开项目申报指南的通知": { summary: "北京市转发新一代人工智能国家科技重大专项“以赛代评”公开项目指南，要求通过国家科技管理信息系统公共服务平台在线填报。", businessImpact: "具备基础模型、智能体、算法和应用研发能力的企业、高校及科研院所可关注国家重大专项公开赛道与联合攻关机会。", complianceImpact: "附件材料须全部电子扫描上传；受理时间为8月10日10:00至9月4日16:00，项目边界和资助方式以科技部原指南为准。", action: "先回读科技部原指南，确认项目赛道、牵头资格和附件清单，再在国家科技管理信息系统完成单位审核和提交。" },
  "北京市科委、中关村管委会关于征集2026年“人工智能+新材料”创新发展储备课题的通知": { summary: "面向材料智能研发服务能力提升和 AI 赋能关键产品开发，征集企业牵头的“人工智能+新材料”储备课题。", businessImpact: "材料数据计算、数据治理、专业模型、智能实验室和材料研发 CRO 服务商可与材料、装备、器件企业形成联合方案。", complianceImpact: "每家企业限报1项，企业配套经费与科技经费比例不低于2:1，支持周期和金额须登录科技计划综合管理平台查看；8月20日17:00截止。", action: "本轮已截止；保留课题方案、材料数据与知识产权证据，跟踪下一批 AI+新材料储备课题或正式立项通知。" },
  "经开区：关于支持词元驱动智能经济高质量发展的若干措施（试行）": { summary: "经开区以“词元”作为智能经济政策抓手，覆盖算力、数据券、模型聚合、场景消耗、OPC 券和智能体支付沙盒。", businessImpact: "算力运营、数据交易、模型聚合、智能体交付、具身智能和汽车制造等企业可从基础设施、服务中台和场景应用三条链路切入。", complianceImpact: "政策适用于亦庄新城225平方公里内依法经营主体，有效期至2030年12月31日；同一项目遵循从优不重复，智能体支付和数据流通仍需监管沙盒及合规验证。", action: "按算力、数据、平台、场景和 OPC 五类机会建立客户清单，等待配套兑现细则后再确认申报入口和材料。" },
  "经开区：2026年人工智能行业大模型应用落地支持申报通知": { summary: "经开区面向行业大模型应用落地开展2026年项目支持申报，官方窗口为7月31日至8月19日。", businessImpact: "医疗健康、商业航天、汽车制造等行业模型应用客户可围绕实际部署、调用消耗和场景效果形成申报或交付项目。", complianceImpact: "本轮已截止；支持方向、金额和材料以办事指南及政策兑现平台项目页为准，不能从通知标题推断补贴额度。", action: "本轮已截止；保存项目合同、模型调用和场景验收材料，跟踪经开区下一轮行业模型应用支持。" },
  "经开区：关于支持人工智能原生人才发展的若干措施（AI人才八条）": { summary: "经开区发布 AI 原生人才专项政策，覆盖顶尖科学家、产业精英、OPC、实习生、前沿部署工程师和产业交流生态。", businessImpact: "AI 原生创业团队、模型企业、高校和开发者社区可围绕人才引育、创业启动、算力集群、研发空间和产业场景对接形成服务机会。", complianceImpact: "官方发布信息披露产业精英最高500万元、OPC个人最高50万元和活动支持最高100万元，但具体认定条件、兑现批次和申请入口仍以正式政策文件及通知为准。", action: "先按顶尖人才、产业精英、OPC、实习生和生态活动五类建立客户清单，跟踪正式政策文本和申报批次，不提前承诺金额。" },
  "深圳市打造人工智能先锋城市项目扶持计划（第二批）申请指南": { summary: "深圳市工信局发布 2026 年人工智能先锋城市扶持计划第二批申请指南，项目包含模型券兑现、国产人工智能生态源头创新中心服务费用兑现。", businessImpact: "深圳本地模型应用企业可围绕已备案模型服务、智能体开发和应用迁移适配形成兑现项目；模型服务商、国产软硬件适配中心也有服务费用资助机会。", complianceImpact: "申报主体和项目实施地须在深圳市（含深汕特别合作区）；模型券兑现要求模型服务已完成且购买模型服务总费用不低于50万元，具体受理时间、材料和入口以官方附件及统一信息平台为准。该政策不直接适用于北京主体。", action: "将深圳客户单独建档，先核对模型备案、非关联方服务机构、合同、发票、支付凭证和项目验收材料；待官方附件可访问后再确认申报截止日与平台入口。" },
  "2026年第一批上海市城市数字化转型（区块链创新应用）申请类项目拟支持情况公示": { summary: "上海市数据局公示2026年第一批城市数字化转型（区块链创新应用）申请类项目拟支持单位，依据《上海市城市数字化转型专项资金管理办法》组织评审。", businessImpact: "区块链存证、可信流通、数据安全和城市数字化应用服务商可围绕入选项目寻找联合交付与复制机会。", complianceImpact: "这是拟支持结果公示，不是新的申报窗口；支持范围、金额和拨付以专项资金管理办法及后续正式文件为准。", action: "关注拟支持单位及项目方向，按数据安全、可信空间和城市治理场景建立合作清单。" },
  "2026年第一批算力生态合作伙伴名单公示": { summary: "上海市数据局、上海市通信管理局公布第一批算力生态合作伙伴38家，分为算力供给方、算力应用方和平台共建方。", businessImpact: "算力供给、算力应用、平台共建三类生态伙伴可形成算力调度、行业模型部署和平台运营合作机会。", complianceImpact: "名单公示不等同于财政补贴或采购承诺，合作条件和后续项目机会需以主管部门及入选单位公告为准。", action: "按供给、应用、平台三类筛选潜在伙伴，跟踪上海算力生态后续采购、场景开放和合作通知。" },
  "南京市人工智能服务商、智能体开发商征集通知": { summary: "南京市工信局面向甲方单位征集人工智能服务商和智能体开发商，建立“两商”资源储备库，覆盖算力数据、行业融合、安全合规和运维等服务。", businessImpact: "具备大模型、算力数据、AI一体化集成、安全合规和长效运维能力的企业，可进入南京后续项目供需匹配范围。", complianceImpact: "本轮材料申报截止2026年8月25日，征集为常态化工作，后续新增服务商可按月补充报送；需由甲方单位填报并提供合同、验收和上线证据。", action: "将现有客户项目合同、验收报告、运行截图和量化成效整理为“两商”证据包，跟踪按月补报和后续培育支持政策。" },
  "广州政务人工智能与城市可信数据空间建设答复": { summary: "广州市政数局在提案答复中披露“穗智政”政务人工智能中枢、公共数据授权运营平台和全省首个城市可信数据空间建设方向。", businessImpact: "政务智能体、轻量化模型、数据授权运营、可信数据空间和适老化智能终端形成持续场景合作机会。", complianceImpact: "提案答复属于工作部署和政策方向，不是直接财政补贴；数据开放和智能应用需遵守授权运营、数据安全与隐私保护要求。", action: "围绕政务、养老、基层治理和可信数据空间梳理可复制方案，等待后续试点、采购或场景征集公告。" },
  "南京市抢占人工智能发展先机专题部署": { summary: "南京市委理论学习中心组围绕人工智能和未来产业专题学习，提出加强算力芯片、模型、智能体、数据和人才供给，推进应用与创新创业。", businessImpact: "南京将继续把算力、模型、智能体、OPC和行业应用作为产业培育重点，适合提前布局生态伙伴和示范场景。", complianceImpact: "专题学习和工作部署不等同于已发布申报政策，具体支持额度、对象和入口需以后续正式通知为准。", action: "将南京列入外省市政策观察清单，跟踪算力基础设施、智能体应用和OPC培育的正式项目通知。" },
  "关于印发《南京江北新区促进软件产业高质量发展的若干政策措施》的通知": { summary: "南京江北新区自9月1日起实施软件产业政策，覆盖 AI+软件攻关、智算使用、首版次/首台套、国产操作系统适配和产教融合。", businessImpact: "泛行业 IT 运维、云网集成、信创适配、AI 软件和安全软件服务商可围绕最高200万元智算补贴、项目配套和适配改造形成客户机会。", complianceImpact: "政策适用于江北新区软件产业主导平台和街道，项目需就地运营或产业转化；同类政策按就高不重复执行。", action: "筛选南京及江北新区软件、信创和运维客户，核对注册/运营属地、智算使用凭证、适配投入和项目验收材料。" },
  "广东省人工智能与机器人技能大赛（2026年）通知": { summary: "广东省组织人工智能与机器人技能大赛，广州工信部门于9月1日转发，面向相关企业和个人开展宣传报名。", businessImpact: "可作为 AI、机器人、智能运维和人才生态的品牌展示与人才发现入口，适合连接广东本地客户及生态伙伴。", complianceImpact: "该事项为赛事通知，不是财政补贴或项目申报；报名资格、赛程和奖励以省级赛事原通知为准。", action: "关注省级赛事原文和报名入口，评估公司 AI、机器人及运维团队参赛或联合宣传机会。" },
  "江苏省增补2026年贸易促进计划及重点展会资金（江苏数智电商展）": { summary: "江苏省商务厅将江苏数智电商展增补纳入贸易促进计划，支持参展单位展位费，申报截止11月19日17:00。", businessImpact: "AI 软件、数据服务、智能制造和电商技术企业可借展会获取客户线索并申请展位费支持，适合与江苏本地渠道联合参展。", complianceImpact: "主体须在江苏省注册且信用良好；仅支持展位费，面积和单价有上限，补贴比例按统筹结果确定，不含运输、人员和会刊费用。", action: "在江苏政务服务完成法人注册，准备展位合同、发票和付款材料，11月19日17:00前通过省商务在线系统提交。" },
  "2026年“数据要素×”大赛全国总决赛通知": { summary: "国家数据局公布“数据要素×”大赛全国总决赛安排，入围团队须在9月16日24:00前通过赛事系统提交最终材料。", businessImpact: "数据产品、行业数据集和 AI 场景团队可借全国总决赛展示可复制成果，获得后续供需对接和推广机会。", complianceImpact: "该事项是赛事遴选，不等同于财政补贴；提交后材料不能修改，团队须确保数据权属、个人信息保护和知识产权证明完整。", action: "在9月16日24:00前完成 dataelementx.cn 线上提交，提前锁定参赛团队、案例数据和授权证明。" },
  "关于征集2026年科技服务业专项企业效能提升项目（第二批）的通知": { summary: "北京面向科技服务业企业征集效能提升项目，支持 AI、医疗健康、新材料、智能制造及大数据/大模型服务平台建设，申报截止9月23日18:00。", businessImpact: "公司 AI、数据、算力、安全和智能运维服务能力均可包装为科技服务平台、咨询交付或运营治理项目，适合与行业客户联合申报。", complianceImpact: "申报单位须为科技服务业法人，项目周期不超过1年且企业配套经费与科技经费不低于2:1；该项目金额以平台字段为准，不能预先承诺。", action: "在9月23日18:00前核对企业类型、项目周期、2:1配套经费和非关联交易材料，线上从北京市科技计划系统提交。" },
  "关于征集北京市住房城乡建设领域创新应用场景的通知": { summary: "北京住建领域公开征集 AI 视觉识别、智能规划设计、智能建造、设备预测性维护、建筑安全检测和住建高质量数据集等场景，截止时间已延至11月20日17:00。", businessImpact: "视联网、智能运维、云网集成和大模型团队可与建筑企业、物业和城市治理单位联合打造可落地示范场景。", complianceImpact: "这是场景征集与入选清单工作，不是直接财政补贴；申报主体须具备知识产权、完整解决方案和真实项目部署能力。", action: "在11月20日17:00前将盖章申报材料、电子版及场景应用证据发至官方指定邮箱；已提交的无需重复提交。" },
  "上海市经济信息化委关于组织开展人工智能应用服务商征集工作的通知": { summary: "上海组织征集人工智能应用服务商和服务团，覆盖咨询规划、交付实施、运营管理、安全治理和测试评估，材料截止9月30日。", businessImpact: "公司泛行业 IT 集成、云网算力、安全和智能运维能力可按服务商或服务团形式进入上海资源池，形成跨区域项目机会。", complianceImpact: "服务商须为境内正常经营法人或非法人组织，服务团原则上由1家牵头并联合不少于2家成员；该事项是资源池征集，不是直接补贴。", action: "在9月30日前准备营业执照、信用记录、服务手册、团队证明、案例和资质材料，并提交所在区主管部门。" },
  "关于征集2026年上海市行业高质量数据集案例的通知": { summary: "上海征集已完成并经真实业务验证的行业高质量数据集案例，覆盖医疗、教育、城市治理、制造和具身智能等领域，材料截止9月24日17:00。", businessImpact: "数据治理、可信空间、模型训练和具身智能项目可用案例申报建立行业标杆，入选后有国家项目推荐和供需对接机会。", complianceImpact: "申报单位须为数据集权属单位并承担质量、安全合规和长期维护责任，需完成上海数据集开源社区登记；不属于直接财政补贴。", action: "在9月24日17:00前完成数据集登记，取得行业主管部门或区数据局推荐，并发送 Word 与盖章 PDF。" },
  "市工业和信息化局关于发布2026年模型券（申领）项目（第二批）申请指南的通知": { summary: "深圳发布2026年模型券申领项目第二批申请指南，具体申报要求、窗口和材料以官方附件为准，建议至少提前2个工作日提交。", businessImpact: "深圳本地模型服务机构、应用企业和算力服务商可围绕 Token/API 试用和模型消费券形成客户转化。", complianceImpact: "官方通知仅确认项目启动，金额、资格和截止时间仍需回到申请指南附件核验；该政策不直接适用于北京主体。", action: "先下载并核对附件指南和企业申报端指引，确认申报截止日、统一平台、模型清单与合同发票要求后再承诺。" },
  "深圳市工业和信息化局等关于印发《深圳市推动人工智能与应用发展行动计划（2026—2028年）》的通知": { summary: "深圳发布 AI 与应用发展行动计划，提出到2028年推动 AI 与科研、产业、消费、民生、治理和全球合作六大领域深度融合。", businessImpact: "先进制造、软件服务、专业服务、视联网/城市治理、智能运维和数据平台将持续出现 AI 改造、集成与运营需求。", complianceImpact: "行动计划是发展导向文件，不等同于当前可申报资金；具体补贴和项目入口需以后续专项指南为准。", action: "按六大领域建立深圳客户与生态伙伴清单，跟踪模型券、场景示范和行业专项配套通知。" },
  "深圳市龙岗区人工智能（机器人）署关于延长2026年龙岗区场景应用揭榜项目榜单征集申报受理时限的通知": { summary: "龙岗将 2026 年 AI 与机器人场景揭榜项目材料提交截止时间由9月4日延长至9月21日18:00。", businessImpact: "AI、机器人、视联网和智能运维方案商可利用延长期与龙岗场景方联合打磨方案，争取进入区级示范项目。", complianceImpact: "延长通知仅调整材料提交时间，其他申报事项仍以龙岗区人工智能产业扶持项目指南和实施细则为准。", action: "在9月21日18:00前回读龙岗项目指南，锁定场景方、技术指标、预算和部署证明后提交。" },
  "经开区：关于开展2026年亦城人才备案认定申报的通知": { summary: "经开区启动2026年亦城人才备案认定申报，窗口为10月9日至11月20日，认定标准和支持内容以配套办事指南为准。", businessImpact: "AI、模型、算力和智能运维企业可将核心人才备案与项目落地、OPC培育和园区客户拓展结合，形成长期人才与产业服务机会。", complianceImpact: "通知明确申报平台和时间，但不直接承诺统一补贴金额；人才类别、材料、认定标准和支持内容必须以办事指南及平台字段为准。", action: "在11月20日前核对人才类别、任职/项目证明、主体注册和推荐材料，通过北京市政策兑现专区或经开区平台提交并留存回执。" },
  "江苏省支持人工智能创新发展有关实施方案": { summary: "江苏以省市联动方式支持企业、高校、科研机构和 OPC 购买智能算力及模型/人工智能服务，原则上省市支持总额不超过实际支付费用50%，单主体上限原则上不超过500万元。", businessImpact: "算力服务、Token/API、模型部署、数据服务和行业应用团队可围绕江苏主体客户设计算力消费、模型服务和联合申报方案。", complianceImpact: "适用对象和项目须在江苏省内，合同、发票、支付凭证、服务使用证明和模型登记等证据需完整；该方案不直接适用于北京主体。", action: "筛选江苏省内客户，按智能算力服务、模型/人工智能服务分别建立合同、发票、支付和使用日志台账，等待当地配套申报细则。" },
};

const policyIds: Record<string, string> = {
  "新一代人工智能国家科技重大专项2027年度第一批公开项目申报指南": "nat-ai-major-special-2027-batch1",
  "住房城乡建设部等9部门关于实施“人工智能+城市治理”行动的意见": "nat-ai-city-governance-action-2026",
  "工业和信息化部办公厅关于规范互联网数据中心业务计费管理工作的通知": "nat-idc-billing-management-2026",
  "北京市经济和信息化局关于印发《北京市高精尖产业数据高质量发展行动计划（2026—2028年）》的通知": "bj-high-quality-data-action-2026-2028",
  "北京市科委、中关村管委会关于转发新一代人工智能国家科技重大专项2027年度第一批公开项目申报指南的通知": "bj-ai-major-special-2027-batch1-referral",
  "国家数据局组织实施数字经济发展“十五五”行动计划": "nat-digital-economy-15th-action-2026",
  "《新一代通信网建设实施方案》印发": "nat-new-generation-communication-network-2026",
  "关于印发《分布式数字身份互通互认应用规定》的通知": "nat-distributed-digital-identity-2026",
  "关于完善数据规则 赋能人工智能创新发展的若干意见（公开征求意见稿）": "nat-ai-data-rules-draft-2026",
  "关于发布生成式人工智能服务已备案信息的公告（2026年9月至10月）": "nat-genai-filing-20260910",
  "北京市政务服务和数据管理局关于组织开展北京市第一批可信数据空间创新发展试点暨国家数据局第二批可信数据空间创新发展试点征集工作的通知": "bj-trusted-data-space-pilot-2026",
  "北京市经济和信息化局关于印发《北京市零碳工厂培育建设工作方案（2026—2030年）》的通知": "bj-zero-carbon-factory-plan-2026",
  "自然资源部 国家发展改革委关于“人工智能+自然资源”的实施意见": "nat-ai-natural-resources-2026",
  "国家数据局综合司关于组织开展第二批可信数据空间创新发展试点工作的通知": "nat-trusted-data-space-pilot-batch2-2026",
  "国家自然科学基金委员会关于发布国家重点研发计划“重大需求导向的数学理论及应用”等重点专项2026年度项目申报指南的通知": "nat-ai-math-foundation-rd-2026",
  "高质量数据集和数据标注先行先试现场会在厦门市召开": "nat-high-quality-dataset-pilot-progress-2026",
  "全国数据标准化技术委员会2026年第二次“标准周”活动在厦门举行": "nat-data-standards-week-embodied-ai-2026",
  "北京市经济和信息化局关于印发《北京市具身智能机器人产业高质量发展行动方案（2026—2028年）》的通知": "bj-embodied-robot-action-plan-2026",
  "北京市科委、中关村管委会关于转发推荐国家重点研发计划“人工智能的数理基础”等重点专项2026年度项目申报指南的通知": "bj-ai-math-rd-referral-2026",
  "北京市政务服务和数据管理局关于组织开展2026北京市智慧城市场景创新需求清单（第六批）揭榜工作的通知": "bj-smart-city-scenes-batch6-2026",
  "关于发布2026年度“新一代信息通信技术创新”专项AI应用方向拟立项课题公示的通知": "bj-new-generation-ict-ai-awards-2026",
  "关于公布2026年度符合条件的OPC成长社区名单的通知": "bj-opc-growth-communities-2026",
  "北京市经济和信息化局关于组织开展北京市工业领域数据安全典型案例征集工作的通知": "bj-industrial-data-security-cases-2026",
  "北京市国防科学技术工业办公室关于征集2026年网络信息技术领域创新成果的通知": "bj-defense-network-info-innovation-2026",
  "北京经济技术开发区信息技术产业局关于开展2026年人工智能产业交流活动支持申报的通知": "dist-etown-ai-industry-events-2026",
  "关于公开征集苏州市词元（Token）券供应商的公告": "reg-suzhou-token-voucher-suppliers-2026",
  "北京市石景山区人民政府关于印发《“十五五”时期“数智石景山”发展规划》的通知": "dist-shijingshan-digital-15th-plan-2026",
  "工业和信息化部办公厅关于加强智能体终端设备进网管理的通知": "nat-agent-terminal-network-access-2026",
  "中共中央办公厅 国务院办公厅关于推动科技创新和产业创新深度融合的意见": "nat-science-industry-integration-2026",
  "国务院办公厅关于适应人工智能技术发展助力构建就业友好型发展方式的意见": "nat-ai-employment-friendly-2026",
  "工业和信息化部办公厅关于开展人工智能应用服务商培育专项行动的通知": "nat-ai-service-providers-2026",
  "2026年工业和信息化领域创新任务揭榜挂帅工作通知": "nat-2026-innovation-challenge",
  "第二批央企AI战略性高价值场景和行业高质量数据集": "nat-2026-soe-ai-scenarios",
  "智能体互信互联互操作全球合作倡议": "nat-agent-interoperability",
  "手机端侧生成式人工智能服务已备案信息公告（7款）": "nat-mobile-genai-filing-202607",
  "关于推动互联网基础资源高质量发展的指导意见": "nat-internet-infrastructure",
  "生成式AI服务已备案信息公告（2026年5—6月）": "nat-genai-filing-20260506",
  "数据产权登记工作指引（试行）": "nat-data-property-registration",
  "《人工智能 智能体互联》系列7项国家标准": "nat-agent-standards",
  "“人工智能+信息通信”创新发展实施意见（2026—2028年）": "nat-ai-telecom-2026",
  "关于推进行业高质量数据集建设行动的实施方案": "nat-industry-datasets",
  "2026年数字经济发展工作要点": "nat-digital-economy-2026",
  "生成式AI服务已备案信息公告（2026年3—4月）": "nat-genai-filing-20260304",
  "智能体规范应用与创新发展实施意见": "nat-agent-development",
  "关于举办2026年“数据要素×”大赛的通知": "nat-data-factor-contest-2026",
  "人工智能拟人化互动服务管理暂行办法": "nat-anthropomorphic-ai",
  "关于促进人工智能与能源双向赋能的行动方案": "nat-ai-energy",
  "关于开展普惠算力赋能中小企业发展专项行动的通知": "nat-inclusive-compute-sme",
  "人工智能科技伦理审查与服务办法（试行）": "nat-ai-ethics-review",
  "关于组织开展国家算力互联互通节点建设工作的通知": "nat-compute-interconnection",
  "“人工智能+制造”专项行动实施意见": "nat-ai-manufacturing",
  "2026年“数据要素×”大赛全国总决赛通知": "nat-data-factor-finals-2026",
  "北京市关于加快智能体引领发展的若干措施": "bj-agent-measures",
  "北京市加快词元经济发展的行动方案（2026—2028年）": "bj-token-economy-action-2026",
  "北京市人工智能应用服务商资源池征集通知": "bj-ai-service-provider-pool-2026",
  "北京市城市科技与精细化管理领域第二批揭榜挂帅任务榜单": "bj-city-science-fine-management-bang-2026",
  "北京市公共数据资源授权运营管理办法": "bj-public-data-operation",
  "2026智慧城市场景创新需求（第四批）及智慧教育专项揭榜": "bj-smart-city-demand-202604",
  "2026年第三批AI赋能新型工业化高质量数据集需求清单": "bj-industrial-dataset-demand-202603",
  "推动高精尖产业深化产教融合行动方案（2026—2028年）": "bj-industry-education-2026",
  "支持人工智能OPC创新发展行动方案（试行）": "bj-ai-opc",
  "北京市AI赋能工业互联网高质量发展实施方案（2026—2028年）": "bj-ai-industrial-internet",
  "北京市智能眼镜产业高质量发展行动方案（2026—2030年）": "bj-smart-glasses",
  "北京市2026年推动经济稳中有进的若干措施": "bj-economic-measures-2026",
  "2026年高精尖产业发展项目资金实施指南（第一批）": "bj-high-tech-fund-202601",
  "2026年北京市高精尖产业发展项目资金和支持中小企业发展资金实施指南（第二批）": "bj-high-tech-fund-202602",
  "促进商业卫星遥感数据资源开发利用的若干措施（2026—2030年）": "bj-satellite-data",
  "北京人工智能创新高地建设行动计划": "bj-ai-innovation-highland",
  "关于征集2026年科技服务业专项企业效能提升项目（第二批）的通知": "bj-tech-service-efficiency-2026-batch2",
  "关于征集北京市住房城乡建设领域创新应用场景的通知": "bj-housing-ai-scenes-2026",
  "北京市经济和信息化局关于征集智能机器人创新产品、典型应用场景及集成应用解决方案的通知": "bj-smart-robot-products-scenes-2026",
  "通州区：支持数字经济高质量发展的若干措施": "dist-tongzhou-digital-economy",
  "昌平区：推动“人工智能+”创新发展行动计划（2026—2028年）": "dist-changping-ai-plus",
  "海淀区：关于全面打造OPC创业生态的若干措施": "dist-haidian-opc",
  "北京经开区：进一步加快建设全域人工智能之城实施方案（2026—2027年）": "dist-etown-ai-city",
  "北京市经济和信息化局关于开展2026年度智能工厂梯度培育行动的通知": "bj-smart-factory-gradient-2026",
  "北京市促进“人工智能+视听”产业高质量发展重点项目申报指南（2026年）": "bj-ai-audiovisual-guide-2026",
  "北京市促进“人工智能+视听”产业高质量发展重点项目支持管理办法（2026—2029年）": "bj-ai-audiovisual-management-2026",
  "北京市关于征集2027年市重点工程的通知": "bj-key-projects-2027",
  "北京市经济和信息化局关于组织开展2026年度北京市先进级智能工厂（第三批）申报工作的通知": "bj-smart-factory-advanced-2026-batch3",
  "北京市科学技术委员会、中关村科技园区管理委员会关于开展北京科学数据中心建设项目申报工作的通知": "bj-scientific-data-center-2026",
  "北京市科学技术委员会、中关村科技园区管理委员会关于征集2026年第二批重点应用场景储备项目的通知": "bj-key-scenes-2026-batch2",
  "北京新增6款已完成备案的生成式人工智能服务": "bj-genai-filing-202610",
  "北京市科学技术委员会、中关村科技园区管理委员会关于公开征集2026年度AI赋能网络安全防御领域储备课题的通知": "bj-ai-cybersecurity-defense-2026",
  "关于公开征集人工智能领域颠覆性技术方向储备课题的通知": "bj-ai-disruptive-tech-2026",
  "北京市经济和信息化局关于印发《北京市软件和信息服务业企业重点领域安全工作指引》的通知": "bj-software-security-guide-2026",
  "关于印发《北京市人工智能专业职称评价办法》的通告": "bj-ai-professional-title-2026",
  "经开区：2026年具身智能产业政策相关事项申报通知": "dist-etown-embodied-intelligence-2026",
  "北京市科委等单位关于发布2026年度AI+气象“揭榜挂帅”专项榜单的通知": "bj-ai-meteorology-bang-2026",
  "北京市科学技术委员会、中关村科技园区管理委员会等部门关于发布2026年度“AI+”方向“揭榜挂帅”专项榜单及公开征集AI赋能生物育种方向储备课题的通知": "bj-ai-plus-bang-breeding-2026",
  "北京市科委、中关村管委会关于转发新一代人工智能国家科技重大专项2026年度“以赛代评”公开项目申报指南的通知": "bj-national-ai-contest-2026",
  "北京市科委、中关村管委会关于征集2026年“人工智能+新材料”创新发展储备课题的通知": "bj-ai-new-materials-2026",
  "经开区：2026年亦城人才·人工智能超级个体（OPC）认定申报通知": "dist-etown-opc-talent-2026",
  "经开区：2026年数据领域核心技术攻关补贴申报通知": "dist-etown-data-core-2026",
  "经开区：关于支持词元驱动智能经济高质量发展的若干措施（试行）": "dist-etown-token-economy-2026",
  "经开区：2026年人工智能行业大模型应用落地支持申报通知": "dist-etown-industry-model-2026",
  "经开区：关于支持人工智能原生人才发展的若干措施（AI人才八条）": "dist-etown-ai-native-talent-2026",
  "经开区：关于开展2026年亦城人才备案认定申报的通知": "dist-etown-yicheng-talent-2026",
  "经开区：关于加快建设开源开放信创产业高地的若干措施": "dist-etown-xinchuang-open-source-2026",
  "经开区：关于征集AI4Chip人工智能赋能集成电路项目的通知": "dist-etown-ai4chip-call-2026",
  "经开区：关于开展2026年“OPC券”专项奖励申报的通知": "dist-etown-opc-voucher-2026",
  "经开区：关于延长2026年数据券补贴申报时间的通知": "dist-etown-data-voucher-extension-2026",
  "深圳市打造人工智能先锋城市项目扶持计划（第二批）申请指南": "reg-shenzhen-ai-pioneer-2026-batch2",
  "2026年第一批上海市城市数字化转型（区块链创新应用）申请类项目拟支持情况公示": "reg-shanghai-blockchain-2026-batch1",
  "2026年第一批算力生态合作伙伴名单公示": "reg-shanghai-compute-partners-2026-batch1",
  "南京市人工智能服务商、智能体开发商征集通知": "reg-nanjing-ai-two-providers-2026",
  "广州政务人工智能与城市可信数据空间建设答复": "reg-guangzhou-ai-trusted-space-2026",
  "南京市抢占人工智能发展先机专题部署": "reg-nanjing-ai-future-industry-2026",
  "关于印发《南京江北新区促进软件产业高质量发展的若干政策措施》的通知": "reg-nanjing-jiangbei-software-2026",
  "广东省人工智能与机器人技能大赛（2026年）通知": "reg-guangdong-ai-robot-skills-2026",
  "杭州市滨江区加快推进人工智能产业高质量发展的若干政策": "reg-hangzhou-binjiang-ai-2026",
  "江苏省增补2026年贸易促进计划及重点展会资金（江苏数智电商展）": "reg-jiangsu-ai-ecommerce-expo-2026",
  "江苏省促进词元经济高质量发展行动方案（2026年）": "reg-jiangsu-token-economy-2026",
  "江苏省支持人工智能创新发展有关实施方案": "reg-jiangsu-ai-innovation-2026",
  "上海市经济信息化委关于组织开展人工智能应用服务商征集工作的通知": "reg-shanghai-ai-service-providers-2026",
  "关于征集2026年上海市行业高质量数据集案例的通知": "reg-shanghai-quality-dataset-cases-2026",
  "市工业和信息化局关于发布2026年模型券（申领）项目（第二批）申请指南的通知": "reg-shenzhen-model-voucher-claim-2026-batch2",
  "深圳市工业和信息化局等关于印发《深圳市推动人工智能与应用发展行动计划（2026—2028年）》的通知": "reg-shenzhen-ai-application-plan-2026",
  "深圳市龙岗区人工智能（机器人）署关于延长2026年龙岗区场景应用揭榜项目榜单征集申报受理时限的通知": "reg-shenzhen-longgang-ai-scenes-2026",
};

const themeCustomers: Record<string, string[]> = {
  AI: ["大模型与智能体企业", "央国企与大型企业数字化部门"],
  大模型: ["大模型与智能体企业", "AI 创业公司与 OPC"],
  算力: ["云服务与算力运营商", "芯片、服务器与数据中心企业"],
  数据: ["数据服务与数据运营机构", "网络安全、数据治理与模型评测机构"],
};

const themeScenarios: Record<string, string> = {
  AI: "人工智能产品与行业应用",
  大模型: "大模型、智能体与生成式 AI 服务",
  算力: "智算基础设施与算力服务",
  数据: "数据集建设、授权运营与数据治理",
};

const tailoredAnalysis: Record<string, Partial<PolicyAnalysis>> = {
  "nat-ai-major-special-2027-batch1": {
    opportunityLevel: "高",
    validity: "滚动事项",
    judgement: "国家专项在2027年度继续以公开项目竞争方式支持人工智能研发，当前机会取决于与指南任务方向的精确匹配、申报资格及项目组织能力，不是普惠算力或消费券。",
    customerTypes: ["高校和科研院所", "具备研发条件的AI企业", "基础模型与智能体研发团队", "产业链协同单位"],
    scenarios: ["国家人工智能重大专项申报", "基础模型与智能体技术攻关", "科研数据、算力和场景验证"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-ai-major-special-2027-batch1-referral" }],
  },
  "nat-ai-city-governance-action-2026": {
    opportunityLevel: "高",
    validity: "现行有效",
    judgement: "国家将AI、数据集与城市治理场景一体部署，意味着城市级项目将更强调数据底座、跨系统集成、安全韧性及运营闭环；意见本身不是资金申报通知。",
    customerTypes: ["住建与城市治理部门", "政务平台和城市运营商", "云网/视联网及智能运维集成商", "AI与数据安全服务商"],
    scenarios: ["城市运行与CIM平台", "交通、物业与应急智能体", "城市感知、数据集与安全运维"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-smart-city-scenes-batch6-2026" }, { type: "同主题", policyId: "bj-public-data-operation" }],
  },
  "nat-idc-billing-management-2026": {
    opportunityLevel: "高",
    validity: "现行有效",
    judgement: "国家计费管理要求将IDC、云、算力与AI智能体/Token复合计量纳入更可核验的账单和告警流程，可能同时带来服务商系统整改与政企客户采购透明度提升。",
    customerTypes: ["IDC及云算力服务商", "模型与Token服务平台", "算力采购企业", "云网集成与运维服务商"],
    scenarios: ["Token和复合服务计费", "账单查询与用量告警", "算力合同与用量审计"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-token-economy-action-2026" }, { type: "同主题", policyId: "nat-inclusive-compute-sme" }],
  },
  "bj-high-quality-data-action-2026-2028": {
    opportunityLevel: "高",
    validity: "现行有效",
    judgement: "北京数据高质量行动把行业数据集、模型/智能体应用和真实产业场景纳入可量化目标，并强调模数协同；近期重点是形成可验证项目储备，具体财政兑现仍须等待实施细则。",
    customerTypes: ["行业链主及制造业客户", "高质量数据集建设运营方", "大模型与智能体企业", "数据治理、安全和云网集成商"],
    scenarios: ["高质量行业数据集建设", "数据集驱动模型/智能体应用", "模数共振空间与可信流通"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-industry-datasets" }, { type: "同主题", policyId: "bj-embodied-robot-action-plan-2026" }, { type: "同主题", policyId: "bj-public-data-operation" }],
  },
  "bj-ai-major-special-2027-batch1-referral": {
    opportunityLevel: "高",
    validity: "滚动事项",
    judgement: "北京已为国家人工智能重大专项2027年度第一批公开项目明确本地组织申报安排，窗口短、竞争性强，客户应首先核验指南任务与单位资格。",
    customerTypes: ["在京高校和科研院所", "具备研发条件的AI企业", "基础模型和智能体团队", "科研合作单位"],
    scenarios: ["重大专项项目申报", "AI模型/算法研发", "科研项目联合申报与验证"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-ai-major-special-2027-batch1" }],
  },
  "nat-digital-economy-15th-action-2026": {
    opportunityLevel: "高",
    validity: "现行有效",
    judgement: "国家十五五数字经济行动把数据流通、全国算力网、高质量数据集和智能制造并列推进，方向是数据—算力—场景的体系化供给，不是单项企业补贴。",
    customerTypes: ["数据服务与可信空间运营机构", "算力与云服务商", "行业大模型及智能制造企业", "数智化转型服务商"],
    scenarios: ["全国一体化算力网和数据基础设施", "行业高质量数据集与数据服务", "智能制造与数智化转型"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-industry-datasets" }, { type: "同主题", policyId: "nat-trusted-data-space-pilot-batch2-2026" }, { type: "同主题", policyId: "bj-ai-industrial-internet" }],
  },
  "nat-new-generation-communication-network-2026": {
    opportunityLevel: "高",
    validity: "现行有效",
    judgement: "国家把通信网络升级与云网融合、算力互联、工业互联网和安全韧性纳入同一基础设施蓝图，为通信集成、智能运维与安全服务提供长期方向，但不构成具体采购或补贴承诺。",
    customerTypes: ["电信运营商与通信设备企业", "算力与数据中心运营商", "云网集成和智能运维服务商", "网络安全与行业数字化客户"],
    scenarios: ["算网协同与算力互联", "工业互联网和园区云网升级", "网络韧性、安全与自主运维"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-ai-telecom-2026" }, { type: "同主题", policyId: "nat-compute-interconnection" }, { type: "同主题", policyId: "bj-ai-industrial-internet" }],
  },
  "nat-distributed-digital-identity-2026": {
    opportunityLevel: "高",
    validity: "滚动事项",
    judgement: "分布式数字身份规则把统一身份、可验证凭证、数据授权与智能体身份纳入可信基础设施，当前应按2027年3月生效节点准备，不能误当成已经全面施行的现行义务。",
    customerTypes: ["身份认证与密码服务机构", "网络安全和数据治理服务商", "云网集成与平台运营商", "智能体和行业平台企业"],
    scenarios: ["企业/设备/智能体可信身份", "跨平台凭证验证与数据授权", "商用密码与身份链安全运营"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-agent-standards" }, { type: "同主题", policyId: "nat-data-property-registration" }, { type: "同主题", policyId: "bj-public-data-operation" }],
  },
  "nat-ai-data-rules-draft-2026": {
    opportunityLevel: "高",
    validity: "滚动事项",
    judgement: "国家数据局公开征求意见稿把数据权属、授权流通、人工智能训练推理、付费利用和输出风险治理纳入规则完善议程；它是制度趋势信号，不是已生效的规则。",
    customerTypes: ["大模型与智能体企业", "高质量数据集建设运营方", "数据合规与安全服务商", "数据持有及授权运营单位"],
    scenarios: ["训练/推理数据授权与溯源", "数据采购和合同条款治理", "模型输出风险与安全评估"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-industry-datasets" }, { type: "同主题", policyId: "nat-data-property-registration" }, { type: "同主题", policyId: "bj-public-data-operation" }],
  },
  "nat-genai-filing-20260910": {
    opportunityLevel: "高",
    validity: "滚动事项",
    judgement: "备案与登记数据表明生成式AI服务持续扩容，监管重点同时覆盖直接模型服务和API调用形成的应用/功能，客户上线与模型接入应把备案信息公示纳入交付检查。",
    customerTypes: ["大模型与智能体企业", "应用开发及软件服务商", "网络安全与合规服务机构", "政企数字化部门"],
    scenarios: ["生成式AI服务备案", "API集成应用登记与信息公示", "模型供应商和备案状态核验"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-anthropomorphic-ai" }, { type: "同主题", policyId: "bj-ai-professional-title-2026" }],
  },
  "bj-trusted-data-space-pilot-2026": {
    opportunityLevel: "高",
    validity: "滚动事项",
    judgement: "北京将国家试点要求落到市级征集，关键门槛是运营主体与数据授权、可持续高价值场景、跨主体生态和可量化数据/AI应用成效；申报项目不是直接补贴。",
    customerTypes: ["北京产业链链主企业", "行业或城市数据空间运营方", "高质量数据集与数据服务商", "数据安全、云网和AI集成服务商"],
    scenarios: ["企业/行业/城市可信数据空间", "高质量数据集可信流通与模型训练", "数据空间运营和场景价值闭环"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-trusted-data-space-pilot-batch2-2026" }, { type: "同主题", policyId: "nat-industry-datasets" }, { type: "同主题", policyId: "bj-public-data-operation" }],
  },
  "bj-zero-carbon-factory-plan-2026": {
    opportunityLevel: "高",
    validity: "现行有效",
    judgement: "北京把智能化能碳管理、AI/大数据/数字孪生、算力设施节能和工厂设备改造纳入零碳工厂培育，需求更像跨年度系统集成与运营，不是单次补贴窗口。",
    customerTypes: ["制造业与算力设施运营方", "能碳平台和工业软件企业", "AI/数字孪生与设备运维服务商", "绿色能源和节能改造服务商"],
    scenarios: ["工厂/算力设施能碳管理", "AI驱动生产和设备能效优化", "零碳工厂年度建设与绩效运营"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-smart-factory-gradient-2026" }, { type: "同主题", policyId: "bj-ai-industrial-internet" }, { type: "上位依据", policyId: "nat-ai-energy" }],
  },
  "nat-ai-natural-resources-2026": {
    opportunityLevel: "高",
    judgement: "国家以自然资源高价值场景驱动AI落地，并把高质量数据集、大模型、智能体和一张图升级联动起来；政策强调国家任务与场景示范，不构成当期企业补贴。",
    customerTypes: ["自然资源与测绘遥感单位", "时空数据和数据治理服务商", "大模型与智能体企业", "城市治理、云网与安全集成商"],
    scenarios: ["国土空间一张图智能化", "时空地理/海洋/矿产AI", "自然资源数据集与可信流通"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-industry-datasets" }, { type: "同主题", policyId: "bj-public-data-operation" }],
  },
  "nat-ai-math-foundation-rd-2026": {
    opportunityLevel: "高",
    judgement: "国家重点研发计划把人工智能数理基础单列专项，机会集中于科研攻关和研发协作；不是普惠性算力或模型消费券。",
    customerTypes: ["高校和科研院所", "AI基础算法与数学研究团队", "具备科研条件的科技企业"],
    scenarios: ["AI数理基础项目申报", "产学研联合攻关", "科研数据与模型验证"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-science-industry-integration-2026" }],
  },
  "nat-high-quality-dataset-pilot-progress-2026": {
    opportunityLevel: "高",
    judgement: "国家数据局把数据集的判定标准从规模转向真实场景适配、治理质量、专业标注和模型效果闭环，后续机会更偏向可复用的数据工程能力。",
    customerTypes: ["数据服务与数据运营机构", "大模型与智能体企业", "行业链主与大型企业", "标注与质量评测机构"],
    scenarios: ["行业高质量数据集建设", "专家标注与质量测评", "数据集驱动模型效果验证"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-industry-datasets" }, { type: "同主题", policyId: "bj-industrial-dataset-demand-202603" }],
  },
  "nat-data-standards-week-embodied-ai-2026": {
    opportunityLevel: "中",
    judgement: "具身智能数据标准进入起草协作，说明数据采集、治理、标注和评价将逐步标准化；当前是标准研制信号，不是已生效的合规要求。",
    customerTypes: ["具身智能与机器人企业", "数据标注和评测机构", "行业数据平台", "制造业和科研客户"],
    scenarios: ["具身数据采集规范", "行业数据标准研制", "数据质量与标注流程"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-industry-datasets" }, { type: "同主题", policyId: "bj-embodied-robot-action-plan-2026" }],
  },
  "bj-embodied-robot-action-plan-2026": {
    opportunityLevel: "高",
    judgement: "北京具身智能从模型和本体攻关延伸至数据采集、训练评测、真实场景和安全治理，形成系统性产业部署；现金支持仍要等后续申报细则。",
    customerTypes: ["具身智能和机器人整机/部件企业", "大模型与数据服务商", "视联网、云网集成与智能运维服务商", "工业、医疗、文旅和城市治理客户"],
    scenarios: ["VLA/世界模型与机器人训练", "工业及服务机器人场景", "机器人安全治理和运维"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-ai-natural-resources-2026" }, { type: "同主题", policyId: "dist-etown-embodied-intelligence-2026" }],
  },
  "bj-new-generation-ict-ai-awards-2026": {
    opportunityLevel: "观察",
    validity: "已截止",
    judgement: "拟立项名单可用于识别北京市AI研发方向和潜在项目合作方，但公示结果本身不等于新增申报或已拨款。",
    customerTypes: ["AI技术研发企业", "高校和科研院所", "信息通信技术服务商"],
    scenarios: ["项目合作伙伴识别", "AI课题实施与成果转化", "信息通信技术创新"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-ai-math-foundation-rd-2026" }],
  },
  "bj-ai-math-rd-referral-2026": {
    opportunityLevel: "高",
    validity: "滚动事项",
    judgement: "北京已启动国家重点研发计划人工智能数理基础专项的组织推荐，申报窗口开放至12月8日；机会集中于符合指南任务的科研攻关，不是普惠性算力或模型消费补贴。",
    customerTypes: ["高校和科研院所", "AI基础算法与数学研究团队", "具备科研条件的科技企业"],
    scenarios: ["人工智能数理基础项目申报", "产学研联合攻关", "科研数据与模型验证"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-ai-math-foundation-rd-2026" }],
  },
  "bj-smart-city-scenes-batch6-2026": {
    opportunityLevel: "高",
    validity: "滚动事项",
    judgement: "第六批智慧城市场景把大模型、智能体、数据和行业集成能力转为短周期、可验收的真实场景揭榜任务；是项目入口，不等同于已承诺财政补贴。",
    customerTypes: ["大模型与智能体企业", "泛行业 IT 集成与智能运维服务商", "数据服务和网络安全企业", "住建、民生及公共服务场景单位"],
    scenarios: ["住建工程监管大模型", "智能审查与热线智能体", "公共服务场景联合攻关"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-public-data-operation" }, { type: "上位依据", policyId: "nat-ai-service-providers-2026" }],
  },
  "nat-trusted-data-space-pilot-batch2-2026": {
    opportunityLevel: "高",
    validity: "滚动事项",
    judgement: "国家级试点将高质量数据供给、数据空间运营和AI应用闭环绑定，竞争重点是运营主体能力、授权合规和已验证的高价值场景，不是直接补贴申报。",
    customerTypes: ["行业链主与大型企业", "可信数据空间运营方", "数据服务与安全合规机构", "行业大模型和智能体企业"],
    scenarios: ["企业/行业/城市可信数据空间", "高质量数据集供给与AI训练", "数据授权运营和价值分配"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-industry-datasets" }, { type: "同主题", policyId: "nat-ai-natural-resources-2026" }],
  },
  "bj-opc-growth-communities-2026": {
    opportunityLevel: "中",
    judgement: "官方公布17家符合服务券专项条件的成长社区，形成OPC服务触点，但名单本身不是补贴资格或资金支持。",
    customerTypes: ["AI原生创业团队与OPC", "OPC成长社区运营方", "Token、算力和数据服务商"],
    scenarios: ["OPC社区入驻和服务匹配", "中小企业服务券上架与核销", "创业团队Token/算力/数据消费"],
    relatedPolicies: [{ type: "配套细则", policyId: "bj-high-tech-fund-202602" }, { type: "同主题", policyId: "bj-ai-opc" }],
  },
  "bj-industrial-data-security-cases-2026": {
    opportunityLevel: "中",
    judgement: "北京开始集中征集工业数据安全可复制案例，说明分类分级、重要数据备案、上云和远程运维正在成为产业交付能力的证明项。",
    customerTypes: ["工业企业", "软件和信息技术服务企业", "安全与数据治理服务商", "云网集成和智能运维服务商"],
    scenarios: ["工业数据分类分级和目录备案", "供应链/云/远程运维安全", "数据风险评估与整改闭环"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-software-security-guide-2026" }, { type: "同主题", policyId: "bj-ai-industrial-internet" }],
  },
  "bj-defense-network-info-innovation-2026": {
    opportunityLevel: "观察",
    validity: "滚动事项",
    judgement: "公开通知确认AI、数据治理和网络安全等征集方向，但具体对象和申报要求需持介绍信查询，当前只能作为待资格核实的项目线索。",
    customerTypes: ["网络安全与数据治理企业", "人工智能技术企业", "具备国防科技工业服务资质的单位"],
    scenarios: ["网络信息技术创新成果展示", "AI安全与智能应用成果对接"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-ai-cybersecurity-defense-2026" }],
  },
  "dist-etown-ai-industry-events-2026": {
    opportunityLevel: "中",
    validity: "滚动事项",
    judgement: "经开区对AI产业交流活动开放申报，活动运营和生态组织形成阶段性机会；资助口径须以办事指南及兑现平台为准。",
    customerTypes: ["AI产业园区和行业协会", "产业活动主办/承办单位", "AI企业服务与生态运营机构"],
    scenarios: ["AI产业交流活动组织", "供需对接与场景招商", "企业生态服务"],
    relatedPolicies: [{ type: "上位依据", policyId: "dist-etown-ai-native-talent-2026" }, { type: "同主题", policyId: "dist-etown-token-economy-2026" }],
  },
  "dist-etown-opc-voucher-2026": {
    opportunityLevel: "中",
    validity: "已截止",
    judgement: "经开区OPC券专项奖励本批次11月16日截止，反映区级政策开始覆盖OPC产品验证和软硬适配等真实支出；当前需等后续批次，不可当作开放入口。",
    customerTypes: ["亦庄人工智能领域小微企业", "OPC与AI原生创业团队", "模型、硬件适配和产品服务商"],
    scenarios: ["OPC产品打样", "软硬适配与产品验证", "AI创业服务与知识产权交易"],
    relatedPolicies: [{ type: "上位依据", policyId: "dist-etown-token-economy-2026" }, { type: "同主题", policyId: "bj-opc-growth-communities-2026" }],
  },
  "reg-suzhou-token-voucher-suppliers-2026": {
    opportunityLevel: "中",
    validity: "滚动事项",
    judgement: "苏州先通过供应商备案构建Token券可消费目录，呈现补贴政策先建服务供给名录、再核验真实Token交易的实施路径。",
    customerTypes: ["大模型与智能体服务商", "云算力和模型服务商", "苏州制造业及软件企业"],
    scenarios: ["Token服务商备案", "模型推理与智能体服务采购", "Token调用计量和补贴核验"],
    relatedPolicies: [{ type: "同主题", policyId: "reg-jiangsu-token-economy-2026" }],
  },
  "dist-shijingshan-digital-15th-plan-2026": {
    opportunityLevel: "高",
    judgement: "石景山规划把可信数据空间、高质量数据集、算力供给和城市智能治理放入“十五五”主线，体现区级政策从单点项目转向数据基础设施与行业场景协同。",
    customerTypes: ["数据服务与可信空间运营机构", "AI与行业大模型企业", "云网算力和智能运维服务商", "司法、文博、文旅及城市治理客户"],
    scenarios: ["可信数据空间建设", "高质量数据集与数据服务平台", "城市大脑和治理场景"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-public-data-operation" }, { type: "同主题", policyId: "bj-ai-industrial-internet" }],
  },
  "nat-ai-service-providers-2026": {
    opportunityLevel: "高",
    judgement: "国家层面把人工智能服务商纳入资源池、服务团和真实场景供需体系，政策重心从单点模型供给转向可交付、可运营、可治理的全链条服务能力。",
    customerTypes: ["泛行业 IT 集成与智能运维服务商", "大模型与智能体企业", "云网算力与数据服务商", "网络安全与合规服务机构"],
    scenarios: ["服务商资源池入库", "模数共振/算电协同服务团", "行业 AI 方案交付与运维"],
    relatedPolicies: [
      { type: "上位依据", policyId: "nat-agent-development" },
      { type: "同主题", policyId: "nat-inclusive-compute-sme" },
      { type: "同主题", policyId: "bj-ai-industrial-internet" },
    ],
  },
  "bj-agent-measures": {
    opportunityLevel: "高",
    judgement: "北京市级智能体支持主线已形成，场景、Token、算力和安全治理值得优先跟进。",
    customerTypes: ["大模型与智能体企业", "AI 创业公司与 OPC", "云服务与算力运营商", "央国企与大型企业数字化部门"],
    scenarios: ["智能体原生应用", "Token 与算力服务", "标杆场景建设"],
    relatedPolicies: [
      { type: "同主题", policyId: "bj-ai-opc" },
      { type: "配套细则", policyId: "bj-high-tech-fund-202601" },
      { type: "同主题", policyId: "nat-agent-development" },
    ],
  },
  "bj-ai-plus-bang-breeding-2026": {
    opportunityLevel: "高",
    judgement: "北京“AI+”揭榜挂帅把视频物联网络安全、智能体、科技管理和生物育种等具体业务问题直接转化为可验收任务，体现政策从宏观倡导转向场景化攻关。",
    customerTypes: ["大模型与智能体企业", "视频物联与网络安全服务商", "科研机构和高校", "生物育种与农业科技企业"],
    scenarios: ["视频物联安全风险感知", "人力资源/科技项目智能体", "生物育种科学智能"],
    relatedPolicies: [
      { type: "同主题", policyId: "bj-ai-meteorology-bang-2026" },
      { type: "同主题", policyId: "bj-ai-industrial-internet" },
      { type: "上位依据", policyId: "nat-agent-development" },
    ],
  },
  "bj-public-data-operation": {
    opportunityLevel: "高",
    judgement: "公共数据授权运营进入制度化阶段，数据产品、可信空间和安全治理存在合作机会。",
    customerTypes: ["数据服务与数据运营机构", "网络安全、数据治理与模型评测机构", "央国企与大型企业数字化部门"],
    scenarios: ["公共数据授权运营", "可信数据空间", "数据产品开发与交易"],
    relatedPolicies: [
      { type: "同主题", policyId: "nat-data-property-registration" },
      { type: "同主题", policyId: "bj-satellite-data" },
    ],
  },
  "bj-ai-opc": {
    opportunityLevel: "高",
    judgement: "OPC 支持体系覆盖社区、Token、算力和融资，适合轻量化 AI 创业主体重点跟进。",
    customerTypes: ["AI 创业公司与 OPC", "大模型与智能体企业", "园区、科研机构和高校"],
    scenarios: ["OPC 社区入驻", "模型与智能体创业", "Token、算力及融资支持"],
    relatedPolicies: [
      { type: "上位依据", policyId: "bj-agent-measures" },
      { type: "同主题", policyId: "dist-haidian-opc" },
      { type: "同主题", policyId: "dist-etown-ai-city" },
    ],
  },
  "bj-ai-industrial-internet": {
    opportunityLevel: "高",
    judgement: "工业数据集、工业智能体和软件智能化形成组合机会，制造业客户项目化需求较明确。",
    customerTypes: ["制造业行业客户", "央国企与大型企业数字化部门", "数据服务与数据运营机构", "大模型与智能体企业"],
    scenarios: ["工业高质量数据集", "工业智能体", "工业软件智能化"],
    relatedPolicies: [
      { type: "上位依据", policyId: "nat-ai-manufacturing" },
      { type: "配套细则", policyId: "bj-industrial-dataset-demand-202603" },
    ],
  },
  "bj-high-tech-fund-202601": {
    opportunityLevel: "高",
    judgement: "资金指南直接连接算力、模型和软件项目，但批次与申报窗口必须持续核验。",
    customerTypes: ["大模型与智能体企业", "云服务与算力运营商", "软件与信息服务企业", "AI 创业公司与 OPC"],
    scenarios: ["算力券与服务券", "行业模型项目", "软件智能化项目"],
    relatedPolicies: [
      { type: "上位依据", policyId: "bj-agent-measures" },
      { type: "同主题", policyId: "bj-ai-innovation-highland" },
    ],
  },
  "bj-high-tech-fund-202602": {
    opportunityLevel: "高",
    judgement: "第二批把 Token 消费、大模型应用、高质量数据集和 OPC 服务券集中到同一申报批次，体现市级资金从基础设施支持转向可核验的应用消耗与数据价值。",
    customerTypes: ["大模型与智能体企业", "软件与信息服务企业", "制造业行业客户", "AI 创业公司与 OPC"],
    scenarios: ["Token 应用补贴", "工业高质量数据集奖励", "OPC 全栈服务券"],
    relatedPolicies: [
      { type: "上位依据", policyId: "bj-agent-measures" },
      { type: "同主题", policyId: "bj-high-tech-fund-202601" },
      { type: "同主题", policyId: "bj-ai-industrial-internet" },
    ],
  },
  "dist-etown-ai-city": {
    opportunityLevel: "高",
    judgement: "经开区提供企业落地、模型与 Token 生态组合支持，适合评估属地化项目机会。",
    customerTypes: ["AI 创业公司与 OPC", "大模型与智能体企业", "云服务与算力运营商", "园区、科研机构和高校"],
    scenarios: ["企业落地与园区合作", "模型与 Token 服务", "产业场景开放"],
    relatedPolicies: [
      { type: "同主题", policyId: "bj-agent-measures" },
      { type: "同主题", policyId: "bj-ai-opc" },
    ],
  },
  "nat-anthropomorphic-ai": {
    opportunityLevel: "观察",
    judgement: "拟人化互动服务面临专门合规约束，产品设计、内容安全和用户保护需要优先核对。",
    customerTypes: ["大模型与智能体企业", "网络安全、数据治理与模型评测机构"],
    scenarios: ["拟人化智能体服务", "内容安全与用户保护"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-agent-development" }],
  },
  "nat-ai-ethics-review": {
    opportunityLevel: "观察",
    judgement: "人工智能研发与应用项目需要关注科技伦理审查合规，尤其是高风险或敏感场景。",
    customerTypes: ["大模型与智能体企业", "园区、科研机构和高校", "网络安全、数据治理与模型评测机构"],
    scenarios: ["人工智能伦理审查", "高风险应用治理"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-anthropomorphic-ai" }],
  },
  "bj-ai-meteorology-bang-2026": {
    opportunityLevel: "高",
    judgement: "AI+气象榜单把模型研发、时空数据、算力和业务示范绑定到同一揭榜任务，适合以联合攻关方式切入。",
    customerTypes: ["大模型与智能体企业", "气象与时空数据服务商", "云服务与算力运营商", "科研机构和高校"],
    scenarios: ["极端天气短临预报", "数智融合预报", "防灾减灾示范应用"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-national-ai-contest-2026" }, { type: "同主题", policyId: "bj-agent-measures" }],
  },
  "bj-national-ai-contest-2026": {
    opportunityLevel: "高",
    judgement: "国家新一代人工智能重大专项在北京组织推荐，窗口明确且强调项目成果和电子附件完整性。",
    customerTypes: ["大模型与智能体企业", "科研机构和高校", "央国企与大型企业数字化部门"],
    scenarios: ["国家重大专项公开赛道", "基础模型与智能体研发", "产学研联合攻关"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-agent-development" }, { type: "同主题", policyId: "bj-ai-meteorology-bang-2026" }],
  },
  "bj-ai-new-materials-2026": {
    opportunityLevel: "高",
    judgement: "AI+新材料将材料数据、专业模型、智能实验室和产业化验证串成研发服务链，适合寻找跨产线联合客户。",
    customerTypes: ["新材料与高端装备企业", "大模型与智能体企业", "数据服务与数据运营机构", "科研机构和高校"],
    scenarios: ["材料专业模型", "自主实验室", "材料研发 CRO 与应用验证"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-ai-industrial-internet" }, { type: "同主题", policyId: "bj-public-data-operation" }],
  },
  "dist-etown-token-economy-2026": {
    opportunityLevel: "高",
    judgement: "经开区把词元消费、算力、数据券、模型聚合、场景应用和 OPC 券纳入一套智能经济政策框架，政策链条比单一模型券更完整。",
    customerTypes: ["云服务与算力运营商", "大模型与智能体企业", "数据服务与数据运营机构", "制造业行业客户"],
    scenarios: ["算力与数据券", "模型聚合和智能体交付", "具身智能与行业场景"],
    relatedPolicies: [{ type: "上位依据", policyId: "dist-etown-ai-city" }, { type: "同主题", policyId: "bj-high-tech-fund-202602" }],
  },
  "dist-etown-industry-model-2026": {
    opportunityLevel: "高",
    judgement: "经开区行业大模型应用支持已形成单独申报窗口，体现政策从模型供给转向行业实际落地和可验收应用。",
    customerTypes: ["大模型与智能体企业", "制造业行业客户", "汽车与新能源企业", "生物医药与商业航天企业"],
    scenarios: ["行业模型部署", "高吞吐量业务场景", "模型调用与效果验收"],
    relatedPolicies: [{ type: "上位依据", policyId: "dist-etown-token-economy-2026" }, { type: "同主题", policyId: "bj-agent-measures" }],
  },
  "dist-etown-ai-native-talent-2026": {
    opportunityLevel: "高",
    judgement: "AI人才八条把顶尖人才、产业精英、OPC、实习生和开发者生态纳入全链条支持，人才政策将成为经开区产业政策的重要入口。",
    customerTypes: ["AI 创业公司与 OPC", "大模型与智能体企业", "园区、科研机构和高校", "产业协会与开发者社区"],
    scenarios: ["AI 原生人才认定", "OPC 创业与实习", "开发者赛事和产业交流"],
    relatedPolicies: [{ type: "同主题", policyId: "dist-etown-opc-talent-2026" }, { type: "同主题", policyId: "dist-etown-token-economy-2026" }],
  },
  "reg-shenzhen-ai-pioneer-2026-batch2": {
    opportunityLevel: "高",
    judgement: "深圳已把模型服务消费与国产适配服务纳入第二批兑现窗口，体现地方政策从模型供给转向可核验的应用支出和生态服务交付。",
    customerTypes: ["深圳市内大模型与智能体企业", "模型服务机构与算力服务商", "国产软硬件适配中心", "制造业与现代服务业应用客户"],
    scenarios: ["模型券兑现", "智能体开发应用", "国产模型迁移与适配"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-agent-development" }, { type: "同主题", policyId: "bj-agent-measures" }],
  },
  "reg-nanjing-jiangbei-software-2026": {
    opportunityLevel: "高",
    judgement: "江北新区把 AI+软件、智算补贴、信创适配和运维型软件纳入同一政策包，适合泛行业 IT 运维与云网集成产线切入。",
    customerTypes: ["泛行业 IT 集成与智能运维服务商", "信创软硬件与安全软件企业", "AI 软件和智能体企业", "高校及产教融合平台"],
    scenarios: ["智算使用补贴", "国产操作系统适配", "工业软件/AI 软件攻关"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-ai-service-providers-2026" }, { type: "同主题", policyId: "bj-ai-industrial-internet" }],
  },
  "reg-guangdong-ai-robot-skills-2026": {
    opportunityLevel: "观察",
    judgement: "广东人工智能与机器人技能大赛体现地方以赛事和人才评价扩大 AI、机器人产业生态的导向，适合作为客户触达和人才品牌入口。",
    customerTypes: ["AI 与机器人企业", "智能运维和集成服务商", "职业院校与培训机构", "产业园区和行业协会"],
    scenarios: ["技能赛事参赛", "人才发现与品牌宣传", "产教融合合作"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-ai-service-providers-2026" }],
  },
  "reg-jiangsu-ai-ecommerce-expo-2026": {
    opportunityLevel: "中",
    judgement: "江苏将 AI 数智电商展纳入贸易促进资金，体现以展会和场景推广带动 AI 技术与产业渠道融合。",
    customerTypes: ["AI 软件与数据服务商", "智能制造和电商技术企业", "江苏本地渠道商", "产业园区和展会组织方"],
    scenarios: ["展位费补贴申报", "AI+电商产品展示", "渠道与客户线索拓展"],
    relatedPolicies: [{ type: "同主题", policyId: "nat-ai-service-providers-2026" }],
  },
  "nat-data-factor-finals-2026": {
    opportunityLevel: "高",
    judgement: "国家数据局把地方赛成果汇聚到全国总决赛，继续用赛事遴选数据开发利用和 AI 场景化应用，体现数据要素从资源登记走向可验证成果推广。",
    customerTypes: ["数据服务与数据运营机构", "大模型与智能体企业", "央国企与大型企业数字化部门", "科研机构和高校"],
    scenarios: ["数据要素×大赛全国总决赛", "行业数据集与 AI 应用展示", "数据产品供需对接"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-industry-datasets" }, { type: "同主题", policyId: "bj-public-data-operation" }],
  },
  "bj-token-economy-action-2026": {
    opportunityLevel: "高",
    judgement: "北京把 Token 计量、模型服务、算力适配、数据产品和智能体交付放进同一行动方案，政策信号从单点模型支持转向可计量的词元经济基础设施。",
    customerTypes: ["大模型与智能体企业", "云网算力与数据服务商", "泛行业 IT 集成与智能运维服务商", "央国企与大型企业数字化部门"],
    scenarios: ["Token 工厂和服务平台", "模型—算力适配", "数据产品与智能体交付"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-agent-measures" }, { type: "配套细则", policyId: "bj-high-tech-fund-202602" }, { type: "同主题", policyId: "dist-etown-token-economy-2026" }],
  },
  "bj-ai-service-provider-pool-2026": {
    opportunityLevel: "高",
    judgement: "北京将人工智能服务商纳入市级资源池，强调咨询、交付、运营、安全和测试等可验证能力，体现 AI 政策从模型供给转向长期服务生态。",
    customerTypes: ["泛行业 IT 集成与智能运维服务商", "大模型与智能体企业", "网络安全与合规服务机构", "云网算力与数据服务商"],
    scenarios: ["服务商资源池入库", "联合服务团", "行业 AI 平台交付与运维"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-ai-service-providers-2026" }, { type: "同主题", policyId: "bj-ai-industrial-internet" }],
  },
  "bj-city-science-fine-management-bang-2026": {
    opportunityLevel: "高",
    judgement: "城市科技与精细化管理揭榜任务把 AI、视联网、智能运维和城市治理转化为有真实用户、有验收指标的项目，适合形成联合攻关和后续集成交付。",
    customerTypes: ["智能运维和云网集成服务商", "视频物联与网络安全服务商", "大模型与智能体企业", "城市治理和公共服务客户"],
    scenarios: ["城市精细化管理", "视联网与安全感知", "AI 运维和场景验收"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-housing-ai-scenes-2026" }, { type: "上位依据", policyId: "nat-ai-service-providers-2026" }],
  },
  "bj-tech-service-efficiency-2026-batch2": {
    opportunityLevel: "高",
    judgement: "北京市把科技服务业企业效能提升项目单独列出，支持 AI、数据和智能制造服务能力进入可验收项目，政策重点从单一技术补贴转向专业服务交付能力。",
    customerTypes: ["泛行业 IT 集成与智能运维服务商", "大模型与智能体企业", "云网算力与数据服务商", "网络安全与合规服务机构"],
    scenarios: ["AI 技术服务平台建设", "行业数字化咨询与交付", "服务运营和安全治理"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-ai-service-providers-2026" }, { type: "同主题", policyId: "bj-ai-industrial-internet" }],
  },
  "bj-housing-ai-scenes-2026": {
    opportunityLevel: "高",
    judgement: "住建领域创新场景把 AI 视觉、规划设计、智能建造、设备预测性维护和建筑安全检测转化为公开场景征集，适合以试点项目切入而非等待单一补贴。",
    customerTypes: ["智能运维和云网集成服务商", "视频物联与网络安全服务商", "大模型与智能体企业", "建筑业及城市治理客户"],
    scenarios: ["施工现场视觉识别", "建筑设备预测性维护", "工程质量与安全检测", "建筑能耗优化"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-ai-industrial-internet" }, { type: "同主题", policyId: "bj-smart-city-demand-202604" }],
  },
  "reg-hangzhou-binjiang-ai-2026": {
    opportunityLevel: "高",
    judgement: "杭州滨江将研发、开源、算力券、Token 券、数据券和模型采购支持组合成 AI 产业政策包，代表重点城市从单项补贴转向全链路生态激励。",
    customerTypes: ["大模型与智能体企业", "云网算力与数据服务商", "数据服务与数据运营机构", "AI 软件与行业应用客户"],
    scenarios: ["算力和 Token 券", "数据集研发与交易", "模型采购与开源生态"],
    relatedPolicies: [{ type: "同主题", policyId: "reg-shenzhen-model-voucher-claim-2026-batch2" }, { type: "同主题", policyId: "bj-token-economy-action-2026" }],
  },
  "reg-shanghai-ai-service-providers-2026": {
    opportunityLevel: "高",
    judgement: "上海将 AI 服务商和服务团纳入市级资源池，覆盖咨询规划、系统集成、运营管理、安全治理和测试评估，体现地方对可交付服务生态的标准化建设。",
    customerTypes: ["泛行业 IT 集成与智能运维服务商", "网络安全与合规服务机构", "大模型与智能体企业", "云网算力与数据服务商"],
    scenarios: ["上海 AI 服务商资源池", "服务团联合申报", "AI 平台交付与运维"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-ai-service-providers-2026" }],
  },
  "reg-shanghai-quality-dataset-cases-2026": {
    opportunityLevel: "高",
    judgement: "上海以已完成、真实场景验证的行业高质量数据集案例作为遴选对象，并要求权属、合规和长期维护责任清晰，说明数据集正从建设任务转向可复制案例资产。",
    customerTypes: ["数据服务与数据运营机构", "大模型与智能体企业", "制造、医疗和城市治理客户", "具身智能企业"],
    scenarios: ["行业高质量数据集案例", "数据集登记与开源社区", "数据集与模型协同应用"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-industry-datasets" }, { type: "同主题", policyId: "bj-public-data-operation" }],
  },
  "reg-shenzhen-model-voucher-claim-2026-batch2": {
    opportunityLevel: "高",
    judgement: "深圳模型券第二批重新开放申领项目，地方政策继续用模型消费券降低企业试用和应用成本；具体额度和截止时间需回到官方申请指南附件核验。",
    customerTypes: ["深圳市内大模型与智能体企业", "模型服务机构与算力服务商", "制造业和现代服务业应用客户", "国产软硬件适配中心"],
    scenarios: ["模型券申领", "多模型 API/Token 试用", "行业应用模型消费"],
    relatedPolicies: [{ type: "同主题", policyId: "reg-shenzhen-ai-pioneer-2026-batch2" }, { type: "上位依据", policyId: "nat-inclusive-compute-sme" }],
  },
  "reg-shenzhen-ai-application-plan-2026": {
    opportunityLevel: "高",
    judgement: "深圳将 AI 应用扩展到科研、先进制造、软件服务、专业服务、住房建设、交通物流和治理等全域场景，形成从模型、数据到行业交付的长期需求信号。",
    customerTypes: ["大模型与智能体企业", "泛行业 IT 集成与智能运维服务商", "视频物联与网络安全服务商", "制造业与城市治理客户"],
    scenarios: ["智能制造与工业软件", "AI+专业服务", "住房建设与城市治理智能化"],
    relatedPolicies: [{ type: "上位依据", policyId: "nat-agent-development" }, { type: "同主题", policyId: "reg-shenzhen-ai-pioneer-2026-batch2" }],
  },
  "reg-shenzhen-longgang-ai-scenes-2026": {
    opportunityLevel: "高",
    judgement: "龙岗区将 AI 与机器人场景揭榜申报期限延长，说明区级政策正在通过真实应用场景吸引解决方案供给，适合客户经理围绕部署效果组织联合申报。",
    customerTypes: ["AI 与机器人企业", "视频物联与网络安全服务商", "智能运维和集成服务商", "制造业及园区客户"],
    scenarios: ["龙岗 AI/机器人场景揭榜", "机器人应用示范", "行业解决方案联合申报"],
    relatedPolicies: [{ type: "同主题", policyId: "reg-shenzhen-ai-application-plan-2026" }],
  },
  "bj-ai-audiovisual-management-2026": {
    opportunityLevel: "高",
    judgement: "新修订管理办法把视听大模型、智能体、内容生成、场景、安全和服务平台拆为可申报方向，体现视听政策从单一项目指南转向长期年度支持机制。",
    customerTypes: ["视听大模型与智能体企业", "AIGC 内容与数字人企业", "视频安全/版权与数据治理服务商", "视听集成与运维服务商"],
    scenarios: ["视听大模型与智能体", "内容生成与智能修复", "视听安全和数据治理"],
    relatedPolicies: [{ type: "上位依据", policyId: "bj-ai-audiovisual-guide-2026" }, { type: "同主题", policyId: "bj-agent-measures" }],
  },
  "bj-key-projects-2027": {
    opportunityLevel: "高",
    judgement: "市重点工程储备把 AI、算力基础设施、智能制造、机器人和安全应急纳入投资统筹，适合重大项目以规划和投资储备切入，而非只等待单项补贴。",
    customerTypes: ["算力与数据中心企业", "智能制造与工业互联网企业", "视联网/安全/应急服务商", "央国企与大型企业数字化部门"],
    scenarios: ["算力基础设施", "AI+产业重大项目", "智能制造和安全应急"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-ai-industrial-internet" }, { type: "同主题", policyId: "bj-smart-city-demand-202604" }],
  },
  "reg-jiangsu-token-economy-2026": {
    opportunityLevel: "高",
    judgement: "江苏把数据、可信空间、算力调度、词元工厂、模型服务、OPC 和词元治理放进省级行动方案，显示词元经济从北京单点政策向长三角区域体系扩展。",
    customerTypes: ["算力与云服务商", "数据服务与可信空间运营机构", "大模型/智能体企业", "OPC 与行业应用企业"],
    scenarios: ["词元工厂和统一结算", "可信数据空间", "模型、智能体与词元服务"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-token-economy-action-2026" }, { type: "同主题", policyId: "reg-hangzhou-binjiang-ai-2026" }],
  },
  "bj-smart-factory-advanced-2026-batch3": {
    opportunityLevel: "高",
    judgement: "先进级智能工厂第三批把 AI、工业软件、网络设备、数据安全和持续运维纳入同一认定体系，政策重点是制造业客户的系统性改造和可验收能力。",
    customerTypes: ["制造业及行业客户", "工业软件与智能制造服务商", "智能运维和云网集成服务商", "网络安全与数据治理服务商"],
    scenarios: ["智能工厂诊断与建设", "工业视觉和智能体", "工业网络与数据安全"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-smart-factory-gradient-2026" }, { type: "同主题", policyId: "bj-ai-industrial-internet" }],
  },
  "bj-software-security-guide-2026": {
    opportunityLevel: "高",
    judgement: "软件和信息服务业安全指引把实体安全、网络安全、数据安全和灾害防范统一纳入行业治理，安全与智能运维将从附加能力变成项目交付底线。",
    customerTypes: ["网络安全与合规服务机构", "智能运维和云网集成服务商", "大模型与智能体企业", "软件和信息服务业企业"],
    scenarios: ["安全生产与隐患排查", "网络数据安全治理", "AI 平台运营与应急响应"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-ai-service-provider-pool-2026" }, { type: "上位依据", policyId: "nat-ai-service-providers-2026" }],
  },
  "bj-ai-professional-title-2026": {
    opportunityLevel: "中",
    judgement: "人工智能职称评价将技术研发、硬件平台、行业应用和安全治理纳入同一人才评价框架，说明北京开始把 AI 工程化交付与安全治理能力纳入人才供给体系。",
    customerTypes: ["大模型与智能体企业", "智能运维和云网集成服务商", "网络安全与数据治理服务商", "制造业及行业客户"],
    scenarios: ["AI 研发人才评价", "行业应用与项目交付", "安全治理与平台运维"],
    relatedPolicies: [{ type: "同主题", policyId: "bj-ai-service-provider-pool-2026" }, { type: "同主题", policyId: "bj-ai-industrial-internet" }],
  },
  "dist-etown-embodied-intelligence-2026": {
    opportunityLevel: "高",
    judgement: "经开区具身智能政策把机器人从研发支持延伸到实训、首试首用、租赁、整机推广、核心部件流通、保险和二次开发社区，形成从产品到场景的组合式兑现入口。",
    customerTypes: ["具身智能与机器人企业", "智能制造和工业客户", "智能运维与场景集成服务商", "机器人保险、测试和实训机构"],
    scenarios: ["机器人首试首用", "实训场和二次开发社区", "整机推广与租赁", "核心部组件和首台套"],
    relatedPolicies: [{ type: "上位依据", policyId: "dist-etown-ai-city" }, { type: "同主题", policyId: "bj-key-projects-2027" }],
  },
  "dist-etown-yicheng-talent-2026": {
    opportunityLevel: "高",
    judgement: "经开区把亦城人才备案认定作为产业人才进入政策兑现体系的正式入口，AI、模型、算力和智能运维团队可通过人才认定提前建立项目与人才绑定关系。",
    customerTypes: ["大模型与智能体企业", "AI 创业公司与 OPC", "云网算力与智能运维服务商", "园区、科研机构和高校"],
    scenarios: ["亦城人才备案认定", "AI 项目人才引进", "OPC 与产业团队发展"],
    relatedPolicies: [{ type: "同主题", policyId: "dist-etown-ai-native-talent-2026" }, { type: "同主题", policyId: "dist-etown-opc-talent-2026" }],
  },
  "reg-jiangsu-ai-innovation-2026": {
    opportunityLevel: "高",
    judgement: "江苏将词元券、智能算力服务和模型/人工智能服务纳入省市联动实施方案，补贴从单纯建设投入转向可核验的算力和模型消费。",
    customerTypes: ["江苏省内模型与智能体企业", "算力与云服务商", "数据服务与可信空间运营机构", "制造业和行业应用客户"],
    scenarios: ["智能算力服务词元券", "模型服务和 Token 消费", "省市联动产业应用"],
    relatedPolicies: [{ type: "同主题", policyId: "reg-jiangsu-token-economy-2026" }, { type: "同主题", policyId: "bj-token-economy-action-2026" }],
  },
};

function unique<T>(values: T[]): T[] {
  return [...new Set(values)];
}

function mapValidity(status: PolicyBase["status"]): PolicyValidity {
  if (status === "待回核") return "待核实";
  if (status === "滚动核验") return "滚动事项";
  return "现行有效";
}

function addAnalysis(policy: Policy): PolicyAnalysis {
  const themes = policy.themes.split(" / ");
  const pending = policy.status === "待回核";
  const fallback: PolicyAnalysis = {
    validity: mapValidity(policy.status),
    opportunityLevel: pending ? "观察" : "中",
    judgement: pending
      ? "原文仍待精确回核，当前只作为政策线索观察。"
      : `该政策对${themes.join("、")}相关产品、项目或治理工作具有持续影响。`,
    customerTypes: unique(themes.flatMap((theme) => themeCustomers[theme] ?? [])).slice(0, 4),
    scenarios: unique(themes.map((theme) => themeScenarios[theme]).filter(Boolean)).slice(0, 3),
    relatedPolicies: [],
    analysisBasis: "官方事实 + 业务研判",
  };
  return { ...fallback, ...tailoredAnalysis[policy.id] };
}

function addBrief(policyBase: PolicyBase): PolicyWithBrief {
  const id = policyIds[policyBase.title];
  if (!id) throw new Error(`Missing stable policy ID: ${policyBase.title}`);
  const policy: Policy = { ...policyBase, id };
  const fallback = {
    summary: `${policy.title}明确了${policy.themes}领域的相关工作安排与支持方向。`,
    businessImpact: `企业可结合自身产品、场景或数据能力关注${policy.themes}相关机会。`,
    complianceImpact: policy.status === "待回核" ? "原文链接尚待精确回核，暂不应据此作出申报或合规判断。" : policy.status === "滚动核验" ? "公告、指南或征集事项会随批次变化，应以最新官方通知为准。" : "落实时仍应以正式原文、实施细则和当期通知为准。",
    action: policy.status === "待回核" ? "先完成官方原文回核，再评估适用性。" : "核对自身主体资格与业务关联，持续关注配套细则。",
  };
  return { ...policy, ...fallback, ...tailoredBriefs[policy.title], ...addAnalysis(policy) };
}

export const policyGroups: PolicyGroup[] = policyGroupsBase.map((group) => ({ ...group, policies: group.policies.map(addBrief) }));

export const allPolicies = policyGroups.flatMap((group) => group.policies);

export function getPolicyById(id: string) {
  return allPolicies.find((policy) => policy.id === id);
}

export const policyMetrics = {
  highOpportunity: allPolicies.filter((policy) => policy.opportunityLevel === "高").length,
  complianceAttention: allPolicies.filter((policy) => policy.judgement.includes("合规")).length,
  pendingVerification: allPolicies.filter((policy) => policy.validity === "待核实").length,
  rollingVerification: allPolicies.filter((policy) => policy.validity === "滚动事项").length,
};

export type WeeklyChange = { title: string; changeType: "新增" | "修订" | "截止" | "移出"; date: string; detail: string; href?: string; status: Policy["status"] | "已截止" | "移出" };

export const weeklyChanges: WeeklyChange[] = [
  { title: "工业和信息化部办公厅关于加强智能体终端设备进网管理的通知", changeType: "新增", date: "2026-11-06", detail: "工信部将预置智能体的手机、平板和可穿戴设备纳入适配验证、反诈风险评估、现网升级报备和应用分发管理；端侧智能体开发者、终端厂商和分发平台需完善适配与安全责任链。", href: "https://www.miit.gov.cn/jgsj/xgj/sbgl/art/2026/art_1a83077d0f334f41a00d468e56df5303.html", status: "持续适用" },
  { title: "北京市经济和信息化局关于征集智能机器人创新产品、典型应用场景及集成应用解决方案的通知", changeType: "新增", date: "2026-11-02", detail: "北京面向人形、四足、工业、服务、移动作业等机器人征集创新产品、真实场景需求和集成应用解决方案，材料须于11月30日前发送至指定邮箱；该事项用于遴选典型案例和后续供需对接，不是本轮固定财政补贴。", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202611/t20261102_4928200.html", status: "滚动核验" },
  { title: "经开区：关于延长2026年数据券补贴申报时间的通知", changeType: "修订", date: "2026-11-03", detail: "经开区将2026年数据券补贴申报期延长至11月6日，原申报方向、材料和平台入口不变；通过北京市政策兑现专区或经开区政策兑现综合服务平台提交。", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202611/t20261103_4930870.html", status: "滚动核验" },
  { title: "经开区：2026年数据券补贴申报窗口", changeType: "截止", date: "2026-11-06", detail: "延长后的经开区2026年数据券补贴申报窗口已于11月6日截止；后续关注下一批数据券通知，逾期未提交视为自动放弃。", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202611/t20261103_4930870.html", status: "滚动核验" },
  { title: "经开区：关于加快建设开源开放信创产业高地的若干措施", changeType: "新增", date: "2026-11-02", detail: "经开区修订信创产业政策，覆盖人工智能、超级智能体、算力、开源大模型、网络安全、集成创新和平台建设；研发项目按项目额不超过50%支持，首试首用/中试验证最高3000万元，政策有效至2029年12月31日，具体兑现以配套申报通知为准。", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202611/t20261104_4932421.html", status: "持续适用" },
  { title: "经开区：关于征集AI4Chip人工智能赋能集成电路项目的通知", changeType: "新增", date: "2026-11-05", detail: "经开区面向集成电路相关企业征集AI4Chip研发课题，覆盖AI原生全链、智能设计、制造封测、设备材料和产业生态五个方向；每家企业限报1项，申报截止11月20日，支持金额待核。", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/tzgg/202611/t20261106_4935603.html", status: "滚动核验" },
]; 

weeklyChanges.splice(0, weeklyChanges.length,
  { title: "北京市高精尖产业数据高质量发展行动计划（2026—2028年）", changeType: "新增", date: "2026-12-02", detail: "北京提出到2028年建设200个高质量数据集、服务100个行业模型/智能体应用、培育100个数据赋能场景、建设10个“模数共振”空间并培育50家数据智能企业；这是产业行动目标，统一金额和申报入口待配套通知，不能当作企业承诺。", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202612/t20261202_4962184.html", status: "持续适用" },
  { title: "住房城乡建设部等9部门关于实施“人工智能+城市治理”行动的意见", changeType: "新增", date: "2026-12-04", detail: "国家部署高质量数据集、人工智能/智能体、城市信息模型、感知设施及交通、物业、应急等城市治理应用，并强调安全韧性；是场景与治理方向，不是企业补贴或已发布采购清单。", href: "https://www.cac.gov.cn/2026-12/04/c_1798143423712626.htm", status: "持续适用" },
  { title: "工业和信息化部办公厅关于规范互联网数据中心业务计费管理工作的通知", changeType: "新增", date: "2026-12-04", detail: "工信部要求IDC及相关服务计费透明、可查询，对智能体复合服务、Token计量、用量告警和账单管理提出规范要求；云、IDC、算力和模型服务商应核验合同与计费系统，非补贴政策。", href: "https://www.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2026/art_251a00b61a8e40b89aca16012e059fed.html", status: "持续适用" },
  { title: "北京市科委、中关村管委会转发新一代人工智能国家科技重大专项2027年度第一批公开项目指南", changeType: "新增", date: "2026-12-04", detail: "北京发布本地组织申报通知，按科技部指南通过国家科技管理信息系统提交，窗口至12月27日12:00；项目竞争性申报，具体方向和经费以国家指南及附件为准。", href: "https://kw.beijing.gov.cn/zwgk/zcwj/202612/t20261204_4967527.html", status: "滚动核验" },
  { title: "经开区2026年人工智能产业交流活动支持申报", changeType: "截止", date: "2026-11-30", detail: "官方通知明确申报期为11月11日至11月30日，本轮活动支持申报已截止；公开正文未列统一金额，后续关注下一年度兑现指南。", href: "https://kfqgw.beijing.gov.cn/zwgkkfq/2024zcwj/202611/t20261110_4940382.html", status: "已截止" },
  { title: "北京市智能机器人创新产品、典型应用场景及集成应用解决方案征集", changeType: "截止", date: "2026-11-30", detail: "官方通知规定材料于11月30日前报送，本轮产品/场景/方案征集已截止；属于案例遴选和供需对接，不是固定财政补贴。", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202611/t20261102_4928200.html", status: "已截止" },
  { title: "北京市可信数据空间创新发展试点线上申报窗口", changeType: "截止", date: "2026-12-04", detail: "北京市级通知及指南明确线上申报于12月4日截止；区级/行业推荐节点为12月7日，已于本次核验时过去。试点遴选不等于直接财政补贴。", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202611/t20261124_4956259.html", status: "已截止" },
  { title: "国家数据局数据规则赋能人工智能创新发展意见征求意见", changeType: "截止", date: "2026-12-06", detail: "官方征求意见期于12月6日结束；稿件仍为征求意见稿、尚未生效，不作为现行义务或申报依据，后续等待正式稿。", href: "https://www.nda.gov.cn/sjj/zwgk/tzgg/1208/20261208201010852487976_mobile.html", status: "已截止" },
);

export const priorityRegionWeeklyChanges: WeeklyChange[] = [
  { title: "关于公开征集苏州市词元（Token）券供应商的公告", changeType: "截止", date: "2026-11-23", detail: "苏州Token券供应商名录本批次申报已于11月23日17:00截止；该事项是供应商征集，不是购买方补贴申领入口，且仅适用于苏州，不适用于北京主体。", href: "https://fg.suzhou.gov.cn/szfgw/ggl/202611/300cf2107c9642b4849df1f51c64f798.shtml", status: "已截止" },
  { title: "江苏省2026年模型券申报通知", changeType: "新增", date: "2026-11-09", detail: "江苏对省内正常经营且至少拥有1款备案大模型的企业、高校、科研机构及OPC开放申报，支持实际研发投入的人员、服务器、基础模型授权、性能优化和安全能力费用；2026年总额1000万元，单主体不超过合规研发投入30%、最高100万元，11月20日截止。仅适用江苏主体。", href: "https://fzggw.jiangsu.gov.cn/art/2026/11/9/art_284_11856195.html", status: "滚动核验" },
  { title: "上海市征集“人工智能+新材料”相关工作情况", changeType: "新增", date: "2026-11-13", detail: "上海征集新材料垂类模型/智能体、AI赋能研制工艺检测的场景需求，以及数据、硬件、算力需求和已实施案例；材料于12月31日前报送，属于产业需求摸排而非补贴申报。", href: "https://www.sheitc.sh.gov.cn/gg/20261113/b707aebc334b43c7abc4845cbe1597fc.html", status: "滚动核验" },
  { title: "广州海珠区人工智能模型券第六批申报延期窗口截止", changeType: "截止", date: "2026-11-18", detail: "海珠区将第六批模型券材料截止延至11月18日17:00，本轮现已截止；事项适用范围、支持方向和材料以原申报通知及附件为准，不可作为北京主体申报依据。", href: "https://www.haizhu.gov.cn/hzdt/tzgg/qttz/content/post_11108597.html", status: "滚动核验" },
  { title: "南京市工业和信息化发展专项资金项目（第四批）", changeType: "新增", date: "2026-10-27", detail: "南京第四批专项资金纳入人工智能算力券、软件智能化发展和重大场景建设项目，支持人工智能相关企业、高校院所和OPC租赁智能算力；网上申报时间为10月29日至11月11日，单个申报单位本批次只能申报1个项目。", href: "https://gxj.nanjing.gov.cn/njsjjhxxhwyh/202610/t20261027_6026605.html", status: "持续适用" },
  { title: "上海市推动中小企业高质量发展行动方案", changeType: "新增", date: "2026-10-29", detail: "上海提出引导人工智能应用中试基地向中小企业开放真实业务环境和数据，优化算力券、模型券（Token券）、语料券政策并建设数智公共服务体系；属于上海政策方向和服务供给信号。", href: "https://www.shanghai.gov.cn/nw12344/20261029/ca10d092176d4e85a6c7ff181701513d.html?siteId=1", status: "持续适用" },
  { title: "南京市支持物理AI与世界模型产业发展的若干政策措施", changeType: "新增", date: "2026-10-23", detail: "南京围绕物理AI与世界模型布局产业集聚区、词元券、语料券、仿真测试场、场景开放和50亿元投资基金等全链条支持；具体兑现以配套安排为准。", href: "https://njsj.nanjing.gov.cn/njszwfwglbgs/202610/t20261023_6024823.html", status: "持续适用" },
  { title: "江苏省人工智能创新发展财政支持政策", changeType: "新增", date: "2026-10-24", detail: "江苏官方信息披露词元券、语料券、模型券三张专项券：词元券单主体最高500万元、语料券最高100万元、模型券按实际研发投入30%最高100万元；具体申领仍以江苏正式实施方案和地方兑现为准。", href: "https://www.jiangsu.gov.cn/art/2026/10/24/art_60095_11847418.html", status: "持续适用" },
  { title: "江苏省支持人工智能创新发展有关实施方案官方解读", changeType: "修订", date: "2026-10-13", detail: "江苏省政府官方信息进一步确认词元券、语料券、模型券三类支持工具，面向江苏省内企业、高校、科研机构和OPC等主体；仍以10月9日正式实施方案和后续地方兑现细则为准，不作为北京申报依据。", href: "https://www.jiangsu.gov.cn/art/2026/10/10/art_60095_11839913.html", status: "持续适用" },
  { title: "深圳市人工智能语料券专项资金申报窗口复核", changeType: "修订", date: "2026-10-12", detail: "深圳市人工智能语料券申报窗口仍开放至11月10日18:00，采购非关联方语料最高按采购总费用30%补贴、最高200万元，数据开放奖励最高100万元；仅适用于深圳市内实际经营主体。", href: "https://www.sz.gov.cn/szzsj/gkmlpt/content/12/12836/post_12836298.html", status: "持续适用" },
  { title: "江苏省支持人工智能创新发展有关实施方案", changeType: "新增", date: "2026-10-09", detail: "江苏省发布人工智能创新发展实施方案，支持江苏省内企业、高校、科研机构和 OPC 购买智能算力服务及模型/人工智能服务；省市支持原则上不超过实际支付费用50%，单个主体上限原则上不超过500万元，合同、发票、支付及服务使用证明需完整。", href: "https://fzggw.jiangsu.gov.cn/art/2026/10/9/art_84097_11839356.html", status: "持续适用" },
  { title: "杭州市滨江区加快推进人工智能产业高质量发展的若干政策", changeType: "新增", date: "2026-09-11", detail: "杭州滨江区新政策自9月11日起施行，组合支持研发、开源、算力券、Token券、数据券和模型采购，研发支持最高5000万元、算力券最高2000万元；政策仅适用于滨江区主体，具体兑现以区级细则和申报通知为准。", href: "https://www.hzbjzx.gov.cn/data/2026/09/t20260902105056841.htm", status: "持续适用" },
  { title: "上海市经济信息化委关于组织开展人工智能应用服务商征集工作的通知", changeType: "新增", date: "2026-09-11", detail: "上海面向境内正常经营法人或非法人组织征集人工智能服务商和服务团，覆盖咨询规划、交付实施、运营管理、安全治理和测试评估；申报材料须于9月30日前提交所在区主管部门。", href: "https://sheitc.sh.gov.cn/cyfz/20260911/efa1c634559c44d7a61e9400a63acdb8.html", status: "滚动核验" },
  { title: "关于征集2026年上海市行业高质量数据集案例的通知", changeType: "新增", date: "2026-09-07", detail: "上海征集已完成并经真实业务验证的行业高质量数据集案例，覆盖医疗、教育、城市治理、高端制造和具身智能等领域；材料须于9月24日17:00发送至指定邮箱，并完成数据集登记。", href: "https://dt.sheitc.sh.gov.cn/cms/slddt/2861.jhtml", status: "滚动核验" },
  { title: "市工业和信息化局关于发布2026年模型券（申领）项目（第二批）申请指南的通知", changeType: "新增", date: "2026-09-07", detail: "深圳启动2026年模型券（申领）项目第二批申报，具体资格、金额、截止时间和平台以申请指南附件为准，官方建议至少提前2个工作日提交。", href: "https://gxj.sz.gov.cn/szsgyhxxhjwzgkml/szsgyhxxhjwzgkml/qt/tzgg/content/post_12970192.html", status: "滚动核验" },
  { title: "深圳市推动人工智能与应用发展行动计划（2026—2028年）", changeType: "新增", date: "2026-09-04", detail: "深圳发布 AI 与应用发展行动计划，提出到2028年推动人工智能与科研、产业、消费、民生、治理和全球合作六大领域深度融合，形成长期场景和生态需求信号。", href: "https://gxj.sz.gov.cn/gkmlpt/content/12/12965/post_12965466.html", status: "持续适用" },
  { title: "深圳市龙岗区人工智能（机器人）署关于延长2026年龙岗区场景应用揭榜项目榜单征集申报受理时限的通知", changeType: "修订", date: "2026-09-03", detail: "龙岗区将 AI 与机器人场景应用揭榜项目材料提交截止时间由9月4日延长至9月21日18:00，其他申报事项仍按原申请指南和实施细则执行。", href: "https://www.lg.gov.cn/xxgk/zwgk/tzgg/content/post_12966833.html", status: "滚动核验" },
  { title: "江苏省增补2026年贸易促进计划及重点展会资金（江苏数智电商展）", changeType: "新增", date: "2026-09-01", detail: "江苏省商务厅将江苏数智电商展增补纳入贸易促进计划，支持参展单位展位费；申报截止2026年11月19日17:00，主体须在江苏省注册，补贴比例按统筹结果确定。", href: "https://doc.jiangsu.gov.cn/art/2026/9/3/art_78712_11824614.html", status: "滚动核验" },
  { title: "广东省人工智能与机器人技能大赛（2026年）通知", changeType: "新增", date: "2026-09-01", detail: "广州市工信局转发广东省人工智能与机器人技能大赛通知，面向相关企业和个人开展报名宣传；该事项为赛事和人才生态信号，不是财政补贴。", href: "https://gxj.gz.gov.cn/yw/tzgg/content/post_10987433.html", status: "滚动核验" },
  { title: "南京江北新区促进软件产业高质量发展的若干政策措施", changeType: "新增", date: "2026-09-01", detail: "南京江北新区政策自9月1日起施行，支持AI+软件攻关、智算使用、国产操作系统适配、首版次/首台套和产教融合；软件企业智算业务单个企业每年最高200万元补贴，具体申报由经济发展局指导。", href: "https://njna.nanjing.gov.cn/njsjbxqglwyh/202607/t20260731_5887148.html", status: "持续适用" },
  { title: "上海市第一批城市数字化转型（区块链创新应用）拟支持项目", changeType: "新增", date: "2026-08-24", detail: "上海市数据局依据《上海市城市数字化转型专项资金管理办法》公示第一批区块链创新应用申请类项目拟支持单位，公示期为8月24日至8月28日；这是评审结果公示，不是新的申报窗口。", href: "https://sdb.sh.gov.cn/gsgg/20260824/148702e0f0f74443a81b259f4582ce21.html", status: "滚动核验" },
  { title: "上海市第一批算力生态合作伙伴名单公示", changeType: "新增", date: "2026-08-25", detail: "上海市数据局、上海市通信管理局公布第一批算力生态合作伙伴38家，其中算力供给方12家、算力应用方18家、平台共建方8家；公示期为8月25日至9月1日，不等同于财政补贴。", href: "https://sdb.sh.gov.cn/gsgg/20260825/cd1a719b889b4d8584e6cb2d5d0fbbc4.html", status: "滚动核验" },
  { title: "南京市人工智能服务商、智能体开发商征集", changeType: "截止", date: "2026-08-25", detail: "南京市工信局“两商”征集本轮材料于8月25日截止，要求由甲方单位提交盖章申报表、合同关键页、验收报告、上线截图等证据；该项工作为常态化征集，后续新增服务商可按月补报。", href: "https://gxj.nanjing.gov.cn/njsjjhxxhwyh/202608/t20260813_5893091.html", status: "滚动核验" },
  { title: "广州政务人工智能与城市可信数据空间建设答复", changeType: "新增", date: "2026-08-24", detail: "广州市政数局提案答复披露“穗智政”政务人工智能中枢、公共数据授权运营平台和全省首个城市可信数据空间建设方向，属于工作部署与场景信号，不是直接财政补贴。", href: "https://zsj.gz.gov.cn/gkmlpt/content/10/10976/post_10976669.html", status: "持续适用" },
  { title: "南京市抢占人工智能发展先机专题部署", changeType: "新增", date: "2026-08-28", detail: "南京市委理论学习中心组专题学习人工智能与未来产业，提出加强算力芯片、模型、智能体、数据和人才供给；这是地方产业方向信号，具体支持需等待正式通知。", href: "https://www.nanjing.gov.cn/zgnjsjb/jrtt/202608/t20260828_5900927.html", status: "滚动核验" },
  { title: "江苏省促进词元经济高质量发展行动方案（2026年）", changeType: "新增", date: "2026-09-20", detail: "江苏发布省级词元经济行动方案，覆盖高质量数据集、可信数据空间、算力调度、词元工厂、模型/智能体服务、OPC、词元治理与券类方向；具体兑现由各地配套政策落地，外省市政策不直接适用于北京主体。", href: "https://fzggw.jiangsu.gov.cn/art/2026/9/20/art_51012_11832454.html", status: "持续适用" },
  { title: "南京市人工智能数据券（具身智能数据集首批申报）", changeType: "新增", date: "2026-12-01", detail: "南京首批人工智能数据券申报期为12月1日至15日，支持符合要求的具身智能企业及数据采集场景；市级首批预算500万元，按场景/项目类型设单项比例和上限，具体资格及交易凭证以官方通知为准。该政策仅适用南京。", href: "https://gxj.nanjing.gov.cn/njsjjhxxhwyh/202611/t20261124_6047659.html", status: "滚动核验" },
  { title: "江苏泰州发布Token券、语料券和模型券支持政策", changeType: "新增", date: "2026-12-02", detail: "泰州官方发布“算力—语料—模型”支持安排：Token券按实际支付最高30%、单主体最高100万元；语料券按规定比例支持、单主体最高50万元；模型券按研发费用支持。当前公开摘要未提供完整申报入口和材料，须等正式实施细则，且仅适用当地。", href: "https://www.jiangsu.gov.cn/art/2026/12/2/art_93371_11870445.html", status: "持续适用" },
  { title: "深圳南山区人工智能算力/Token券发券机构遴选截止", changeType: "截止", date: "2026-12-03", detail: "南山区本次通知征集的是算力券/Token券发券机构，遴选材料于12月3日18:00截止；不是企业用户申领消费券的入口。后续关注入选机构名单及面向企业的正式申领通知。", href: "https://www.szns.gov.cn/sz/tzgg/content/post_13085056.html", status: "已截止" },
];

export const previousWeeklyChanges: WeeklyChange[] = [
  { title: "北京市2026年第二批重点应用场景储备项目", changeType: "新增", date: "2026-10-28", detail: "面向中关村示范区创新主体征集重点应用场景，重点支持人工智能等方向；申报时间为10月29日9:00至11月17日18:00，需取得分园推荐函，需求方与供给方不得存在关联关系。", href: "https://kw.beijing.gov.cn/zwgk/zcwj/202610/t20261028_4921409.html", status: "滚动核验" },
  { title: "北京新增6款已完成备案的生成式人工智能服务", changeType: "新增", date: "2026-10-29", detail: "截至10月28日北京新增6款已完成备案的生成式人工智能服务，累计325款；上线应用须公示备案模型名称和备案编号，并添加生成合成内容标识。", href: "https://www.beijing.gov.cn/fuwu/lqfw/gggs/202610/t20261029_4922929.html", status: "滚动核验" },
  { title: "北京市住房城乡建设领域创新应用场景征集", changeType: "修订", date: "2026-10-30", detail: "住建委补充通知将场景征集截止时间延长至11月20日17:00，征集范围、申报要求、申报方式和报送渠道不变，已提交材料无需重复提交。", href: "https://zjw.beijing.gov.cn/bjjs/kjcxytg/znjz/zjtz76/744152477/index.shtml", status: "滚动核验" },
  { title: "AI赋能网络安全防御领域储备课题", changeType: "截止", date: "2026-10-29", detail: "本轮AI网络安全防御储备课题在线申报已于10月29日18:00截止，后续关注立项、课题指南和下一轮征集。", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202610/t20261021_4912463.html", status: "滚动核验" },
  { title: "北京市促进“人工智能+视听”产业高质量发展重点项目申报", changeType: "截止", date: "2026-10-31", detail: "延期后的人工智能+视听重点项目申报已于10月31日截止，后续关注入选名单、资金兑现和下一年度指南。", href: "https://gdj.beijing.gov.cn/zwxx/tzgg2/202609/t20260920_4871956.html", status: "滚动核验" },
]; 

previousWeeklyChanges.splice(0, previousWeeklyChanges.length,
  { title: "国家数据局组织实施数字经济发展“十五五”行动计划", changeType: "新增", date: "2026-11-24", detail: "国家行动将数据流通、算力网、数据基础设施、高质量数据集和数智服务纳入中长期部署；属于发展方向，不是企业申报通知或资金承诺。", href: "https://www.nda.gov.cn/sjj/ywpd/szjj/1124/20261124203714873213896_mobile.html", status: "持续适用" },
  { title: "北京市第一批可信数据空间创新发展试点暨国家第二批试点征集", changeType: "新增", date: "2026-11-24", detail: "北京启动市级可信数据空间试点并择优推荐国家第二批，涵盖企业、行业、城市运营主体；线上填报至12月4日、推荐节点至12月7日，强调数据授权与可运营场景，非直接补贴。", href: "https://www.beijing.gov.cn/zhengce/zhengcefagui/202611/t20261124_4956259.html", status: "滚动核验" },
  { title: "关于完善数据规则赋能人工智能创新发展的若干意见（征求意见稿）", changeType: "新增", date: "2026-11-26", detail: "国家数据局就数据用于AI训练推理、授权付费、衍生数据与输出风险征求意见，反馈期至12月6日；尚非生效规则。", href: "https://www.nda.gov.cn/sjj/hdjl/yjzq/yjzqform/list/index_pc.html?code=ff808081-a1d5596e-01a2-17aa8b5d-096b", status: "滚动核验" },
  { title: "《新一代通信网建设实施方案》印发", changeType: "新增", date: "2026-11-26", detail: "多部门公开新一代通信网建设方案，覆盖5G-A、万兆光网、6G、卫星互联网、工业互联网和云网融合；属国家基础设施部署，非当期补贴。", href: "https://www.cac.gov.cn/2026-11/26/c_1797453575920530.htm", status: "持续适用" },
  { title: "分布式数字身份互通互认应用规定", changeType: "新增", date: "2026-11-27", detail: "网信办等部门发布分布式数字身份规则，规定自2027年3月1日起施行，当前为前置准备期。", href: "https://www.cac.gov.cn/2026-11/27/c_1797537998148556.htm", status: "滚动核验" },
  { title: "国家新一代人工智能重大专项2027年度第一批公开项目申报指南", changeType: "新增", date: "2026-11-27", detail: "科技部公布2027年度第一批项目指南，受理期为12月4日至27日；按任务方向和指南条件竞争申报，获批经费以正式立项为准。", href: "https://service2.most.gov.cn/kjjh_tztg_all/20261127/5946.html", status: "滚动核验" },
  { title: "北京市国防科工办网络信息技术领域创新成果征集", changeType: "截止", date: "2026-11-27", detail: "本轮网络信息技术成果报送于11月27日截止；公开页面未列通用入口或资助金额，当前不再是有效申报窗口。", href: "https://jxj.beijing.gov.cn/zwgk/2024zcwj/202611/t20261120_4954699.html", status: "已截止" },
);
