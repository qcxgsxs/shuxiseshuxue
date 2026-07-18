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
      { id: "m7-3", title: "有理数的运算(基础篇)", points: ["法则应用", "易错点"], videoBv: "BV1L9WfeLEpC" },
      { id: "m7-4", title: "初一数学全集(2025 新版)", points: ["七年级上册全知识点", "配套讲义"], videoBv: "BV1Cy26BqEVn" },
      { id: "m7-5", title: "人教版七上数学新教材 56 集", points: ["同步课堂", "章节精讲"], videoBv: "BV1G2qwBnEb6" },
      { id: "m7-6", title: "初一数学 100 集(最新版)", points: ["七上全册", "附送讲义"], videoBv: "BV1FHyFB5E81" },
      { id: "m7-7", title: "整式的加减(单项式多项式)", points: ["合并同类项", "去括号"], videoBv: "BV1ehyrBEEBP" },
      { id: "m7-8", title: "七年级动漫课", points: ["一元一次方程", "几何图形", "不等式"], videoBv: "BV1sZLj6aEnC" },
    ],
    g8: [
      { id: "m8-1", title: "全等三角形", points: ["SSS/SAS/ASA/AAS", "12 讲搞定"], videoBv: "BV1VX4y1s79x" },
      { id: "m8-2", title: "一次函数", points: ["斜截式", "k、b 意义", "图象性质"], videoBv: "BV1aPqmB1EtU", author: "马哥讲基础" },
      { id: "m8-3", title: "初二数学尖子班 70 讲", points: ["整式乘法", "分式", "勾股定理"], videoBv: "BV15J41197Xu" },
      { id: "m8-4", title: "八年级下册(湘教版同步)", points: ["直角三角形", "四边形"], videoBv: "BV1Vv411j7pA" },
    ],
    g9: [
      { id: "m9-1", title: "二次函数(零基础到中考压轴)", points: ["顶点式", "对称性", "最值"], videoBv: "BV1t54y1173m" },
      { id: "m9-2", title: "初三数学全册同步", points: ["一元二次方程", "圆", "概率"], videoBv: "BV1Y9p4z6EuX" },
      { id: "m9-3", title: "人教版九年级上册(智慧平台)", points: ["配方法", "公式法", "圆的性质"], videoBv: "BV1PZ8rzSERS" },
      { id: "m9-4", title: "朱韬中考一轮复习", points: ["专题串讲", "满分技巧"], videoBv: "BV1d1TZ6GEse" },
    ],
    g10: [
      { id: "m10-1", title: "必修一教材精讲(凉学长)", points: ["集合", "函数", "三角函数", "不等式"], videoBv: "BV1kV4y1E7Tj", author: "凉学长" },
      { id: "m10-2", title: "必修一全 129 集", points: ["高一全知识点", "配套讲义"], videoBv: "BV1CeUABqEE6" },
      { id: "m10-3", title: "人教 A 版必修一 188 集", points: ["同步课堂", "PPT 课件"], videoBv: "BV1fDbfzWEcZ" },
      { id: "m10-4", title: "2026 新版必修一 190 集", points: ["新教材", "系统讲解"], videoBv: "BV1eYroBHEU3" },
      { id: "m10-5", title: "必修二 · 立体几何/向量/概率", points: ["平面向量", "复数", "统计"], videoBv: "BV1Yx4y137qH", author: "凉学长" },
      { id: "m10-6", title: "高一同步 2027 完整版", points: ["同步课", "提分技巧"], videoBv: "BV1oALR6XELv", author: "赵礼显" },
    ],
    g11: [
      { id: "m11-1", title: "高考数学 70 讲教材深度解读", points: ["必修一/二 选修一/二/三"], videoBv: "BV1X14y1d7pu", author: "赵礼显" },
      { id: "m11-2", title: "高二空中课堂", points: ["直线方程", "圆锥曲线", "导数"], videoBv: "BV1bS4y1D79x" },
      { id: "m11-3", title: "一数公益高中数学视频课", points: ["思维方法", "综合应用"], videoBv: "BV1D1421m754" },
      { id: "m11-4", title: "圆锥曲线母题精讲(椭圆)", points: ["综合大题", "解题范式"], videoBv: "BV1L94y1N7ha", author: "赵礼显" },
      { id: "m11-5", title: "圆锥曲线 · 点差法拆解", points: ["必备技巧", "题型总结"], videoBv: "BV1jc411r7e7", author: "赵礼显" },
    ],
    g12: [
      { id: "m12-1", title: "高考数学一轮 · 椭圆大串讲", points: ["椭圆", "双曲线", "抛物线"], videoBv: "BV1pvimBhE5X" },
      { id: "m12-2", title: "462 分钟高考母题讲解", points: ["高频考点", "母题精析"], videoBv: "BV1NE421w7rV", author: "赵礼显" },
      { id: "m12-3", title: "2026 高三数学复习课", points: ["一轮全套", "系统干货"], videoBv: "BV1heV86BEd6" },
      { id: "m12-4", title: "前三大题解析(真题)", points: ["三角函数", "导数", "立体几何"], videoBv: "BV1oiVB6uEYz", author: "番茄学数" },
      { id: "m12-5", title: "2022 北京高考数学逐题精讲", points: ["真题解析", "命题规律"], videoBv: "BV1Ae9AYdEgA" },
    ],
  },
  physics: {
    g8: [
      { id: "p8-1", title: "声音的产生与传播", points: ["声源", "介质传播", "声速"], videoBv: "BV1hT411N7p4" },
      { id: "p8-2", title: "声现象全章(幽默炸裂版)", points: ["响度", "音调", "音色", "噪声"], videoBv: "BV1nzsMe1Ejs" },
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
      { id: "p10-3", title: "必修一全册(2025 名师课堂)", points: ["高清视频", "同步讲义"], videoBv: "BV1425K6KELJ" },
      { id: "p10-4", title: "2026 高中物理必修一 366 集", points: ["高考物理", "全知识点"], videoBv: "BV18WLi64E6M" },
      { id: "p10-5", title: "黄夫人讲高中物理(全 388 集)", points: ["必修到选修全套", "习题课"], videoBv: "BV1XwW4zuEi7", author: "黄夫人" },
      { id: "p10-6", title: "跳跳学长高中物理系统课", points: ["必修一到选修三", "配套习题"], videoBv: "BV1H7WezGEcP", author: "跳跳学长" },
    ],
    g11: [
      { id: "p11-1", title: "电磁感应系统课 · 感应电动势", points: ["法拉第", "楞次定律", "电路分析"], videoBv: "BV1tg411x7fT" },
      { id: "p11-2", title: "法拉第电磁感应定律", points: ["磁通量变化", "定律推导"], videoBv: "BV1z2t8z6EXE" },
      { id: "p11-3", title: "单杆双棒线框电磁感应大题", points: ["压轴题精讲", "12 P 完结"], videoBv: "BV1JLN2z4EWb" },
      { id: "p11-4", title: "选修 3-1 电场系统课", points: ["库仑定律", "电场强度", "电势"], videoBv: "BV16MFwzREhK" },
      { id: "p11-5", title: "B 站首发高中物理动画片", points: ["必修到选修", "动画演示"], videoBv: "BV1mBpseYEWn" },
    ],
    g12: [
      { id: "p12-1", title: "电动机与发电机辨析", points: ["能量转换", "常见误区"], videoBv: "BV1b9JmznE58" },
      { id: "p12-2", title: "初中物理 188 集速通", points: ["中高考基础复盘"], videoBv: "BV1htqABHEAA" },
      { id: "p12-3", title: "选修三同步视频(小凯老师)", points: ["热学", "波动", "光学"], videoBv: "BV1oT41197aZ", author: "小凯老师" },
      { id: "p12-4", title: "近代物理 · 光电效应图像分析", points: ["普朗克方程", "遏止电压"], videoBv: "BV1mc411G747" },
      { id: "p12-5", title: "近代物理 · 原子跃迁频率数量", points: ["能级公式", "谱线条数"], videoBv: "BV17L411q77A" },
      { id: "p12-6", title: "选修三名师同步视频课", points: ["选必修三", "空中课堂"], videoBv: "BV1WQyuByERA" },
    ],
  },
  chemistry: {
    g9: [
      { id: "c9-1", title: "人教版九上化学 48 集", points: ["走进化学", "空气", "水", "碳"], videoBv: "BV1Y1gyzdENa" },
      { id: "c9-2", title: "九年级化学 · 氧气的制取", points: ["制取原理", "装置选择"], videoBv: "BV1iXxLzpE3x" },
      { id: "c9-3", title: "初中化学实验视频(九上)", points: ["课本实验全收录"], videoBv: "BV1Vs411d7ZK" },
      { id: "c9-4", title: "加热氯酸钾制取氧气", points: ["实验操作", "验满方法"], videoBv: "BV1sf4y1P7dD" },
      { id: "c9-5", title: "九下保姆式教学 + 刷题", points: ["酸碱盐", "金属", "溶液"], videoBv: "BV15A411M79j", author: "清越姐姐" },
      { id: "c9-6", title: "45 分钟速通酸碱盐", points: ["中考化学", "考点串讲"], videoBv: "BV1t8PszCEci", author: "清越姐姐" },
      { id: "c9-7", title: "新人教版九下系统课", points: ["金属材料", "溶液溶解度", "复分解反应"], videoBv: "BV1E5PDe3ENc" },
    ],
    g10: [
      { id: "c10-1", title: "2026 B 站最好的必修一", points: ["物质分类", "钠铁铝", "氧化还原"], videoBv: "BV198jT6XEeu" },
      { id: "c10-2", title: "高中化学必修一全套精讲", points: ["实验基本方法", "粗盐提纯"], videoBv: "BV1LW411i7Hk" },
      { id: "c10-3", title: "人教版必修第一册(智慧平台)", points: ["物质的量", "氯钠铁"], videoBv: "BV17g8MzCEAS" },
      { id: "c10-4", title: "2025 人教版必修一 24 讲", points: ["同步课件", "章节精讲"], videoBv: "BV12yWuz2Edy" },
      { id: "c10-5", title: "必修二 · 化学反应与能量", points: ["反应热", "原电池", "化学键"], videoBv: "BV1PL4y1M7mh", author: "一数儿" },
      { id: "c10-6", title: "必修二零基础系统课", points: ["最新录制", "同步逆袭"], videoBv: "BV1Vk4y1Q7nP" },
    ],
    g11: [
      { id: "c11-1", title: "初升高化学衔接课", points: ["必修一详解", "基础到精通"], videoBv: "BV1jtu3zKE1o" },
      { id: "c11-2", title: "2026 B 站最好的必修二", points: ["化学能与热能", "电化学", "有机初步"], videoBv: "BV12bdqBWEBZ" },
      { id: "c11-3", title: "李政化学必修二 0 基础", points: ["同步系统课", "干货全套"], videoBv: "BV1zBjb6oEF8", author: "李政" },
    ],
    g12: [
      { id: "c12-1", title: "中考化学 · 粗盐提纯考点总结", points: ["溶解过滤蒸发", "考点串讲"], videoBv: "BV1sx5EzEEf8", author: "清越姐姐" },
      { id: "c12-2", title: "选择性必修三 · 有机化学基础(全 56 集)", points: ["烃", "烃的衍生物", "生物大分子"], videoBv: "BV1vr2TBhEs6" },
      { id: "c12-3", title: "选修三 · 有机化学基础(B站最好)", points: ["同步精讲", "高考复习"], videoBv: "BV1rTL76xEM3" },
      { id: "c12-4", title: "题刷刷 · 有机结构与研究方法", points: ["同分异构", "研究方法"], videoBv: "BV15C411H7s5" },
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
  { id: "e5", subject: "physics", title: "上海中考理化实验合集", textbook: "上海中考", desc: "电流表电压表滑动变阻器等 52 集实验", videoBv: "BV14RXkBcEzh" },
  { id: "e6", subject: "physics", title: "近代物理 · 光电效应演示", textbook: "选修三", desc: "普朗克方程 / 遏止电压图像分析", videoBv: "BV1mc411G747" },
  { id: "e7", subject: "physics", title: "电磁感应大题实验分析", textbook: "选修二", desc: "单杆双棒线框实验推演", videoBv: "BV1JLN2z4EWb" },
  { id: "c-e1", subject: "chemistry", title: "加热氯酸钾制取氧气", textbook: "人教版九年级上", desc: "人教版初中化学最新实验合集 2.3", videoBv: "BV1sf4y1P7dD" },
  { id: "c-e2", subject: "chemistry", title: "氧气的制取", textbook: "人教版九年级上", desc: "九年级化学氧气制取完整实验讲解", videoBv: "BV1iXxLzpE3x" },
  { id: "c-e3", subject: "chemistry", title: "粗盐中难溶杂质的去除", textbook: "人教版九年级下", desc: "溶解、过滤、蒸发完整流程演示", videoBv: "BV1Cf4y1Q7mj" },
  { id: "c-e4", subject: "chemistry", title: "化学实验:粗盐中难溶性杂质去除", textbook: "人教版九年级下", desc: "郑州外国语中学示范实验", videoBv: "BV1AY4y1B7Ro" },
  { id: "c-e5", subject: "chemistry", title: "粗盐提纯考点大总结", textbook: "中考化学", desc: "清越姐姐带你搞定实验探究题", videoBv: "BV1sx5EzEEf8" },
  { id: "c-e6", subject: "chemistry", title: "初中化学实验视频合集(九上)", textbook: "人教版九年级上", desc: "课本配套实验完整收录", videoBv: "BV1Vs411d7ZK" },
  { id: "c-e7", subject: "chemistry", title: "45 分钟速通酸碱盐", textbook: "人教版九年级下", desc: "复分解反应/中和反应实验演示", videoBv: "BV1t8PszCEci" },
  { id: "c-e8", subject: "chemistry", title: "金属与酸/盐的反应", textbook: "人教版九年级下", desc: "九下系统课 · 金属的化学性质", videoBv: "BV1E5PDe3ENc" },
  { id: "c-e9", subject: "chemistry", title: "选择性必修三 · 有机实验演示", textbook: "选修三", desc: "醇酚烃衍生物实验(晋老师优质课)", videoBv: "BV16eWkzYE2J" },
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
  { id: "q8", subject: "math", grade: "g7", stem: "解方程 2x - 5 = 3(x + 1) 得 x = ?", options: ["-8", "-2", "2", "8"], answer: 0, explain: "2x-5=3x+3 ⇒ -x=8 ⇒ x=-8。" },
  { id: "q9", subject: "math", grade: "g8", stem: "直线 y = 2x - 3 与 x 轴的交点坐标为?", options: ["(0, -3)", "(3/2, 0)", "(-3/2, 0)", "(3, 0)"], answer: 1, explain: "令 y=0 得 x=3/2。" },
  { id: "q10", subject: "math", grade: "g8", stem: "直角三角形两直角边分别为 3 和 4,斜边为?", options: ["5", "6", "7", "√7"], answer: 0, explain: "由勾股定理 c=√(9+16)=5。" },
  { id: "q11", subject: "math", grade: "g11", stem: "sin30° + cos60° = ?", options: ["0", "1/2", "1", "√3/2"], answer: 2, explain: "sin30°=1/2, cos60°=1/2, 和为 1。" },
  { id: "q12", subject: "math", grade: "g12", stem: "函数 f(x)=x³ 在 x=1 处的导数为?", options: ["1", "2", "3", "6"], answer: 2, explain: "f'(x)=3x², f'(1)=3。" },
  { id: "q13", subject: "math", grade: "g12", stem: "∫₀¹ 2x dx = ?", options: ["0", "1", "2", "1/2"], answer: 1, explain: "原函数为 x²,代入得 1-0=1。" },
  { id: "q14", subject: "physics", grade: "g8", stem: "在真空中光速约为?", options: ["3×10⁸ m/s", "3×10⁵ m/s", "340 m/s", "1.5×10⁸ m/s"], answer: 0, explain: "真空光速约 3×10⁸ m/s。" },
  { id: "q15", subject: "physics", grade: "g9", stem: "10Ω 与 15Ω 电阻串联,总电阻是?", options: ["6Ω", "15Ω", "25Ω", "150Ω"], answer: 2, explain: "串联电阻相加:10+15=25Ω。" },
  { id: "q16", subject: "physics", grade: "g11", stem: "关于楞次定律,感应电流方向总是?", options: ["与磁通变化方向一致", "阻碍磁通量变化", "顺时针", "任意方向"], answer: 1, explain: "楞次定律:感应电流磁场总是阻碍原磁通量的变化。" },
  { id: "q17", subject: "physics", grade: "g12", stem: "光电效应中,遏止电压主要取决于?", options: ["光的强度", "入射光的频率", "光源距离", "阴极面积"], answer: 1, explain: "遏止电压由入射光频率与逸出功决定,与光强无关。" },
  { id: "q18", subject: "chemistry", grade: "g9", stem: "空气中体积分数最大的气体是?", options: ["氧气", "二氧化碳", "氮气", "稀有气体"], answer: 2, explain: "氮气约占空气体积的 78%。" },
  { id: "q19", subject: "chemistry", grade: "g9", stem: "下列反应属于置换反应的是?", options: ["Fe+CuSO₄→FeSO₄+Cu", "CaCO₃→CaO+CO₂", "NaOH+HCl→NaCl+H₂O", "2H₂+O₂→2H₂O"], answer: 0, explain: "单质与化合物反应生成新的单质和化合物为置换反应。" },
  { id: "q20", subject: "chemistry", grade: "g11", stem: "标准状况下 2.24 L 氧气的物质的量是?", options: ["0.05 mol", "0.1 mol", "0.2 mol", "1 mol"], answer: 1, explain: "n=V/22.4=2.24/22.4=0.1 mol。" },
  { id: "q21", subject: "chemistry", grade: "g12", stem: "下列属于烃类的是?", options: ["CH₃OH", "C₂H₅OH", "C₂H₄", "CH₃COOH"], answer: 2, explain: "烃只由 C、H 两种元素组成,C₂H₄ 属于烯烃。" },
];
