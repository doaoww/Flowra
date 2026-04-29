"use client";
import { Search, Bell, Sparkles } from "lucide-react";

interface Props {
  search: string;
  setSearch: (v: string) => void;
  cheerPhrase: string;
}

export default function Topbar({ search, setSearch, cheerPhrase }: Props) {
  return (
    <header className="glass-nav sticky top-0 z-10 px-8 py-3 flex items-center gap-4">
      {/* Search */}
      <div className="flex-1 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Поиск задач..."
          className="w-full pl-9 pr-4 py-2 text-sm bg-slate-100 rounded-lg border border-transparent focus:border-violet-300 focus:bg-white outline-none transition-all duration-150 placeholder:text-slate-400"
        />
      </div>

      {/* Cheer phrase */}
      <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-violet-50 rounded-lg border border-violet-100">
        <Sparkles className="w-3.5 h-3.5 text-violet-500 shrink-0" />
        <span className="text-xs text-violet-600 font-medium">{cheerPhrase}</span>
      </div>

      {/* Bell */}
      <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors">
        <Bell className="w-4 h-4 text-slate-500" />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-violet-500 rounded-full" />
      </button>

      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-white text-sm font-bold cursor-pointer">
        А
      </div>
    </header>
  );
}