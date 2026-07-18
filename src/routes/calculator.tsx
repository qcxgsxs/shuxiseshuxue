import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { create, all } from "mathjs";

const math = create(all, {});

export const Route = createFileRoute("/calculator")({
  component: CalcPage,
  head: () => ({
    meta: [
      { title: "高等数学计算器 · 七彩星光" },
      { name: "description", content: "支持函数、微分、积分、矩阵、方程求解、单位换算的高等数学计算器。" },
      { property: "og:title", content: "高等数学计算器 · 七彩星光" },
      { property: "og:description", content: "函数 · 微积分 · 矩阵 · 方程一站式计算" },
    ],
  }),
});

const EXAMPLES = [
  { label: "基础运算", expr: "2^10 + sqrt(144) - 5!" },
  { label: "解方程", expr: "solve(x^2 - 5x + 6 = 0, x)" },
  { label: "求导", expr: "derivative('sin(x)^2 + 3x', 'x')" },
  { label: "定积分", expr: "integrate(x^2, x, 0, 3)" },
  { label: "矩阵乘法", expr: "[[1,2],[3,4]] * [[5,6],[7,8]]" },
  { label: "行列式", expr: "det([[1,2,3],[4,5,6],[7,8,10]])" },
  { label: "三角函数", expr: "sin(pi/6) + cos(pi/3)" },
  { label: "对数", expr: "log(1000, 10) + ln(e^3)" },
];

function evaluate(expr: string): string {
  const src = expr.trim();
  if (!src) return "";
  // solve(EQ, x)
  const solveMatch = src.match(/^solve\((.+),\s*([a-zA-Z]\w*)\)$/s);
  if (solveMatch) {
    const [, eq, v] = solveMatch;
    const roots = math.polynomialRoot ? undefined : undefined;
    void roots;
    // fall back to symbolic simplification via nerdamer-like: use math.simplify
    try {
      const parts = eq.split("=");
      const lhs = parts[0];
      const rhs = parts[1] ?? "0";
      const zeroForm = math.simplify(`(${lhs}) - (${rhs})`).toString();
      // try quadratic ax^2+bx+c: use math.polynomialRoot if available
      const node = math.parse(zeroForm);
      const coeffs: number[] = [];
      // extract coefficients up to degree 4 via evaluation at points
      const f = node.compile();
      const N = 5;
      // build Vandermonde
      const A: number[][] = [];
      const b: number[] = [];
      for (let i = 0; i < N; i++) {
        const x = i - 2;
        A.push([1, x, x*x, x*x*x, x*x*x*x]);
        b.push(Number(f.evaluate({ [v]: x })));
      }
      const c = math.lusolve(A, b) as unknown as number[][];
      const arr = c.map((r) => Number(r[0]));
      while (arr.length && Math.abs(arr[arr.length-1]) < 1e-9) arr.pop();
      if (arr.length <= 3) {
        const roots2 = math.polynomialRoot(...arr) as unknown as (number | { re:number; im:number })[];
        return `${v} = ${roots2.map(String).join(", ")}`;
      }
      return `零点表达式: ${zeroForm} = 0`;
    } catch (e) { return "解方程失败：" + (e as Error).message; }
  }
  const derivMatch = src.match(/^derivative\(\s*['"](.+)['"]\s*,\s*['"]?(\w+)['"]?\s*\)$/s);
  if (derivMatch) {
    const [, ex, v] = derivMatch;
    return math.derivative(ex, v).toString();
  }
  const intMatch = src.match(/^integrate\((.+),\s*(\w+),\s*([^,]+),\s*([^)]+)\)$/s);
  if (intMatch) {
    const [, ex, v, a, bStr] = intMatch;
    const f = math.parse(ex).compile();
    const A = Number(math.evaluate(a));
    const B = Number(math.evaluate(bStr));
    // Simpson's rule
    const n = 1000;
    const h = (B - A) / n;
    let sum = Number(f.evaluate({ [v]: A })) + Number(f.evaluate({ [v]: B }));
    for (let i = 1; i < n; i++) {
      const x = A + i * h;
      sum += (i % 2 === 0 ? 2 : 4) * Number(f.evaluate({ [v]: x }));
    }
    return String((h / 3) * sum);
  }
  const r = math.evaluate(src);
  return math.format(r, { precision: 12 });
}

function CalcPage() {
  const [expr, setExpr] = useState("2^10 + sqrt(144) - 5!");
  const [history, setHistory] = useState<{ e: string; r: string }[]>([]);

  const result = useMemo(() => {
    try { return evaluate(expr); }
    catch (e) { return "⚠️ " + (e as Error).message; }
  }, [expr]);

  const commit = () => setHistory((h) => [{ e: expr, r: result }, ...h].slice(0, 20));

  const keys = ["7","8","9","/","(",")","4","5","6","*","^","!","1","2","3","-","sqrt(","pi","0",".","+","=","e","x"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold rainbow-text">🔢 高等数学计算器</h1>
        <p className="text-sm text-muted-foreground mt-1">
          支持函数、微分、积分、矩阵、方程求解 —— 输入示例可直接点选。
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
        <div className="card-soft p-5 space-y-3">
          <label className="text-xs text-muted-foreground">输入表达式</label>
          <textarea
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            rows={3}
            className="w-full font-mono text-sm p-3 rounded-lg border bg-input/40 focus:outline-none focus:ring-2 focus:ring-ring resize-y"
          />
          <div className="grid grid-cols-6 gap-1.5">
            {keys.map((k) => (
              <button key={k} onClick={() => setExpr((s) => s + k)}
                className="rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground text-sm py-2 font-mono">
                {k}
              </button>
            ))}
            <button onClick={() => setExpr("")} className="col-span-2 rounded-lg bg-destructive text-destructive-foreground text-sm py-2">清空</button>
            <button onClick={() => setExpr((s) => s.slice(0, -1))} className="col-span-2 rounded-lg bg-muted text-sm py-2">⌫</button>
            <button onClick={commit} className="col-span-2 rounded-lg rainbow-bg text-white text-sm py-2 font-semibold">= 记录</button>
          </div>
          <div className="rounded-xl p-4 bg-gradient-to-br from-primary/10 to-accent/10 border">
            <div className="text-xs text-muted-foreground mb-1">结果</div>
            <div className="font-mono text-lg break-all">{result || "—"}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card-soft p-4">
            <div className="text-sm font-semibold mb-2">📖 示例</div>
            <div className="space-y-1">
              {EXAMPLES.map((ex) => (
                <button key={ex.label} onClick={() => setExpr(ex.expr)}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-secondary text-sm">
                  <div className="font-medium">{ex.label}</div>
                  <div className="text-xs text-muted-foreground font-mono truncate">{ex.expr}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="card-soft p-4">
            <div className="text-sm font-semibold mb-2">🕘 历史</div>
            {history.length === 0 ? (
              <div className="text-xs text-muted-foreground">还没有记录</div>
            ) : (
              <ul className="space-y-2 text-xs">
                {history.map((h, i) => (
                  <li key={i} className="border-b pb-1">
                    <div className="font-mono">{h.e}</div>
                    <div className="text-primary font-mono">= {h.r}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
