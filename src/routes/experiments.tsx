import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { EXPERIMENTS } from "@/lib/curriculum";

export const Route = createFileRoute("/experiments")({
  component: ExperimentsPage,
  head: () => ({
    meta: [
      { title: "配套课本实验视频 · 物理 化学 · 七彩星光" },
      { name: "description", content: "人教版初中高中物理化学教材配套实验视频集合：凸透镜成像、氧气制取、粗盐提纯等经典实验演示。" },
      { property: "og:title", content: "配套课本实验视频 · 七彩星光" },
      { property: "og:description", content: "人教版物理化学教材配套实验视频集合" },
    ],
  }),
});

function ExperimentsPage() {
  const [filter, setFilter] = useState<"all" | "physics" | "chemistry">("all");
  const list = EXPERIMENTS.filter((e) => filter === "all" || e.subject === filter);
  const [active, setActive] = useState(EXPERIMENTS[0]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold rainbow-text">🧪 配套课本实验室</h1>
        <p className="text-sm text-muted-foreground mt-1">
          人教版初高中物理、化学教材配套实验视频，源自公开教学资源。
        </p>
      </div>

      <div className="flex gap-2">
        {[
          { k: "all", label: "全部", emoji: "🌈" },
          { k: "physics", label: "物理", emoji: "🔭" },
          { k: "chemistry", label: "化学", emoji: "⚗️" },
        ].map((t) => (
          <button key={t.k} onClick={() => setFilter(t.k as never)}
            className={`px-4 py-2 rounded-full text-sm ${filter===t.k?"rainbow-bg text-white":"bg-secondary"}`}>
            {t.emoji} {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="card-soft p-3">
          <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
            <iframe
              title={active.title}
              src={`https://player.bilibili.com/player.html?bvid=${active.videoBv}&page=1&high_quality=1`}
              allowFullScreen
              scrolling="no"
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
          <div className="p-3">
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-0.5 rounded-full bg-secondary">{active.textbook}</span>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: active.subject==="physics"?"var(--color-star-orange)":"var(--color-star-green)", color: "white" }}>
                {active.subject === "physics" ? "物理" : "化学"}
              </span>
            </div>
            <h2 className="mt-2 text-xl font-bold rainbow-text">{active.title}</h2>
            <p className="text-sm text-muted-foreground mt-1">{active.desc}</p>
          </div>
        </div>

        <div className="space-y-2 max-h-[600px] overflow-auto pr-1">
          {list.map((e) => (
            <button key={e.id} onClick={() => setActive(e)}
              className={`w-full text-left card-soft p-3 ${active.id===e.id?"ring-2 ring-primary":""}`}>
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded-full bg-secondary">{e.textbook}</span>
              </div>
              <div className="font-semibold mt-1">{e.title}</div>
              <div className="text-xs text-muted-foreground line-clamp-2">{e.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
