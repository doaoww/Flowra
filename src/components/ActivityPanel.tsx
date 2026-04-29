"use client";
import { motion } from "framer-motion";
import { Todo } from "@/types/todo";
import { TrendingUp, CheckCircle2, Clock, Zap } from "lucide-react";

interface Props {
  todos: Todo[];
}

const DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export default function ActivityPanel({ todos }: Props) {
  const done = todos.filter((t) => t.done).length;
  const total = todos.length;
  const high = todos.filter((t) => t.priority === "high" && !t.done).length;
  const withDeadline = todos.filter((t) => t.deadline && !t.done).length;

  // Fake weekly activity bars
  const activity = [3, 5, 2, 7, 4, 6, done || 1];

  const stats = [
    { label: "Выполнено", value: done, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
    { label: "Срочных", value: high, icon: Zap, color: "text-amber-500", bg: "bg-amber-50" },
    { label: "С дедлайном", value: withDeadline, icon: Clock, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Всего", value: total, icon: TrendingUp, color: "text-violet-500", bg: "bg-violet-50" },
  ];

  return (
    <aside className="w-64 shrink-0 flex flex-col gap-4 pt-6 pr-6">
      {/* Stats */}
      <div className="bg-white rounded-xl border border-slate-100 p-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Статистика</p>
        <div className="grid grid-cols-2 gap-2">
          {stats.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className={`${bg} rounded-lg p-3`}>
              <Icon className={`w-4 h-4 ${color} mb-1.5`} />
              <p className="text-xl font-bold text-slate-800">{value}</p>
              <p className="text-[11px] text-slate-500 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly activity */}
      <div className="bg-white rounded-xl border border-slate-100 p-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Активность</p>
        <div className="flex items-end justify-between gap-1 h-16">
          {activity.map((val, i) => (
            <div key={i} className="flex flex-col items-center gap-1 flex-1">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(val / 8) * 100}%` }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={`w-full rounded-sm ${i === 6 ? "bg-violet-500" : "bg-slate-100"}`}
                style={{ minHeight: 4 }}
              />
              <span className="text-[10px] text-slate-400">{DAYS[i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming deadlines */}
      {withDeadline > 0 && (
        <div className="bg-white rounded-xl border border-slate-100 p-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Дедлайны</p>
          <div className="flex flex-col gap-2">
            {todos
              .filter((t) => t.deadline && !t.done)
              .slice(0, 3)
              .map((t) => (
                <div key={t.id} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                  <p className="text-xs text-slate-600 truncate flex-1">{t.text}</p>
                  <span className="text-[10px] text-slate-400 shrink-0">{t.deadline}</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </aside>
  );
}