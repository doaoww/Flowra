"use client";
import { motion } from "framer-motion";
import {
  CheckSquare, Briefcase, BookOpen, User,
  Sparkles, LayoutDashboard, Settings, Bell
} from "lucide-react";
import { Category } from "@/types/todo";
import Link from "next/link";

interface Props {
  active: Category | "All";
  setActive: (c: Category | "All") => void;
  progress: number;
  counts: Record<string, number>;
}

const categories = [
  { key: "All", label: "Все задачи", icon: LayoutDashboard },
  { key: "Work", label: "Работа", icon: Briefcase },
  { key: "Study", label: "Учёба", icon: BookOpen },
  { key: "Personal", label: "Личное", icon: User },
] as const;

export default function Sidebar({ active, setActive, progress, counts }: Props) {
  return (
    <aside className="w-60 shrink-0 h-screen sticky top-0 bg-white border-r border-slate-100 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-100">
        <Link href="/" className="flex items-center gap-2.5">
  <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
    <Sparkles className="w-4 h-4 text-white" strokeWidth={1.5} />
  </div>
  <span className="font-bold text-lg tracking-tight text-slate-900">Flowra</span>
</Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5 overflow-y-auto">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest px-3 mb-2">
          Разделы
        </p>
        {categories.map(({ key, label, icon: Icon }) => (
          <motion.button
            key={key}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.1 }}
            onClick={() => setActive(key)}
            className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 w-full text-left ${
              active === key
                ? "bg-violet-50 text-violet-700"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </div>
            {counts[key] > 0 && (
              <span className={`text-xs px-1.5 py-0.5 rounded-md font-semibold ${
                active === key ? "bg-violet-100 text-violet-600" : "bg-slate-100 text-slate-500"
              }`}>
                {counts[key]}
              </span>
            )}
          </motion.button>
        ))}
      </nav>

      {/* Progress */}
      <div className="px-5 py-4 border-t border-slate-100">
        <div className="flex justify-between text-xs text-slate-500 mb-2 font-medium">
          <span>Прогресс дня</span>
          <span className="text-violet-600 font-semibold">{progress}%</span>
        </div>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-violet-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* User */}
      <div className="px-4 py-4 border-t border-slate-100 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
          А
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-800 truncate">Аноним</p>
          <p className="text-xs text-slate-400 truncate">Free plan</p>
        </div>
        <button className="text-slate-400 hover:text-slate-600 transition-colors">
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}