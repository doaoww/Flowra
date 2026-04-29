"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Wand2 } from "lucide-react";
import { Category, Priority } from "@/types/todo";

interface Props {
  onAdd: (text: string, category: Category, priority: Priority, deadline?: string) => void;
}

const catLabels: Record<Category, string> = { Work: "Работа", Study: "Учёба", Personal: "Личное" };
const priLabels: Record<Priority, string> = { low: "Низкий", medium: "Средний", high: "Высокий" };
const priColors: Record<Priority, string> = {
  low: "bg-emerald-50 text-emerald-600 border-emerald-200",
  medium: "bg-amber-50 text-amber-600 border-amber-200",
  high: "bg-red-50 text-red-600 border-red-200",
};

export default function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState<Category>("Personal");
  const [priority, setPriority] = useState<Priority>("medium");

  const handleSmartAdd = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "parse", text }),
      });
      const data = await res.json();
      onAdd(data.text || text, data.category || category, data.priority || priority, data.deadline || undefined);
      setText("");
    } catch {
      onAdd(text, category, priority);
      setText("");
    }
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-4 flex flex-col gap-3">
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSmartAdd()}
          placeholder='Новая задача или "Встреча с командой завтра в 10:00"...'
          className="flex-1 px-3 py-2 text-sm bg-slate-50 rounded-lg border border-slate-200 focus:border-violet-400 focus:bg-white outline-none transition-all duration-150 placeholder:text-slate-400"
        />
        <motion.button
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.1 }}
          onClick={handleSmartAdd}
          disabled={loading || !text.trim()}
          className="flex items-center gap-1.5 px-3 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg disabled:opacity-40 transition-colors duration-150"
        >
          {loading ? <span className="animate-spin text-xs">⏳</span> : <><Wand2 className="w-3.5 h-3.5" /> AI</>}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.1 }}
          onClick={() => { if (text.trim()) { onAdd(text, category, priority); setText(""); } }}
          className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150"
        >
          <Plus className="w-4 h-4 text-slate-600" />
        </motion.button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(Object.keys(catLabels) as Category[]).map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`text-xs px-2.5 py-1 rounded-md border font-medium transition-all duration-150 ${
              category === c
                ? "bg-violet-600 text-white border-violet-600"
                : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
            }`}
          >
            {catLabels[c]}
          </button>
        ))}
        <div className="w-px bg-slate-200 mx-1" />
        {(Object.keys(priLabels) as Priority[]).map((p) => (
          <button
            key={p}
            onClick={() => setPriority(p)}
            className={`text-xs px-2.5 py-1 rounded-md border font-medium transition-all duration-150 ${
              priority === p ? priColors[p] : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
            }`}
          >
            {priLabels[p]}
          </button>
        ))}
      </div>
    </div>
  );
}