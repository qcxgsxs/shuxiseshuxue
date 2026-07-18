import { createFileRoute, Link } from "@tanstack/react-router";
import { SUBJECTS, GRADES } from "@/lib/curriculum";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="space-y-16">
      <section className="text-center pt-8">
        <div className="text-6xl mb-4">🌟🌈</div>
        <h1 className="text-4xl md:text-6xl font-bold rainbow-text leading-tight">
          七彩星光的数学学习器
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          初一到高三 · 数学 / 物理 / 化学 全套自学平台<br />
          视频讲题 · 音频讲题 · 高等数学计算器 · 题库 · 配套人教版 / 北师大版
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link to="/learn/$subject" params={{ subject: "math" }} className="rounded-full rainbow-bg px-6 py-3 text-white font-semibold shadow-lg">
            🚀 开始学习
          </Link>
          <Link to="/quiz" className="rounded-full border-2 px-6 py-3 font-semibold bg-card">
            📚 立即刷题
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">选择你的学科</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {Object.values(SUBJECTS).map((s) => (
            <Link
              key={s.key}
              to="/learn/$subject"
              params={{ subject: s.key }}
              className="card-soft p-6 hover:-translate-y-1 transition-transform group"
              style={{ borderTopWidth: 4, borderTopColor: s.color }}
            >
              <div className="text-5xl mb-3">{s.emoji}</div>
              <div className="text-xl font-bold">{s.name}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.desc}</div>
              <div className="mt-4 text-sm font-medium group-hover:underline" style={{ color: s.color }}>
                进入课程 →
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">全年级覆盖</h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {GRADES.map((g, i) => {
            const colors = ["star-red","star-orange","star-yellow","star-green","star-blue","star-purple"];
            return (
              <div key={g.key} className="card-soft p-4 text-center">
                <div className="w-10 h-10 mx-auto rounded-full flex items-center justify-center text-white font-bold" style={{ background: `var(--color-${colors[i]})` }}>
                  {i + 1}
                </div>
                <div className="mt-2 text-sm font-semibold">{g.name}</div>
                <div className="text-xs text-muted-foreground">{g.stage}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: "🎬", title: "视频讲题", desc: "配套教学视频，可倍速回看", href: "/learn/$subject", params: { subject: "math" as const } },
          { icon: "🎧", title: "音频讲题", desc: "路上通勤也能听课复习", href: "/learn/$subject", params: { subject: "math" as const } },
          { icon: "🧪", title: "配套实验", desc: "人教版物理化学实验视频", href: "/experiments" },
          { icon: "🔢", title: "高等数学计算器", desc: "函数、微积分、矩阵一键算", href: "/calculator" },
        ].map((f) => (
          <Link key={f.title} to={f.href as "/calculator"} params={f.params as never} className="card-soft p-5 hover:-translate-y-1 transition-transform">
            <div className="text-3xl">{f.icon}</div>
            <div className="mt-2 font-bold">{f.title}</div>
            <div className="text-xs text-muted-foreground mt-1">{f.desc}</div>
          </Link>
        ))}
      </section>
    </div>
  );
}
