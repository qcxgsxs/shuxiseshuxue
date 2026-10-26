import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { PageBackground } from "@/components/PageBackground";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center card-soft p-8">
        <div className="text-7xl">🌈</div>
        <h1 className="mt-4 text-3xl font-bold rainbow-text">404 迷路啦</h1>
        <p className="mt-2 text-sm text-muted-foreground">这颗小星星还没升起来，回到主页继续探索吧。</p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-full rainbow-bg px-5 py-2 text-sm font-semibold text-white shadow">
            回到主页
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "root" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center card-soft p-8">
        <h1 className="text-xl font-semibold">页面加载出了点问题</h1>
        <p className="mt-2 text-sm text-muted-foreground">别担心，可以重试或返回主页。</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="rounded-full rainbow-bg px-4 py-2 text-sm font-semibold text-white">重试</button>
          <a href="/" className="rounded-full border px-4 py-2 text-sm">主页</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "七彩星光的数学学习器 · 初高中数理化自学平台" },
      { name: "description", content: "面向初一到高三的数学、物理、化学自学平台：视频讲题、音频讲题、高等数学计算器、题库刷题、人教版/北师大版配套章节与实验视频。" },
      { property: "og:title", content: "七彩星光的数学学习器 · 初高中数理化自学平台" },
      { property: "og:description", content: "面向初一到高三的数学、物理、化学自学平台：视频讲题、音频讲题、高等数学计算器、题库刷题、人教版/北师大版配套章节与实验视频。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "七彩星光的数学学习器 · 初高中数理化自学平台" },
      { name: "twitter:description", content: "面向初一到高三的数学、物理、化学自学平台：视频讲题、音频讲题、高等数学计算器、题库刷题、人教版/北师大版配套章节与实验视频。" },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/8c004417-3516-41e0-8845-e04689380d18/id-preview-b052fedd--cfeba35b-226f-4c1b-8cd0-0061a100edd5.lovable.app-1784343835919.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/8c004417-3516-41e0-8845-e04689380d18/id-preview-b052fedd--cfeba35b-226f-4c1b-8cd0-0061a100edd5.lovable.app-1784343835919.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=ZCOOL+KuaiLe&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: lazy(async () => ({ default: NotFoundComponent })),
  errorComponent: lazy(async () => ({
    default: (props: ErrorComponentProps) => (
      <ErrorComponent error={props.error instanceof Error ? props.error : new Error(String(props.error))} reset={props.reset} />
    ),
  })),
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function NavBar() {
  const linkCls = "px-3 py-1.5 rounded-full text-sm font-medium hover:bg-secondary transition-colors";
  const active = { className: linkCls + " rainbow-bg text-white hover:opacity-90" };
  return (
    <header className="sticky top-0 z-40">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🌟</span>
          <span className="font-display text-lg font-bold rainbow-text">七彩星光</span>
        </Link>
        <nav className="flex items-center gap-1 flex-wrap">
          <Link to="/" activeOptions={{ exact: true }} activeProps={active} className={linkCls}>首页</Link>
          <Link to="/learn/$subject" params={{ subject: "math" }} activeProps={active} className={linkCls}>课程</Link>
          <Link to="/experiments" activeProps={active} className={linkCls}>实验室</Link>
          <Link to="/quiz" activeProps={active} className={linkCls}>题库</Link>
          <Link to="/calculator" activeProps={active} className={linkCls}>计算器</Link>
          <Link to="/search" activeProps={active} className={linkCls}>搜索</Link>
          <Link to="/offline" activeProps={active} className={linkCls}>离线</Link>
          <Link to="/auth" activeProps={active} className={linkCls}>我的</Link>
        </nav>
      </div>
    </header>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <PageBackground />
      <NavBar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="mt-16 border-t py-6 text-center text-xs text-muted-foreground">
        🌈 七彩星光的数学学习器 · 让每一颗小星星都能自由发光
      </footer>
    </QueryClientProvider>
  );
}
