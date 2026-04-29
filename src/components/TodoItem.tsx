"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Sparkles, ChevronDown } from "lucide-react";
import { Todo } from "@/types/todo";
import confetti from "canvas-confetti";

interface Props {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
  onBreakdown: () => Promise<void>;
  onToggleSubtask: (subtaskId: string) => void;
}

const priorityDot: Record<string, string> = {
  high: "bg-red-400",
  medium: "bg-amber-400",
  low: "bg-emerald-400",
};

const categoryBadge: Record<string, string> = {
  Work: "bg-blue-50 text-blue-600",
  Study: "bg-purple-50 text-purple-600",
  Personal: "bg-slate-100 text-slate-600",
};

const categoryLabel: Record<string, string> = {
  Work: "Работа", Study: "Учёба", Personal: "Личное"
};

export default function TodoItem({ todo, onToggle, onDelete, onBreakdown, onToggleSubtask }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCheck = () => {
    if (!todo.done) {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#7c3aed", "#6366f1", "#a78bfa", "#c4b5fd"],
      });
    }
    onToggle();
  };

  const handleBreakdown = async () => {
    setLoading(true);
    await onBreakdown();
    setLoading(false);
    setExpanded(true);
  };

  const doneSubtasks = todo.subtasks.filter((s) => s.done).length;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.2 }}
      className={`bg-white rounded-xl border transition-all duration-150 ${
        todo.done ? "border-slate-100 opacity-60" : "border-slate-100 hover:border-slate-200 hover:shadow-sm"
      }`}
    >
      <div className="flex items-start gap-3 p-4">
        {/* Priority dot + Checkbox */}
        <div className="flex items-center gap-2 mt-0.5 shrink-0">
          <div className={`w-1.5 h-1.5 rounded-full ${priorityDot[todo.priority]}`} />
          <button
            onClick={handleCheck}
            className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-150 ${
              todo.done
                ? "bg-violet-600 border-violet-600"
                : "border-slate-300 hover:border-violet-400"
            }`}
          >
            {todo.done && (
              <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium leading-snug ${todo.done ? "line-through text-slate-400" : "text-slate-800"}`}>
            {todo.text}
          </p>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className={`text-[11px] px-2 py-0.5 rounded-md font-semibold ${categoryBadge[todo.category]}`}>
              {categoryLabel[todo.category]}
            </span>
            {todo.deadline && (
              <span className="text-[11px] text-slate-400 font-medium">📅 {todo.deadline}</span>
            )}
            {todo.subtasks.length > 0 && (
              <span className="text-[11px] text-slate-400">
                {doneSubtasks}/{todo.subtasks.length} подзадач
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-0.5 shrink-0">
          <motion.button
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.1 }}
            onClick={handleBreakdown}
            disabled={loading}
            title="Разбить с AI"
            className="p-1.5 rounded-lg hover:bg-violet-50 text-slate-300 hover:text-violet-500 transition-colors duration-150"
          >
            {loading ? <span className="text-xs">⏳</span> : <Sparkles className="w-3.5 h-3.5" />}
          </motion.button>
          {todo.subtasks.length > 0 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-300 hover:text-slate-500 transition-colors"
            >
              <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.15 }}>
                <ChevronDown className="w-3.5 h-3.5" />
              </motion.div>
            </button>
          )}
          <motion.button
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.1 }}
            onClick={onDelete}
            className="p-1.5 rounded-lg hover:bg-red-50 text-slate-200 hover:text-red-400 transition-colors duration-150"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>

      {/* Subtask progress bar */}
      {todo.subtasks.length > 0 && (
        <div className="px-4 pb-1">
          <div className="h-0.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-violet-400 rounded-full"
              animate={{ width: `${(doneSubtasks / todo.subtasks.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* Subtasks */}
      <AnimatePresence>
        {expanded && todo.subtasks.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3 flex flex-col gap-1.5 border-t border-slate-50 pt-2 ml-8">
              {todo.subtasks.map((sub, i) => (
                <motion.div
                  key={sub.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15, delay: i * 0.04 }}
                  className="flex items-center gap-2"
                >
                  <button
                    onClick={() => onToggleSubtask(sub.id)}
                    className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center shrink-0 transition-all ${
                      sub.done ? "bg-violet-500 border-violet-500" : "border-slate-300 hover:border-violet-400"
                    }`}
                  >
                    {sub.done && (
                      <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                  <span className={`text-xs leading-snug ${sub.done ? "line-through text-slate-400" : "text-slate-600"}`}>
                    {sub.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}