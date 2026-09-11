import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SUBJECTS } from "@/lib/curriculum";
import { VIDEO_INDEX, type VideoItem } from "@/lib/video-index";
import { useOfflineList } from "@/lib/offline-list";

export const Route = createFileRoute("/offline")({
  component: OfflinePage,
  head: () => ({
    meta: [
      { title: "离线学习清单 · 无网也能安排学习 · 七彩星光" },
      { name: "description", content: "把要看的课程与实验视频加入离线学习清单，清单保存在本机，断网时依然可以打开查看学习安排。" },
      { property: "og:title", content: "离线学习清单 · 七彩星光" },
      { property: "og:description", content: "本机保存的学习清单，无网时依然可查看与规划" },
    ],
  }),
});

function OfflinePage() {
  const offline = useOfflineList();
  const [active, setActive] = useState<VideoItem | null>(null);
  const list = VIDEO_INDEX.filter((v) => offline.has(v.id));

  return (
    <div className="space-y-5">
      <div className="card-glass p-5">
        <h1 className="text-3xl font-bold rainbow-text">📥 离线学习清单</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          清单保存在这台设备上，断网时依然可以打开本页查看要学的内容。
          视频本身来自哔哩哔哩公开资源，版权保护下无法下载到本地；建议在有网时先在哔哩哔哩 App 中缓存同名视频，出门后照着清单学习。
        </p>
        {list.length > 0 && (
          <button onClick={offline.clear} className="mt-4 rounded-full border px-4 py-1.5 text-xs">清空清单</button>
        )}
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

      {list.length === 0 ? (
        <div className="card-glass p-8 text-center">
          <div className="text-5xl">🌈</div>
          <p className="mt-3 text-sm text-muted-foreground">清单还是空的，去搜索页把想学的视频加进来吧。</p>
          <Link to="/search" className="mt-5 inline-flex rounded-full rainbow-bg px-5 py-2 text-sm font-semibold text-white">
            去挑选视频
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((v) => (
            <div key={v.id} className="card-glass p-4">
              <div className="flex flex-wrap gap-1 text-xs">
                <span className="rounded-full bg-secondary/80 px-2 py-0.5">{SUBJECTS[v.subject]?.name}</span>
                <span className="rounded-full bg-secondary/80 px-2 py-0.5">{v.gradeName}</span>
                <span className="rounded-full bg-secondary/80 px-2 py-0.5">{v.textbook}</span>
              </div>
              <div className="mt-2 font-bold">{v.title}</div>
              <div className="mt-1 text-xs text-muted-foreground line-clamp-2">{v.points.join(" · ")}</div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => setActive(v)} className="rounded-full rainbow-bg px-3 py-1.5 text-xs font-semibold text-white">▶ 播放</button>
                <button onClick={() => offline.toggle(v.id)} className="rounded-full bg-secondary/80 px-3 py-1.5 text-xs">移出清单</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
