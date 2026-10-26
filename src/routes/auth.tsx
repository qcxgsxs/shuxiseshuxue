import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  head: () => ({
    meta: [
      { title: "登录 / 注册 · 同步收藏与学习进度 · 七彩星光" },
      { name: "description", content: "登录七彩星光，收藏课程视频并在手机、平板、电脑之间同步学习进度，随时继续上次的学习。" },
      { property: "og:title", content: "登录 / 注册 · 七彩星光" },
      { property: "og:description", content: "登录后收藏课程、跨设备续学" },
    ],
  }),
});

function AuthPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setMsg("");
    const res =
      mode === "in"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: window.location.origin },
          });
    setBusy(false);
    if (res.error) return setMsg(res.error.message);
    if (mode === "up" && !res.data.session) return setMsg("注册成功，请到邮箱点击确认链接后再登录。");
    void navigate({ to: "/" });
  };

  const google = async () => {
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) setMsg("Google 登录失败，请稍后再试。");
  };

  if (user) {
    return (
      <div className="card-glass mx-auto max-w-md p-8 text-center">
        <div className="text-5xl">🌟</div>
        <h1 className="mt-3 text-2xl font-bold rainbow-text">已登录</h1>
        <p className="mt-2 text-sm text-muted-foreground">{user.email}</p>
        <button onClick={() => void signOut()} className="mt-6 rounded-full border px-5 py-2 text-sm">退出登录</button>
      </div>
    );
  }

  return (
    <div className="card-glass mx-auto max-w-md p-8">
      <h1 className="text-2xl font-bold rainbow-text text-center">{mode === "in" ? "登录七彩星光" : "注册七彩星光"}</h1>
      <p className="mt-2 text-center text-sm text-muted-foreground">登录后收藏课程、跨设备同步学习进度</p>
      <div className="mt-6 space-y-3">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="邮箱"
          className="w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="密码（至少 6 位）"
          className="w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary" />
        <button disabled={busy} onClick={() => void submit()}
          className="w-full rounded-xl rainbow-bg py-2.5 text-sm font-semibold text-white disabled:opacity-60">
          {busy ? "请稍候…" : mode === "in" ? "登录" : "注册"}
        </button>
        <button onClick={() => void google()} className="w-full rounded-xl border bg-transparent py-2.5 text-sm font-semibold">
          使用 Google 账号继续
        </button>
      </div>
      {msg && <p className="mt-4 text-center text-sm text-destructive">{msg}</p>}
      <button onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-5 w-full text-center text-xs text-muted-foreground underline">
        {mode === "in" ? "还没有账号？去注册" : "已有账号？去登录"}
      </button>
    </div>
  );
}
