"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTodos } from "@/hooks/useTodos";
import { Category, Priority } from "@/types/todo";
import confetti from "canvas-confetti";
import {
  Sparkles, Briefcase, BookOpen, User, LayoutGrid,
  Search, Bell, Plus, Wand2, Trash2, ChevronDown,
  Timer, TrendingUp, CheckCircle2, Zap, Clock,
  Settings, Target, BarChart3, Calendar,
} from "lucide-react";
import Link from "next/link";

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const NAV = [
  { key: "All", label: "Все задачи", icon: LayoutGrid },
  { key: "Work", label: "Работа", icon: Briefcase },
  { key: "Study", label: "Учёба", icon: BookOpen },
  { key: "Personal", label: "Личное", icon: User },
] as const;

function Sidebar({
  active, setActive, progress, counts,
}: {
  active: Category | "All";
  setActive: (c: Category | "All") => void;
  progress: number;
  counts: Record<string, number>;
}) {
  return (
    <aside className="w-56 shrink-0 h-screen sticky top-0 flex flex-col bg-white border-r border-slate-100">
      <div className="px-5 py-4 border-b border-slate-100">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" strokeWidth={1.5} />
          </div>
          <span className="font-bold text-slate-900 tracking-tight text-[15px]">Flowra</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-3 flex flex-col gap-0.5 overflow-y-auto">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest px-2 mb-1.5">
          Разделы
        </p>
        {NAV.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 ${
              active === key
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            <div className="flex items-center gap-2">
              <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
              {label}
            </div>
            {counts[key] > 0 && (
              <span className={`text-[11px] px-1.5 py-0.5 rounded font-semibold ${
                active === key ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-400"
              }`}>
                {counts[key]}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="px-4 py-3 border-t border-slate-100">
        <div className="flex justify-between text-[11px] text-slate-500 mb-1.5 font-medium">
          <span>Прогресс</span>
          <span className="text-indigo-600 font-bold">{progress}%</span>
        </div>
        <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-indigo-500 rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      <div className="px-4 py-3 border-t border-slate-100 flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
          А
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-semibold text-slate-800 truncate">Аноним</p>
          <p className="text-[10px] text-slate-400">Free plan</p>
        </div>
        <Settings className="w-3.5 h-3.5 text-slate-300 hover:text-slate-500 cursor-pointer transition-colors" strokeWidth={1.5} />
      </div>
    </aside>
  );
}

// ─── TodoInput ────────────────────────────────────────────────────────────────
function TodoInput({ onAdd }: {
  onAdd: (t: string, c: Category, p: Priority, d?: string) => void;
}) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [cat, setCat] = useState<Category>("Personal");
  const [pri, setPri] = useState<Priority>("medium");

  const submit = async (useAI = false) => {
    if (!text.trim()) return;
    if (useAI) {
      setLoading(true);
      try {
        const res = await fetch("/api/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "parse", text }),
        });
        const d = await res.json();
        onAdd(d.text || text, d.category || cat, d.priority || pri, d.deadline);
        setText(""); setLoading(false); return;
      } catch { setLoading(false); }
    }
    onAdd(text, cat, pri);
    setText("");
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-3">
      {/* Input row */}
      <div className="flex gap-2 mb-2.5">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit(false)}
          placeholder='Новая задача или "Встреча с командой завтра в 10:00"...'
          className="flex-1 px-3 py-2 text-[13px] bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-300 focus:bg-white outline-none transition-all placeholder:text-slate-400"
        />
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => submit(true)}
          disabled={loading || !text.trim()}
          title="AI: определит дедлайн, категорию и приоритет автоматически"
          className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-[12px] font-semibold rounded-lg disabled:opacity-40 transition-colors"
        >
          {loading ? <span className="animate-spin">⏳</span> : <><Wand2 className="w-3.5 h-3.5" strokeWidth={1.5} />AI</>}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => submit(false)}
          disabled={!text.trim()}
          className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors disabled:opacity-40"
        >
          <Plus className="w-4 h-4 text-slate-600" strokeWidth={1.5} />
        </motion.button>
      </div>

      {/* Tags row */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[10px] text-slate-400 font-medium mr-0.5">Категория:</span>
        {(["Work", "Study", "Personal"] as Category[]).map((c) => (
          <button key={c} onClick={() => setCat(c)}
            className={`text-[11px] px-2 py-0.5 rounded-md border font-medium transition-all ${
              cat === c ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
            }`}>
            {c === "Work" ? "Работа" : c === "Study" ? "Учёба" : "Личное"}
          </button>
        ))}
        <span className="text-[10px] text-slate-400 font-medium ml-2 mr-0.5">Приоритет:</span>
        {([["low","🟢","Низкий"], ["medium","🟡","Средний"], ["high","🔴","Высокий"]] as [Priority,string,string][]).map(([p,e,l]) => (
          <button key={p} onClick={() => setPri(p)}
            className={`text-[11px] px-2 py-0.5 rounded-md border font-medium transition-all ${
              pri === p
                ? p === "high" ? "bg-red-50 text-red-600 border-red-200"
                  : p === "medium" ? "bg-amber-50 text-amber-600 border-amber-200"
                  : "bg-emerald-50 text-emerald-600 border-emerald-200"
                : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
            }`}>
            {e} {l}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── TodoItem ─────────────────────────────────────────────────────────────────
function TodoItem({ todo, onToggle, onDelete, onBreakdown, onToggleSub }: {
  todo: ReturnType<typeof useTodos>["todos"][number];
  onToggle: () => void;
  onDelete: () => void;
  onBreakdown: () => Promise<void>;
  onToggleSub: (id: string) => void;
}) {
  const [exp, setExp] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCheck = () => {
    if (!todo.done) confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 }, colors: ["#6366f1","#a5b4fc","#e0e7ff"] });
    onToggle();
  };

  const priDot: Record<string, string> = { high: "bg-red-400", medium: "bg-amber-400", low: "bg-emerald-400" };
  const catColor: Record<string, string> = { Work: "bg-blue-50 text-blue-600", Study: "bg-violet-50 text-violet-600", Personal: "bg-slate-100 text-slate-500" };
  const catLabel: Record<string, string> = { Work: "Работа", Study: "Учёба", Personal: "Личное" };
  const doneSubs = todo.subtasks.filter((s) => s.done).length;

  return (
    <motion.div layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}
      className={`bg-white rounded-xl border transition-all duration-150 group ${todo.done ? "border-slate-100 opacity-55" : "border-slate-100 hover:border-slate-200 hover:shadow-sm"}`}>
      <div className="flex items-center gap-3 px-4 py-3">
        <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${priDot[todo.priority]}`} />
        <button onClick={handleCheck}
          className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-all ${todo.done ? "bg-indigo-500 border-indigo-500" : "border-slate-300 hover:border-indigo-400"}`}>
          {todo.done && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>}
        </button>

        <div className="flex-1 min-w-0 flex items-center gap-2.5">
          <span className={`text-[13px] font-medium ${todo.done ? "line-through text-slate-400" : "text-slate-800"}`}>{todo.text}</span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold shrink-0 ${catColor[todo.category]}`}>{catLabel[todo.category]}</span>
          {todo.deadline && <span className="text-[10px] text-slate-400 shrink-0">📅 {todo.deadline}</span>}
          {todo.subtasks.length > 0 && (
            <span className="text-[10px] text-slate-400 shrink-0">{doneSubs}/{todo.subtasks.length} подзадач</span>
          )}
        </div>

        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={async () => { setLoading(true); await onBreakdown(); setLoading(false); setExp(true); }}
            title="Разбить на подзадачи с AI"
            className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-300 hover:text-indigo-500 transition-colors">
            {loading ? <span className="text-xs animate-spin">⏳</span> : <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />}
          </button>
          {todo.subtasks.length > 0 && (
            <button onClick={() => setExp(!exp)} className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-300 hover:text-slate-500 transition-colors">
              <motion.div animate={{ rotate: exp ? 180 : 0 }} transition={{ duration: 0.15 }}>
                <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.5} />
              </motion.div>
            </button>
          )}
          <button onClick={onDelete} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-200 hover:text-red-400 transition-colors">
            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Subtask progress bar */}
      {todo.subtasks.length > 0 && (
        <div className="px-4 pb-1">
          <div className="h-0.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div className="h-full bg-indigo-400 rounded-full" animate={{ width: `${(doneSubs / todo.subtasks.length) * 100}%` }} transition={{ duration: 0.3 }} />
          </div>
        </div>
      )}

      {/* Subtasks */}
      <AnimatePresence>
        {exp && todo.subtasks.length > 0 && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.18 }} className="overflow-hidden">
            <div className="px-4 pb-3 pt-1 flex flex-col gap-1.5 border-t border-slate-50 ml-8">
              {todo.subtasks.map((s, i) => (
                <motion.div key={s.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }} className="flex items-center gap-2">
                  <button onClick={() => onToggleSub(s.id)}
                    className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center shrink-0 transition-all ${s.done ? "bg-indigo-400 border-indigo-400" : "border-slate-300 hover:border-indigo-300"}`}>
                    {s.done && <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>}
                  </button>
                  <span className={`text-[12px] ${s.done ? "line-through text-slate-400" : "text-slate-600"}`}>{s.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Stats Panel ──────────────────────────────────────────────────────────────
function StatsPanel({ todos }: { todos: ReturnType<typeof useTodos>["todos"] }) {
  const done = todos.filter((t) => t.done).length;
  const total = todos.length;
  const high = todos.filter((t) => t.priority === "high" && !t.done).length;
  const withDeadline = todos.filter((t) => t.deadline && !t.done).length;
  const DAYS = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
  const bars = [2,4,3,6,5,3,done || 0];
  const max = Math.max(...bars, 1);

  const stats = [
    { label: "Выполнено", value: done, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
    { label: "Срочных", value: high, icon: Zap, color: "text-red-400", bg: "bg-red-50" },
    { label: "Дедлайны", value: withDeadline, icon: Clock, color: "text-amber-500", bg: "bg-amber-50" },
    { label: "Всего", value: total, icon: TrendingUp, color: "text-indigo-500", bg: "bg-indigo-50" },
  ];

  const upcoming = todos.filter((t) => t.deadline && !t.done).slice(0, 3);

  return (
    <aside className="w-60 shrink-0 flex flex-col gap-3">
      {/* Stats grid */}
      <div className="bg-white rounded-xl border border-slate-100 p-4">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <BarChart3 className="w-3 h-3" strokeWidth={1.5} /> Статистика
        </p>
        <div className="grid grid-cols-2 gap-2">
          {stats.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className={`${bg} rounded-lg p-2.5`}>
              <Icon className={`w-3.5 h-3.5 ${color} mb-1`} strokeWidth={1.5} />
              <p className="text-2xl font-bold text-slate-800 leading-none">{value}</p>
              <p className="text-[10px] text-slate-500 font-medium mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly chart */}
      <div className="bg-white rounded-xl border border-slate-100 p-4">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <TrendingUp className="w-3 h-3" strokeWidth={1.5} /> Активность
        </p>
        <div className="flex items-end gap-1 h-14">
          {bars.map((val, i) => (
            <div key={i} className="flex flex-col items-center gap-1 flex-1">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(val / max) * 100}%` }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className={`w-full rounded-sm min-h-[3px] ${i === 6 ? "bg-indigo-500" : "bg-slate-100"}`}
              />
              <span className="text-[9px] text-slate-400">{DAYS[i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming deadlines */}
      <div className="bg-white rounded-xl border border-slate-100 p-4">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <Calendar className="w-3 h-3" strokeWidth={1.5} /> Дедлайны
        </p>
        {upcoming.length === 0 ? (
          <p className="text-[12px] text-slate-400 text-center py-2">Нет дедлайнов 🎉</p>
        ) : upcoming.map((t) => (
          <div key={t.id} className="flex items-center gap-2 mb-2 last:mb-0">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
            <p className="text-[12px] text-slate-600 truncate flex-1">{t.text}</p>
            <span className="text-[10px] text-slate-400 shrink-0">{t.deadline}</span>
          </div>
        ))}
      </div>

      {/* Focus mode card */}
      <div className="bg-indigo-600 rounded-xl p-4 text-white">
        <div className="flex items-center gap-1.5 mb-1">
          <Target className="w-3.5 h-3.5" strokeWidth={1.5} />
          <p className="text-[11px] font-semibold uppercase tracking-widest opacity-80">Фокус-режим</p>
        </div>
        <p className="text-[12px] opacity-70 mb-3">Сосредоточься на одной задаче с таймером Pomodoro</p>
        <button className="w-full bg-white/20 hover:bg-white/30 transition-colors text-white text-[12px] font-semibold py-1.5 rounded-lg">
          Начать →
        </button>
      </div>
    </aside>
  );
}

// ─── Focus Mode ───────────────────────────────────────────────────────────────
function FocusMode({ task, onExit }: { task: string; onExit: () => void }) {
  const [sec, setSec] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSec((s) => s > 0 ? s - 1 : 0), 1000);
    return () => clearInterval(id);
  }, [running]);
  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");
  const pct = ((25 * 60 - sec) / (25 * 60)) * 100;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.2 }}
        className="bg-white rounded-2xl p-10 max-w-sm w-full mx-4 text-center shadow-2xl">
        <div className="flex items-center justify-center gap-1.5 mb-6">
          <Timer className="w-4 h-4 text-indigo-500" strokeWidth={1.5} />
          <span className="text-[11px] font-semibold text-indigo-500 uppercase tracking-widest">Режим фокуса</span>
        </div>
        <p className="text-[15px] font-semibold text-slate-800 mb-6 leading-snug">{task}</p>

        {/* Circle timer */}
        <div className="relative w-32 h-32 mx-auto mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#E2E8F0" strokeWidth="6" />
            <motion.circle cx="50" cy="50" r="45" fill="none" stroke="#6366f1" strokeWidth="6"
              strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 45}`}
              animate={{ strokeDashoffset: 2 * Math.PI * 45 * (1 - pct / 100) }}
              transition={{ duration: 0.5 }} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-slate-800 font-mono tracking-tight">{mm}:{ss}</span>
          </div>
        </div>

        <div className="flex gap-2 justify-center mb-6">
          <button onClick={() => setRunning(!running)}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-[13px] transition-colors">
            {running ? "Пауза" : "Старт"}
          </button>
          <button onClick={() => { setSec(25 * 60); setRunning(false); }}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-[13px] transition-colors">
            Сброс
          </button>
        </div>
        <button onClick={onExit} className="text-[12px] text-slate-400 hover:text-slate-600 transition-colors">← Выйти</button>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const { todos, addTodo, toggleTodo, deleteTodo, addSubtasks, toggleSubtask } = useTodos();
  const [filter, setFilter] = useState<Category | "All">("All");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"active" | "done">("active");
  const [focusTask, setFocusTask] = useState<string | null>(null);
  const [cheer, setCheer] = useState("Продуктивного дня! ✨");

  const done = todos.filter((t) => t.done).length;
  const progress = todos.length ? Math.round((done / todos.length) * 100) : 0;
  const counts: Record<string, number> = {
    All: todos.filter((t) => !t.done).length,
    Work: todos.filter((t) => t.category === "Work" && !t.done).length,
    Study: todos.filter((t) => t.category === "Study" && !t.done).length,
    Personal: todos.filter((t) => t.category === "Personal" && !t.done).length,
  };

  const filtered = todos
    .filter((t) => filter === "All" || t.category === filter)
    .filter((t) => !search || t.text.toLowerCase().includes(search.toLowerCase()))
    .filter((t) => tab === "active" ? !t.done : t.done);

  useEffect(() => {
    fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "cheer", text: String(done) }) })
      .then((r) => r.json()).then((d) => setCheer(d.phrase)).catch(() => {});
  }, [done]);

  const breakdown = async (id: string, text: string) => {
    const res = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "breakdown", text }) });
    const d = await res.json();
    addSubtasks(id, d.subtasks);
  };

  const firstPending = todos.find((t) => !t.done);

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar active={filter} setActive={setFilter} progress={progress} counts={counts} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-10 bg-white/85 backdrop-blur-md border-b border-slate-100 px-6 py-2.5 flex items-center gap-3">
          <div className="flex-1 relative max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Поиск задач..."
              className="w-full pl-8 pr-3 py-1.5 text-[13px] bg-slate-100 rounded-lg border border-transparent focus:border-indigo-300 focus:bg-white outline-none transition-all placeholder:text-slate-400" />
          </div>
          <div className="flex-1" />
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 rounded-lg border border-indigo-100">
            <Sparkles className="w-3 h-3 text-indigo-500 shrink-0" strokeWidth={1.5} />
            <span className="text-[11px] text-indigo-600 font-medium">{cheer}</span>
          </div>
          <button className="relative p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
            <Bell className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
          </button>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold cursor-pointer">А</div>
        </header>

        {/* Content */}
        <div className="flex-1 flex gap-5 p-5 max-w-7xl w-full mx-auto">
          {/* Tasks column */}
          <div className="flex-1 flex flex-col gap-3 min-w-0">
            {/* Page header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-[18px] font-bold tracking-tight text-slate-900">
                  {filter === "All" ? "Все задачи" : filter === "Work" ? "Работа" : filter === "Study" ? "Учёба" : "Личное"}
                </h1>
                <p className="text-[12px] text-slate-400 mt-0.5">{counts[filter]} активных · {done} выполнено</p>
              </div>
              <button onClick={() => firstPending && setFocusTask(firstPending.text)} disabled={!firstPending}
                className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg border border-indigo-200 transition-colors disabled:opacity-40">
                <Target className="w-3.5 h-3.5" strokeWidth={1.5} /> Фокус
              </button>
            </div>

            <TodoInput onAdd={addTodo} />

            {/* Tabs */}
            <div className="flex gap-1 bg-slate-100 rounded-lg p-0.5 w-fit">
              {(["active", "done"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`text-[12px] font-semibold px-3 py-1.5 rounded-md transition-all duration-150 ${tab === t ? "bg-white text-slate-700 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}>
                  {t === "active" ? `Активные (${counts[filter]})` : `Выполненные (${done})`}
                </button>
              ))}
            </div>

            {/* Task list */}
            <div className="flex flex-col gap-2">
              <AnimatePresence mode="popLayout">
                {filtered.length === 0 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-14 text-slate-400">
                    <p className="text-3xl mb-2">{tab === "active" ? "✅" : "📋"}</p>
                    <p className="text-[13px] font-medium">{tab === "active" ? "Нет активных задач" : "Нет выполненных"}</p>
                    <p className="text-[11px] mt-1 text-slate-300">{tab === "active" ? "Добавь первую задачу выше" : "Выполни задачу, чтобы она появилась здесь"}</p>
                  </motion.div>
                )}
                {filtered.map((todo) => (
                  <TodoItem key={todo.id} todo={todo}
                    onToggle={() => toggleTodo(todo.id)}
                    onDelete={() => deleteTodo(todo.id)}
                    onBreakdown={() => breakdown(todo.id, todo.text)}
                    onToggleSub={(sid) => toggleSubtask(todo.id, sid)}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Right panel */}
          <StatsPanel todos={todos} />
        </div>
      </div>

      {/* Focus modal */}
      {focusTask && <FocusMode task={focusTask} onExit={() => setFocusTask(null)} />}
    </div>
  );
}