import {
  CURRICULUM,
  EXPERIMENTS,
  GRADES,
  SUBJECTS,
  TEXTBOOKS,
  type GradeKey,
  type SubjectKey,
} from "@/lib/curriculum";

export type VideoItem = {
  id: string;
  title: string;
  subject: SubjectKey;
  grade: GradeKey | null;
  gradeName: string;
  textbook: string;
  chapter: string;
  points: string[];
  videoBv: string;
  author?: string;
  kind: "course" | "experiment";
};

const TEXTBOOK_NAMES = TEXTBOOKS.map((t) => t.name);

function guessTextbook(text: string): string {
  const hit = TEXTBOOK_NAMES.find((n) => text.includes(n.replace("版", "")));
  return hit ?? "通用";
}

function buildIndex(): VideoItem[] {
  const items: VideoItem[] = [];

  (Object.keys(CURRICULUM) as SubjectKey[]).forEach((subject) => {
    const byGrade = CURRICULUM[subject];
    (Object.keys(byGrade) as GradeKey[]).forEach((grade) => {
      (byGrade[grade] ?? []).forEach((c) => {
        items.push({
          id: c.id,
          title: c.title,
          subject,
          grade,
          gradeName: GRADES.find((g) => g.key === grade)?.name ?? "",
          textbook: guessTextbook(`${c.title} ${c.author ?? ""} ${c.points.join(" ")}`),
          chapter: c.title,
          points: c.points,
          videoBv: c.videoBv,
          author: c.author,
          kind: "course",
        });
      });
    });
  });

  EXPERIMENTS.forEach((e) => {
    items.push({
      id: e.id,
      title: e.title,
      subject: e.subject as SubjectKey,
      grade: null,
      gradeName: "实验",
      textbook: e.textbook,
      chapter: e.title,
      points: [e.desc],
      videoBv: e.videoBv,
      kind: "experiment",
    });
  });

  return items;
}

export const VIDEO_INDEX: VideoItem[] = buildIndex();

export function findVideo(id: string) {
  return VIDEO_INDEX.find((v) => v.id === id);
}

export function subjectName(k: SubjectKey) {
  return SUBJECTS[k]?.name ?? k;
}
