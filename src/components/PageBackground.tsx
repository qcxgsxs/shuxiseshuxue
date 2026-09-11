import { useRouterState } from "@tanstack/react-router";
import { backgroundFor } from "@/lib/backgrounds";

export function PageBackground() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const url = backgroundFor(pathname);
  return (
    <div aria-hidden className="fixed inset-0 -z-10">
      <img src={url} alt="" className="h-full w-full object-cover" />
    </div>
  );
}
