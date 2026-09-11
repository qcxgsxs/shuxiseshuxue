import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { VideoItem } from "@/lib/video-index";

/** 云端收藏（登录后跨设备同步） */
export function useFavorites(userId?: string) {
  const [ids, setIds] = useState<string[]>([]);

  const load = useCallback(async () => {
    if (!userId) return setIds([]);
    const { data } = await supabase.from("favorites").select("video_id");
    setIds((data ?? []).map((r) => r.video_id));
  }, [userId]);

  useEffect(() => {
    void load();
  }, [load]);

  const toggle = async (v: VideoItem) => {
    if (!userId) return;
    if (ids.includes(v.id)) {
      setIds(ids.filter((x) => x !== v.id));
      await supabase.from("favorites").delete().eq("user_id", userId).eq("video_id", v.id);
    } else {
      setIds([...ids, v.id]);
      await supabase.from("favorites").insert({
        user_id: userId,
        video_id: v.id,
        title: v.title,
        subject: v.subject,
        grade: v.gradeName,
        video_bv: v.videoBv,
      });
    }
  };

  return { ids, has: (id: string) => ids.includes(id), toggle, reload: load };
}

/** 学习进度：打开视频时开始计时，自动累加并同步到云端，可跨设备续学 */
export function useWatchProgress(userId: string | undefined, video: VideoItem | null) {
  useEffect(() => {
    if (!userId || !video) return;
    let seconds = 0;
    const flush = async () => {
      if (seconds <= 0) return;
      const add = seconds;
      seconds = 0;
      const { data } = await supabase
        .from("watch_progress")
        .select("seconds_watched")
        .eq("user_id", userId)
        .eq("video_id", video.id)
        .maybeSingle();
      await supabase.from("watch_progress").upsert(
        {
          user_id: userId,
          video_id: video.id,
          title: video.title,
          subject: video.subject,
          grade: video.gradeName,
          video_bv: video.videoBv,
          seconds_watched: (data?.seconds_watched ?? 0) + add,
        },
        { onConflict: "user_id,video_id" },
      );
    };
    const tick = setInterval(() => {
      seconds += 10;
    }, 10_000);
    const sync = setInterval(() => void flush(), 30_000);
    return () => {
      clearInterval(tick);
      clearInterval(sync);
      void flush();
    };
  }, [userId, video]);
}
