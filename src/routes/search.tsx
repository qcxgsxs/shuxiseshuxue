import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GRADES, SUBJECTS, type GradeKey, type SubjectKey } from "@/lib/curriculum";
import { VIDEO_INDEX, type VideoItem } from "@/lib/video-index";
import { useOfflineList } from "@/lib/offline-list";

export const Route = createFileRoute("/search")({
  component: SearchPage,
  head: () => ({
    meta: [
      { title: "全站视频搜索 · 学科年级教材章节筛选 · 七彩星光" },
      { name: "description", content: "在七彩星光内搜索初一到高三数学物理化学全部教学与实验视频，可按学科、年级、教材版本、章节关键词筛选。" },
      { property: "og:title", content: "全站视频搜索 · 七彩星光" },
      { property: "og:description", content: "关键词 + 学科 / 年级 / 版本 / 章节 多维筛选全站视频资源" },
    ],
  }),
});

const TEXTBOOK_OPTIONS = Array.from(new Set(VIDEO_INDEX.map((v) => v.textbook))).sort();

function SearchPage() {
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState<SubjectKey | "all">("all");
  const [grade, setGrade] = useState<GradeKey | "all">("all");
  const [textbook, setTextbook] = useState<string>("all");
  const [kind, setKind] = useState<"all" | "course" | "experiment">("all");
  const [active, setActive] = useState<VideoItem | null>(null);
  const offline = useOfflineList();

  const results = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return VIDEO_INDEX.filter((v) => {
      if (subject !== "all" && v.subject !== subject) return false;
      if (grade !== "all" && v.grade !== grade) return false;
      if (textbook !== "all" && v.textbook !== textbook) return false;
      if (kind !== "all" && v.kind !== kind) return false;
      if (!kw) return true;
      return `${v.title} ${v.chapter} ${v.points.join(" ")} ${v.author ?? ""} ${v.textbook} ${v.gradeName}`
        .toLowerCase()
        .includes(kw);
    });
  }, [q, subject, grade, textbook, kind]);

  const chip = (on: boolean) =>
    `px-3 py-1 rounded-full text-sm transition ${on ? "rainbow-bg text-white" : "bg-secondary/80"}`;

  return (
    <div className="space-y-5">
      <div className="card-glass p-5">
        <h1 className="text-3xl font-bold rainbow-text">🔍 全站资源搜索</h1>
        <p className="text-sm text-muted-foreground mt-1">
          共 {VIDEO_INDEX.length} 个视频资源，支持关键词与学科 / 年级 / 版本 / 章节筛选。
        </p>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索章节、知识点、老师，例如：圆锥曲线 / 凸透镜 / 有理数"
          className="mt-4 w-full rounded-full border bg-transparent px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="card-glass p-4 space-y-3 text-sm">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-muted-foreground w-16">学科</span>
          <button className={chip(subject === "all")} onClick={() => setSubject("all")}>全部</button>
          {Object.values(SUBJECTS).map((s) => (
            <button key={s.key} className={chip(subject === s.key)} onClick={() => setSubject(s.key)}>
              {s.emoji} {s.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-muted-foreground w-16">年级</span>
          <button className={chip(grade === "all")} onClick={() => setGrade("all")}>全部</button>
          {GRADES.map((g) => (
            <button key={g.key} className={chip(grade === g.key)} onClick={() => setGrade(g.key)}>
              {g.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-muted-foreground w-16">版本</span>
          <button className={chip(textbook === "all")} onClick={() => setTextbook("all")}>全部</button>
          {TEXTBOOK_OPTIONS.map((t) => (
            <button key={t} className={chip(textbook === t)} onClick={() => setTextbook(t)}>{t}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-muted-foreground w-16">类型</span>
          {[
            { k: "all", label: "全部" },
            { k: "course", label: "🎬 课程讲题" },
            { k: "experiment", label: "🧪 课本实验" },
          ].map((t) => (
            <button key={t.k} className={chip(kind === t.k)} onClick={() => setKind(t.k as never)}>{t.label}</button>
          ))}
        </div>
      </div>

      {active && (
        <div className="card-glass p-3">
          <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
            <iframe
              title={active.title}
              src={`https://player.bilibili.com/player.html?bvid=${active.videoBv}&page=1&high_quality=1`}
              allowFullScreen
              scrolling="no"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          <div className="p-3 font-semibold">{active.title}</div>
        </div>
      )}

      <div className="text-sm text-muted-foreground">共找到 {results.length} 条结果</div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {results.map((v) => (
          <div key={`${v.kind}-${v.id}`} className="card-glass p-4 flex flex-col">
            <div className="flex flex-wrap gap-1 text-xs">
              <span className="px-2 py-0.5 rounded-full bg-secondary/80">{SUBJECTS[v.subject]?.name}</span>
              <span className="px-2 py-0.5 rounded-full bg-secondary/80">{v.gradeName}</span>
              <span className="px-2 py-0.5 rounded-full bg-secondary/80">{v.textbook}</span>
            </div>
            <div className="mt-2 font-bold">{v.title}</div>
            <div className="mt-1 text-xs text-muted-foreground line-clamp-2">{v.points.join(" · ")}</div>
            {v.author && <div className="mt-1 text-xs text-muted-foreground">讲师：{v.author}</div>}
            <div className="mt-3 flex gap-2">
              <button onClick={() => setActive(v)} className="rounded-full rainbow-bg px-3 py-1.5 text-xs font-semibold text-white">
                ▶ 播放
              </button>
              <button
                onClick={() => offline.toggle(v.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${offline.has(v.id) ? "bg-primary text-primary-foreground" : "bg-secondary/80"}`}
              >
                {offline.has(v.id) ? "✓ 已加入清单" : "＋ 离线清单"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
