export type SubjectKey = "math" | "physics" | "chemistry";
export type GradeKey =
  | "g7" | "g8" | "g9" | "g10" | "g11" | "g12";

export const SUBJECTS: Record<SubjectKey, {
  key: SubjectKey;
  name: string;
  emoji: string;
  color: string;
  desc: string;
  startsAt: GradeKey;
}> = {
  math: { key: "math", name: "数学", emoji: "📐", color: "var(--color-star-blue)", desc: "代数、几何、函数、微积分", startsAt: "g7" },
  physics: { key: "physics", name: "物理", emoji: "🔭", color: "var(--color-star-orange)", desc: "力学、电学、光学、热学", startsAt: "g8" },
  chemistry: { key: "chemistry", name: "化学", emoji: "⚗️", color: "var(--color-star-green)", desc: "元素、反应、有机、实验", startsAt: "g9" },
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
  videoBv?: string; // 哔哩哔哩 BV 号，用于嵌入
  audioNote?: string;
};

type Curriculum = Record<SubjectKey, Partial<Record<GradeKey, Chapter[]>>>;

// 精选章节示例（每年级 3-4 章示范），配套人教版为主。视频源为哔哩哔哩公开课示例。
export const CURRICULUM: Curriculum = {
  math: {
    g7: [
      { id: "m7-1", title: "有理数", points: ["正数与负数", "数轴", "绝对值", "有理数的加减乘除"], videoBv: "BV1Ux411j7ri" },
      { id: "m7-2", title: "整式的加减", points: ["单项式", "多项式", "合并同类项"], videoBv: "BV1Ux411j7ri" },
      { id: "m7-3", title: "一元一次方程", points: ["方程的解", "等式性质", "去分母/去括号"], videoBv: "BV1Ux411j7ri" },
      { id: "m7-4", title: "几何图形初步", points: ["点线面体", "角的度量", "余角与补角"], videoBv: "BV1Ux411j7ri" },
    ],
    g8: [
      { id: "m8-1", title: "三角形", points: ["三边关系", "全等三角形", "轴对称"], videoBv: "BV1Ux411j7ri" },
      { id: "m8-2", title: "分式", points: ["分式方程", "可化为一元一次的分式方程"], videoBv: "BV1Ux411j7ri" },
      { id: "m8-3", title: "一次函数", points: ["k、b 的几何意义", "图象与性质"], videoBv: "BV1Ux411j7ri" },
    ],
    g9: [
      { id: "m9-1", title: "二次函数", points: ["顶点式", "抛物线的对称性", "最值问题"], videoBv: "BV1Ux411j7ri" },
      { id: "m9-2", title: "圆", points: ["垂径定理", "圆周角定理", "切线性质"], videoBv: "BV1Ux411j7ri" },
      { id: "m9-3", title: "概率初步", points: ["列表法", "树状图", "频率估计概率"], videoBv: "BV1Ux411j7ri" },
    ],
    g10: [
      { id: "m10-1", title: "集合与常用逻辑用语", points: ["集合运算", "充要条件"], videoBv: "BV1Ux411j7ri" },
      { id: "m10-2", title: "函数的概念与性质", points: ["单调性", "奇偶性", "指数/对数函数"], videoBv: "BV1Ux411j7ri" },
      { id: "m10-3", title: "三角函数", points: ["弧度制", "诱导公式", "图象变换"], videoBv: "BV1Ux411j7ri" },
    ],
    g11: [
      { id: "m11-1", title: "立体几何", points: ["空间向量", "二面角", "点到平面距离"], videoBv: "BV1Ux411j7ri" },
      { id: "m11-2", title: "数列", points: ["等差", "等比", "错位相减求和"], videoBv: "BV1Ux411j7ri" },
      { id: "m11-3", title: "导数及其应用", points: ["求导法则", "单调性判定", "极值最值"], videoBv: "BV1Ux411j7ri" },
    ],
    g12: [
      { id: "m12-1", title: "圆锥曲线", points: ["椭圆", "双曲线", "抛物线"], videoBv: "BV1Ux411j7ri" },
      { id: "m12-2", title: "概率与统计", points: ["条件概率", "正态分布", "线性回归"], videoBv: "BV1Ux411j7ri" },
      { id: "m12-3", title: "高考真题精讲", points: ["综合大题拆解", "解题策略"], videoBv: "BV1Ux411j7ri" },
    ],
  },
  physics: {
    g8: [
      { id: "p8-1", title: "声现象", points: ["声音的产生与传播", "响度、音调、音色"], videoBv: "BV1Ux411j7ri" },
      { id: "p8-2", title: "光现象", points: ["光的反射", "平面镜成像", "光的折射"], videoBv: "BV1Ux411j7ri" },
      { id: "p8-3", title: "运动和力", points: ["参照物", "速度", "牛顿第一定律"], videoBv: "BV1Ux411j7ri" },
    ],
    g9: [
      { id: "p9-1", title: "内能与热机", points: ["分子动理论", "比热容", "热机效率"], videoBv: "BV1Ux411j7ri" },
      { id: "p9-2", title: "电路与欧姆定律", points: ["串并联", "I=U/R", "电功率"], videoBv: "BV1Ux411j7ri" },
      { id: "p9-3", title: "电与磁", points: ["磁场", "电磁感应", "电动机原理"], videoBv: "BV1Ux411j7ri" },
    ],
    g10: [
      { id: "p10-1", title: "运动的描述", points: ["位移与速度", "加速度", "v-t 图象"], videoBv: "BV1Ux411j7ri" },
      { id: "p10-2", title: "相互作用与牛顿定律", points: ["受力分析", "牛二律", "连接体"], videoBv: "BV1Ux411j7ri" },
    ],
    g11: [
      { id: "p11-1", title: "电场与电路", points: ["库仑定律", "电势", "电容器"], videoBv: "BV1Ux411j7ri" },
      { id: "p11-2", title: "磁场与电磁感应", points: ["安培力", "洛伦兹力", "楞次定律"], videoBv: "BV1Ux411j7ri" },
    ],
    g12: [
      { id: "p12-1", title: "机械振动与机械波", points: ["简谐运动", "波的干涉衍射"], videoBv: "BV1Ux411j7ri" },
      { id: "p12-2", title: "原子物理", points: ["光电效应", "玻尔模型", "核反应"], videoBv: "BV1Ux411j7ri" },
    ],
  },
  chemistry: {
    g9: [
      { id: "c9-1", title: "走进化学世界", points: ["化学变化", "实验基本操作", "药品取用"], videoBv: "BV1Ux411j7ri" },
      { id: "c9-2", title: "我们周围的空气", points: ["空气成分", "氧气性质与制取"], videoBv: "BV1Ux411j7ri" },
      { id: "c9-3", title: "自然界的水", points: ["水的净化", "电解水", "爱护水资源"], videoBv: "BV1Ux411j7ri" },
      { id: "c9-4", title: "酸碱盐", points: ["常见酸碱", "中和反应", "pH"], videoBv: "BV1Ux411j7ri" },
    ],
    g10: [
      { id: "c10-1", title: "物质的量", points: ["摩尔", "阿伏伽德罗常数", "气体摩尔体积"], videoBv: "BV1Ux411j7ri" },
      { id: "c10-2", title: "钠、铁、铝及其化合物", points: ["钠的反应", "铁三角", "两性化合物"], videoBv: "BV1Ux411j7ri" },
      { id: "c10-3", title: "氧化还原反应", points: ["电子转移", "配平", "常见氧化剂"], videoBv: "BV1Ux411j7ri" },
    ],
    g11: [
      { id: "c11-1", title: "化学反应速率与平衡", points: ["速率影响因素", "勒夏特列", "K 表达式"], videoBv: "BV1Ux411j7ri" },
      { id: "c11-2", title: "有机化学基础", points: ["烷烯炔", "官能团", "同分异构"], videoBv: "BV1Ux411j7ri" },
    ],
    g12: [
      { id: "c12-1", title: "电化学", points: ["原电池", "电解池", "金属腐蚀与防护"], videoBv: "BV1Ux411j7ri" },
      { id: "c12-2", title: "物质结构与性质", points: ["原子结构", "分子空间构型", "晶体类型"], videoBv: "BV1Ux411j7ri" },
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

// 人教版配套实验示例（B 站公开教学视频 BV 号）
export const EXPERIMENTS: Experiment[] = [
  { id: "e1", subject: "physics", title: "凸透镜成像规律", textbook: "人教版八年级上", desc: "探究物距、像距与成像性质的关系", videoBv: "BV1Ux411j7ri" },
  { id: "e2", subject: "physics", title: "测量小灯泡的电功率", textbook: "人教版九年级全", desc: "使用伏安法测量额定/实际电功率", videoBv: "BV1Ux411j7ri" },
  { id: "e3", subject: "physics", title: "牛顿第二定律实验", textbook: "人教版必修一", desc: "打点计时器 + 小车 探究 a 与 F、m 的关系", videoBv: "BV1Ux411j7ri" },
  { id: "e4", subject: "chemistry", title: "氧气的实验室制取", textbook: "人教版九年级上", desc: "高锰酸钾/过氧化氢法制取氧气与验满", videoBv: "BV1Ux411j7ri" },
  { id: "e5", subject: "chemistry", title: "粗盐提纯", textbook: "人教版九年级下", desc: "溶解、过滤、蒸发的完整操作流程", videoBv: "BV1Ux411j7ri" },
  { id: "e6", subject: "chemistry", title: "乙醇的催化氧化", textbook: "人教版必修二", desc: "铜丝催化下乙醇被氧化为乙醛的经典实验", videoBv: "BV1Ux411j7ri" },
];

export type Question = {
  id: string;
  subject: SubjectKey;
  grade: GradeKey;
  stem: string;
  options: string[];
  answer: number; // index
  explain: string;
};

export const QUESTIONS: Question[] = [
  { id: "q1", subject: "math", grade: "g7", stem: "计算 (-3) + 5 - (-2) 的值。", options: ["0", "4", "6", "10"], answer: 1, explain: "(-3)+5=2，2-(-2)=2+2=4。" },
  { id: "q2", subject: "math", grade: "g9", stem: "抛物线 y = x² - 4x + 3 的顶点坐标是？", options: ["(2, -1)", "(-2, -1)", "(2, 1)", "(-2, 1)"], answer: 0, explain: "配方得 y=(x-2)²-1，故顶点为 (2, -1)。" },
  { id: "q3", subject: "math", grade: "g10", stem: "若 f(x)=log₂(x+1)，则 f(3)=？", options: ["1", "2", "3", "log₂4"], answer: 1, explain: "f(3)=log₂4=2。" },
  { id: "q4", subject: "physics", grade: "g9", stem: "一段导体两端电压为 6V，电流 0.5A，其电阻为？", options: ["3Ω", "6Ω", "12Ω", "0.083Ω"], answer: 2, explain: "R=U/I=6/0.5=12Ω。" },
  { id: "q5", subject: "physics", grade: "g10", stem: "自由落体 2 秒内下落距离约为 (g=10)？", options: ["10m", "20m", "40m", "5m"], answer: 1, explain: "h=½gt²=½·10·4=20m。" },
  { id: "q6", subject: "chemistry", grade: "g9", stem: "下列属于化学变化的是？", options: ["冰融化成水", "铁生锈", "酒精挥发", "玻璃破碎"], answer: 1, explain: "铁生锈生成新物质氧化铁，属于化学变化。" },
  { id: "q7", subject: "chemistry", grade: "g10", stem: "1 mol H₂O 中含有的 H 原子数为？", options: ["Nₐ", "2Nₐ", "3Nₐ", "0.5Nₐ"], answer: 1, explain: "每个水分子含 2 个氢原子，故为 2Nₐ。" },
];
