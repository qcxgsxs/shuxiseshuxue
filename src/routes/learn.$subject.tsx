import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { SUBJECTS, GRADES, TEXTBOOKS, CURRICULUM, type SubjectKey, type GradeKey, type Chapter } from "@/lib/curriculum";

export const Route = createFileRoute("/learn/$subject")({
  component: LearnPage,
  head: ({ params }) => {
    const s = SUBJECTS[params.subject as SubjectKey];
    const name = s?.name ?? "课程";
    return {
      meta: [
        { title: `${name}课程 · 初高中${name}自学 · 七彩星光` },
        { name: "description", content: `初一到高三${name}全套章节，配套人教版、北师大版等教材，含视频音频讲题。` },
        { property: "og:title", content: `${name}课程 · 七彩星光` },
        { property: "og:description", content: `初一到高三${name}全套章节 · 视频音频讲题 · 配套课本` },
      ],
    };
  },
  loader: ({ params }) => {
    if (!(params.subject in SUBJECTS)) throw notFound();
    return {};
  },
});

function LearnPage() {
  const { subject } = Route.useParams();
  const s = SUBJECTS[subject as SubjectKey];
  const availableGrades = GRADES.filter((g) => CURRICULUM[s.key]?.[g.key]);
  const [grade, setGrade] = useState<GradeKey>(availableGrades[0].key);
  const [textbook, setTextbook] = useState(TEXTBOOKS[0].key);
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [mode, setMode] = useState<"video" | "audio">("video");

  const chapters = CURRICULUM[s.key]?.[grade] ?? [];
  const active = chapter ?? chapters[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="text-4xl">{s.emoji}</div>
        <div>
          <h1 className="text-3xl font-bold" style={{ color: s.color }}>{s.name}课程</h1>
          <p className="text-sm text-muted-foreground">{s.desc}</p>
        </div>
      </div>

      <div className="card-soft p-4 flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">学科：</span>
          {Object.values(SUBJECTS).map((sub) => (
            <Link key={sub.key} to="/learn/$subject" params={{ subject: sub.key }}
              className={`px-3 py-1 rounded-full text-sm ${sub.key===s.key?"rainbow-bg text-white":"bg-secondary"}`}>
              {sub.emoji} {sub.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="card-soft p-4 space-y-3">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm text-muted-foreground w-16">年级：</span>
          {availableGrades.map((g) => (
            <button key={g.key} onClick={() => { setGrade(g.key); setChapter(null); }}
              className={`px-3 py-1 rounded-full text-sm ${grade===g.key?"bg-primary text-primary-foreground":"bg-secondary"}`}>
              {g.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm text-muted-foreground w-16">教材：</span>
          {TEXTBOOKS.map((t) => (
            <button key={t.key} onClick={() => setTextbook(t.key)}
              className={`px-3 py-1 rounded-full text-sm ${textbook===t.key?"bg-accent text-accent-foreground":"bg-secondary"}`}>
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <aside className="card-soft p-3 h-fit">
          <div className="text-xs font-semibold text-muted-foreground px-2 py-2">章节目录</div>
          <div className="space-y-1">
            {chapters.map((c, i) => (
              <button key={c.id} onClick={() => setChapter(c)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm ${active?.id===c.id?"bg-primary text-primary-foreground":"hover:bg-secondary"}`}>
                <span className="opacity-60 mr-2">{String(i+1).padStart(2,"0")}</span>{c.title}
              </button>
            ))}
          </div>
        </aside>

        <section className="space-y-4">
          {active && (
            <>
              <div className="card-soft p-5">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <h2 className="text-xl font-bold">{active.title}</h2>
                  <div className="flex gap-1 bg-secondary rounded-full p-1">
                    <button onClick={() => setMode("video")} className={`px-3 py-1 text-sm rounded-full ${mode==="video"?"bg-card shadow":""}`}>🎬 视频讲题</button>
                    <button onClick={() => setMode("audio")} className={`px-3 py-1 text-sm rounded-full ${mode==="audio"?"bg-card shadow":""}`}>🎧 音频讲题</button>
                  </div>
                </div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {active.points.map((p) => (
                    <li key={p} className="text-xs px-3 py-1 rounded-full bg-secondary">{p}</li>
                  ))}
                </ul>
              </div>

              {mode === "video" ? (
                <div className="card-soft p-3 overflow-hidden">
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
                    {active.videoBv ? (
                      <iframe
                        title={active.title}
                        src={`https://player.bilibili.com/player.html?bvid=${active.videoBv}&page=1&autoplay=0&high_quality=1`}
                        allowFullScreen
                        scrolling="no"
                        className="absolute inset-0 w-full h-full border-0"
                      />
                    ) : (
                      <div className="absolute inset-0 grid place-items-center text-white/70 text-sm">视频筹备中</div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">视频源自哔哩哔哩公开教学资源，仅作学习示范。</p>
                </div>
              ) : (
                <div className="card-soft p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full rainbow-bg grid place-items-center text-3xl">🎧</div>
                    <div className="flex-1">
                      <div className="font-semibold">{active.title} · 音频讲解</div>
                      <div className="text-xs text-muted-foreground">适合课后复习、通勤学习</div>
                    </div>
                  </div>
                  <audio controls className="w-full mt-4">
                    <source src="" />
                    您的浏览器不支持音频播放。
                  </audio>
                  <div className="mt-3 text-sm p-3 rounded-lg bg-secondary/50">
                    <div className="font-semibold mb-1">📝 音频要点</div>
                    <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                      {active.points.map((p) => <li key={p}>{p}</li>)}
                    </ol>
                  </div>
                </div>
              )}

              <div className="grid gap-3 md:grid-cols-3">
                <Link to="/quiz" className="card-soft p-4 hover:-translate-y-0.5 transition">
                  <div className="text-2xl">📝</div>
                  <div className="font-semibold mt-1">配套练习</div>
                  <div className="text-xs text-muted-foreground">进入题库刷本章题</div>
                </Link>
                <Link to="/experiments" className="card-soft p-4 hover:-translate-y-0.5 transition">
                  <div className="text-2xl">🧪</div>
                  <div className="font-semibold mt-1">实验视频</div>
                  <div className="text-xs text-muted-foreground">配套课本实验演示</div>
                </Link>
                <Link to="/calculator" className="card-soft p-4 hover:-translate-y-0.5 transition">
                  <div className="text-2xl">🔢</div>
                  <div className="font-semibold mt-1">计算器</div>
                  <div className="text-xs text-muted-foreground">函数/微积分/矩阵</div>
                </Link>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
