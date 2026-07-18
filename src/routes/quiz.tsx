import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { QUESTIONS, SUBJECTS, GRADES, type SubjectKey, type GradeKey } from "@/lib/curriculum";

export const Route = createFileRoute("/quiz")({
  component: QuizPage,
  head: () => ({
    meta: [
      { title: "题库刷题 · 初高中数理化 · 七彩星光" },
      { name: "description", content: "初中高中数学、物理、化学题库，按年级筛选，含答案解析。" },
      { property: "og:title", content: "题库刷题 · 七彩星光" },
      { property: "og:description", content: "按学科年级筛选，含详细解析" },
    ],
  }),
});

function QuizPage() {
  const [subject, setSubject] = useState<SubjectKey | "all">("all");
  const [grade, setGrade] = useState<GradeKey | "all">("all");
  const list = useMemo(
    () => QUESTIONS.filter((q) => (subject==="all"||q.subject===subject) && (grade==="all"||q.grade===grade)),
    [subject, grade]
  );
  const [idx, setIdx] = useState(0);
  const q = list[idx];
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState({ right: 0, done: 0 });

  const reset = () => { setIdx(0); setPicked(null); setRevealed(false); setScore({ right: 0, done: 0 }); };

  const pick = (i: number) => {
    if (revealed) return;
    setPicked(i);
    setRevealed(true);
    setScore((s) => ({ right: s.right + (i === q.answer ? 1 : 0), done: s.done + 1 }));
  };
  const next = () => { setPicked(null); setRevealed(false); setIdx((i) => (i+1) % list.length); };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold rainbow-text">📝 题库刷题</h1>
          <p className="text-sm text-muted-foreground mt-1">选好学科年级，一题一题稳步过关。</p>
        </div>
        <div className="text-sm">
          正确 <span className="font-bold text-star-green" style={{ color: "var(--color-star-green)" }}>{score.right}</span> / 已答 {score.done}
          <button onClick={reset} className="ml-3 text-xs underline text-muted-foreground">重置</button>
        </div>
      </div>

      <div className="card-soft p-4 flex flex-wrap gap-2">
        <button onClick={() => { setSubject("all"); reset(); }} className={`px-3 py-1 rounded-full text-sm ${subject==="all"?"rainbow-bg text-white":"bg-secondary"}`}>全部学科</button>
        {Object.values(SUBJECTS).map((s) => (
          <button key={s.key} onClick={() => { setSubject(s.key); reset(); }} className={`px-3 py-1 rounded-full text-sm ${subject===s.key?"bg-primary text-primary-foreground":"bg-secondary"}`}>{s.emoji} {s.name}</button>
        ))}
        <span className="w-full h-0" />
        <button onClick={() => { setGrade("all"); reset(); }} className={`px-3 py-1 rounded-full text-sm ${grade==="all"?"bg-accent text-accent-foreground":"bg-secondary"}`}>全部年级</button>
        {GRADES.map((g) => (
          <button key={g.key} onClick={() => { setGrade(g.key); reset(); }} className={`px-3 py-1 rounded-full text-sm ${grade===g.key?"bg-accent text-accent-foreground":"bg-secondary"}`}>{g.name}</button>
        ))}
      </div>

      {q ? (
        <div className="card-soft p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded-full bg-secondary">{SUBJECTS[q.subject].name}</span>
            <span className="px-2 py-0.5 rounded-full bg-secondary">{GRADES.find((g)=>g.key===q.grade)?.name}</span>
            <span className="ml-auto text-muted-foreground">第 {idx+1} / {list.length} 题</span>
          </div>
          <div className="text-lg font-semibold">{q.stem}</div>
          <div className="grid gap-2 md:grid-cols-2">
            {q.options.map((opt, i) => {
              const isRight = i === q.answer;
              const cls = revealed
                ? isRight ? "border-green-500 bg-green-50 dark:bg-green-950"
                  : i === picked ? "border-red-500 bg-red-50 dark:bg-red-950"
                  : "opacity-60"
                : "hover:border-primary";
              return (
                <button key={i} onClick={() => pick(i)} className={`text-left border-2 rounded-xl p-3 transition ${cls}`}>
                  <span className="inline-block w-6 h-6 rounded-full bg-secondary text-center text-sm font-bold mr-2">{String.fromCharCode(65+i)}</span>
                  {opt}
                </button>
              );
            })}
          </div>
          {revealed && (
            <div className="p-4 rounded-xl bg-secondary/60 text-sm">
              <div className="font-semibold mb-1">💡 解析</div>
              <div>{q.explain}</div>
              <button onClick={next} className="mt-3 rounded-full rainbow-bg px-5 py-2 text-white text-sm font-semibold">下一题 →</button>
            </div>
          )}
        </div>
      ) : (
        <div className="card-soft p-8 text-center text-muted-foreground">当前筛选下没有题目，试试其它组合。</div>
      )}
    </div>
  );
}
