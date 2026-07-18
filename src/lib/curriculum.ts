export type SubjectKey = "math" | "physics" | "chemistry";
export type GradeKey = "g7" | "g8" | "g9" | "g10" | "g11" | "g12";

export const SUBJECTS: Record<SubjectKey, {
  key: SubjectKey; name: string; emoji: string; color: string; desc: string;
}> = {
  math: { key: "math", name: "数学", emoji: "📐", color: "var(--color-star-blue)", desc: "代数、几何、函数、微积分" },
  physics: { key: "physics", name: "物理", emoji: "🔭", color: "var(--color-star-orange)", desc: "力学、电学、光学、热学" },
  chemistry: { key: "chemistry", name: "化学", emoji: "⚗️", color: "var(--color-star-green)", desc: "元素、反应、有机、实验" },
};

export const GRADES: { key: GradeKey; name: string; stage: "初中" | "高中" }[] = [
  { key: "g7", name: "初一（七年级）", stage: "初中" },
  { key: "g8", name: "初二（八年级）", stage: "初中" },
  { key: "g9", name: "初三（九年级）", stage: "初中" },
  { key: "g10", name: "高一", stage: "高中" },
  { key: "g11", name: "高二", stage: "高中" },
  { key: "g12", name: "高三", stage: "高中" },
];

export const TEXTBOOKS = [
  { key: "rjb", name: "人教版" },
  { key: "bsd", name: "北师大版" },
  { key: "hjy", name: "沪教版" },
  { key: "sjb", name: "苏教版" },
];

export type Chapter = {
  id: string;
  title: string;
  points: string[];
  videoBv: string;
  author?: string;
};

type Curriculum = Record<SubjectKey, Partial<Record<GradeKey, Chapter[]>>>;

// 所有 BV 号均来自哔哩哔哩公开可访问的教学视频,通过官方 iframe 播放器嵌入,仅作学习示范。
export const CURRICULUM: Curriculum = {
  math: {
    g7: [
      { id: "m7-1", title: "有理数", points: ["正负数", "数轴", "绝对值", "有理数运算"], videoBv: "BV1DM4y1H7Mj", author: "宋浩老师" },
      { id: "m7-2", title: "有理数全章讲解", points: ["加减乘除混合", "科学计数法"], videoBv: "BV1xp4y1e7W2", author: "张蜀黍" },
      { id: "m7-3", title: "有理数的运算（基础篇）", points: ["法则应用", "易错点"], videoBv: "BV1L9WfeLEpC" },
      { id: "m7-4", title: "初一数学全集（2025 新版）", points: ["七年级上册全知识点", "配套讲义"], videoBv: "BV1Cy26BqEVn" },
    ],
    g8: [
      { id: "m8-1", title: "全等三角形", points: ["SSS/SAS/ASA/AAS", "12 讲搞定"], videoBv: "BV1VX4y1s79x" },
      { id: "m8-2", title: "一次函数", points: ["斜截式", "k、b 意义", "图象性质"], videoBv: "BV1aPqmB1EtU", author: "马哥讲基础" },
      { id: "m8-3", title: "初二数学尖子班 70 讲", points: ["整式乘法", "分式", "勾股定理"], videoBv: "BV15J41197Xu" },
      { id: "m8-4", title: "八年级下册（湘教版同步）", points: ["直角三角形", "四边形"], videoBv: "BV1Vv411j7pA" },
    ],
    g9: [
      { id: "m9-1", title: "二次函数（零基础到中考压轴）", points: ["顶点式", "对称性", "最值"], videoBv: "BV1t54y1173m" },
      { id: "m9-2", title: "初三数学全册同步", points: ["一元二次方程", "圆", "概率"], videoBv: "BV1Y9p4z6EuX" },
      { id: "m9-3", title: "人教版九年级上册（智慧平台）", points: ["配方法", "公式法", "圆的性质"], videoBv: "BV1PZ8rzSERS" },
      { id: "m9-4", title: "朱韬中考一轮复习", points: ["专题串讲", "满分技巧"], videoBv: "BV1d1TZ6GEse" },
    ],
    g10: [
      { id: "m10-1", title: "必修一教材精讲（凉学长）", points: ["集合", "函数", "三角函数", "不等式"], videoBv: "BV1kV4y1E7Tj", author: "凉学长" },
      { id: "m10-2", title: "必修一全 129 集", points: ["高一全知识点", "配套讲义"], videoBv: "BV1CeUABqEE6" },
      { id: "m10-3", title: "人教 A 版必修一 188 集", points: ["同步课堂", "PPT 课件"], videoBv: "BV1fDbfzWEcZ" },
      { id: "m10-4", title: "2026 新版必修一 190 集", points: ["新教材", "系统讲解"], videoBv: "BV1eYroBHEU3" },
    ],
    g11: [
      { id: "m11-1", title: "高考数学 70 讲教材深度解读", points: ["必修一/二 选修一/二/三"], videoBv: "BV1X14y1d7pu", author: "赵礼显" },
      { id: "m11-2", title: "高二空中课堂", points: ["直线方程", "圆锥曲线", "导数"], videoBv: "BV1bS4y1D79x" },
      { id: "m11-3", title: "一数公益高中数学视频课", points: ["思维方法", "综合应用"], videoBv: "BV1D1421m754" },
    ],
    g12: [
      { id: "m12-1", title: "高考数学一轮 · 椭圆大串讲", points: ["椭圆", "双曲线", "抛物线"], videoBv: "BV1pvimBhE5X" },
      { id: "m12-2", title: "462 分钟高考母题讲解", points: ["高频考点", "母题精析"], videoBv: "BV1NE421w7rV", author: "赵礼显" },
      { id: "m12-3", title: "2026 高三数学复习课", points: ["一轮全套", "系统干货"], videoBv: "BV1heV86BEd6" },
      { id: "m12-4", title: "前三大题解析（真题）", points: ["三角函数", "导数", "立体几何"], videoBv: "BV1oiVB6uEYz", author: "番茄学数" },
    ],
  },
  physics: {
    g8: [
      { id: "p8-1", title: "声音的产生与传播", points: ["声源", "介质传播", "声速"], videoBv: "BV1hT411N7p4" },
      { id: "p8-2", title: "声现象全章（幽默炸裂版）", points: ["响度", "音调", "音色", "噪声"], videoBv: "BV1nzsMe1Ejs" },
      { id: "p8-3", title: "八上物理新教材 29 集", points: ["机械运动", "声/光/透镜"], videoBv: "BV1sVbGzPEuZ" },
      { id: "p8-4", title: "初二物理 2026 新版", points: ["同步课堂", "复习预习"], videoBv: "BV1Le7Q6XEqC" },
    ],
    g9: [
      { id: "p9-1", title: "九年级全册 53 集", points: ["内能", "电路", "电磁"], videoBv: "BV1dDCLB1EFs" },
      { id: "p9-2", title: "人教版九年级物理全册", points: ["分子热运动", "欧姆定律"], videoBv: "BV1eoxLzSEmD" },
      { id: "p9-3", title: "初中物理 128 集精讲", points: ["八到九年级全覆盖"], videoBv: "BV1KDHHz5Eyz" },
      { id: "p9-4", title: "杨萌初中物理 268 集", points: ["力学电学全套"], videoBv: "BV1PJEZ6nEo9", author: "杨萌" },
    ],
    g10: [
      { id: "p10-1", title: "于总读课本 · 必修一", points: ["质点", "参考系", "位移", "速度"], videoBv: "BV1ST4y157go", author: "于总" },
      { id: "p10-2", title: "必修一精讲 134 集", points: ["匀变速直线运动", "牛顿定律"], videoBv: "BV1zixye7EbL" },
      { id: "p10-3", title: "必修一全册（2025 名师课堂）", points: ["高清视频", "同步讲义"], videoBv: "BV1425K6KELJ" },
      { id: "p10-4", title: "2026 高中物理必修一 366 集", points: ["高考物理", "全知识点"], videoBv: "BV18WLi64E6M" },
    ],
    g11: [
      { id: "p11-1", title: "电磁感应系统课 · 感应电动势", points: ["法拉第", "楞次定律", "电路分析"], videoBv: "BV1tg411x7fT" },
      { id: "p11-2", title: "法拉第电磁感应定律", points: ["磁通量变化", "定律推导"], videoBv: "BV1z2t8z6EXE" },
      { id: "p11-3", title: "单杆双棒线框电磁感应大题", points: ["压轴题精讲", "12 P 完结"], videoBv: "BV1JLN2z4EWb" },
    ],
    g12: [
      { id: "p12-1", title: "电动机与发电机辨析", points: ["能量转换", "常见误区"], videoBv: "BV1b9JmznE58" },
      { id: "p12-2", title: "初中物理 188 集速通", points: ["中高考基础复盘"], videoBv: "BV1htqABHEAA" },
    ],
  },
  chemistry: {
    g9: [
      { id: "c9-1", title: "人教版九上化学 48 集", points: ["走进化学", "空气", "水", "碳"], videoBv: "BV1Y1gyzdENa" },
      { id: "c9-2", title: "九年级化学 · 氧气的制取", points: ["制取原理", "装置选择"], videoBv: "BV1iXxLzpE3x" },
      { id: "c9-3", title: "初中化学实验视频（九上）", points: ["课本实验全收录"], videoBv: "BV1Vs411d7ZK" },
      { id: "c9-4", title: "加热氯酸钾制取氧气", points: ["实验操作", "验满方法"], videoBv: "BV1sf4y1P7dD" },
    ],
    g10: [
      { id: "c10-1", title: "2026 B 站最好的必修一", points: ["物质分类", "钠铁铝", "氧化还原"], videoBv: "BV198jT6XEeu" },
      { id: "c10-2", title: "高中化学必修一全套精讲", points: ["实验基本方法", "粗盐提纯"], videoBv: "BV1LW411i7Hk" },
      { id: "c10-3", title: "人教版必修第一册（智慧平台）", points: ["物质的量", "氯钠铁"], videoBv: "BV17g8MzCEAS" },
      { id: "c10-4", title: "2025 人教版必修一 24 讲", points: ["同步课件", "章节精讲"], videoBv: "BV12yWuz2Edy" },
    ],
    g11: [
      { id: "c11-1", title: "初升高化学衔接课", points: ["必修一详解", "基础到精通"], videoBv: "BV1jtu3zKE1o" },
    ],
    g12: [
      { id: "c12-1", title: "中考化学 · 粗盐提纯考点总结", points: ["溶解过滤蒸发", "考点串讲"], videoBv: "BV1sx5EzEEf8", author: "清越姐姐" },
    ],
  },
};

export type Experiment = {
  id: string;
  subject: "physics" | "chemistry";
  title: string;
  textbook: string;
  desc: string;
  videoBv: string;
};

export const EXPERIMENTS: Experiment[] = [
  { id: "e1", subject: "physics", title: "探究凸透镜成像的规律", textbook: "人教版八年级上", desc: "全国大赛一等奖公开课,含课件教案", videoBv: "BV1pKUrB3Enr" },
  { id: "e2", subject: "physics", title: "凸透镜成像规律实验规范", textbook: "人教版八年级上", desc: "2026 年初中物理实验操作示范", videoBv: "BV1bjwLzyEHi" },
  { id: "e3", subject: "physics", title: "彻底掌握凸透镜成像规律", textbook: "人教版八年级上", desc: "物距/像距变化与成像性质推理", videoBv: "BV1qC4y1j737" },
  { id: "e4", subject: "physics", title: "声音的产生与传播", textbook: "人教版八年级上", desc: "第二章声现象实验演示与讲解", videoBv: "BV1hT411N7p4" },
  { id: "e5", subject: "chemistry", title: "加热氯酸钾制取氧气", textbook: "人教版九年级上", desc: "人教版初中化学最新实验合集 2.3", videoBv: "BV1sf4y1P7dD" },
  { id: "e6", subject: "chemistry", title: "氧气的制取", textbook: "人教版九年级上", desc: "九年级化学氧气制取完整实验讲解", videoBv: "BV1iXxLzpE3x" },
  { id: "e7", subject: "chemistry", title: "粗盐中难溶杂质的去除", textbook: "人教版九年级下", desc: "溶解、过滤、蒸发完整流程演示", videoBv: "BV1Cf4y1Q7mj" },
  { id: "e8", subject: "chemistry", title: "化学实验：粗盐中难溶性杂质去除", textbook: "人教版九年级下", desc: "郑州外国语中学示范实验", videoBv: "BV1AY4y1B7Ro" },
  { id: "e9", subject: "chemistry", title: "粗盐提纯考点大总结", textbook: "中考化学", desc: "清越姐姐带你搞定实验探究题", videoBv: "BV1sx5EzEEf8" },
  { id: "e10", subject: "chemistry", title: "初中化学实验视频合集(九上)", textbook: "人教版九年级上", desc: "课本配套实验完整收录", videoBv: "BV1Vs411d7ZK" },
];

export type Question = {
  id: string;
  subject: SubjectKey;
  grade: GradeKey;
  stem: string;
  options: string[];
  answer: number;
  explain: string;
};

export const QUESTIONS: Question[] = [
  { id: "q1", subject: "math", grade: "g7", stem: "计算 (-3) + 5 - (-2) 的值。", options: ["0", "4", "6", "10"], answer: 1, explain: "(-3)+5=2,2-(-2)=2+2=4。" },
  { id: "q2", subject: "math", grade: "g9", stem: "抛物线 y = x² - 4x + 3 的顶点坐标是?", options: ["(2, -1)", "(-2, -1)", "(2, 1)", "(-2, 1)"], answer: 0, explain: "配方得 y=(x-2)²-1,故顶点为 (2, -1)。" },
  { id: "q3", subject: "math", grade: "g10", stem: "若 f(x)=log₂(x+1),则 f(3)=?", options: ["1", "2", "3", "log₂4"], answer: 1, explain: "f(3)=log₂4=2。" },
  { id: "q4", subject: "physics", grade: "g9", stem: "一段导体两端电压为 6V,电流 0.5A,其电阻为?", options: ["3Ω", "6Ω", "12Ω", "0.083Ω"], answer: 2, explain: "R=U/I=6/0.5=12Ω。" },
  { id: "q5", subject: "physics", grade: "g10", stem: "自由落体 2 秒内下落距离约为 (g=10)?", options: ["10m", "20m", "40m", "5m"], answer: 1, explain: "h=½gt²=½·10·4=20m。" },
  { id: "q6", subject: "chemistry", grade: "g9", stem: "下列属于化学变化的是?", options: ["冰融化成水", "铁生锈", "酒精挥发", "玻璃破碎"], answer: 1, explain: "铁生锈生成新物质氧化铁,属于化学变化。" },
  { id: "q7", subject: "chemistry", grade: "g10", stem: "1 mol H₂O 中含有的 H 原子数为?", options: ["Nₐ", "2Nₐ", "3Nₐ", "0.5Nₐ"], answer: 1, explain: "每个水分子含 2 个氢原子,故为 2Nₐ。" },
];
