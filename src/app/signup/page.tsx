"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-sm"
      >
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" strokeWidth={1.5} />
          </div>
          <span className="font-bold text-lg text-slate-900 tracking-tight">Flowra</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mb-1">Создать аккаунт</h1>
          <p className="text-sm text-slate-500 mb-6">Бесплатно. Навсегда.</p>

          <button className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors mb-4">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Зарегистрироваться через Google
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-xs text-slate-400 font-medium">или</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1.5 block">Имя</label>
              <input
                type="text"
                placeholder="Твоё имя"
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-400 focus:bg-white outline-none transition-all placeholder:text-slate-400"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1.5 block">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-400 focus:bg-white outline-none transition-all placeholder:text-slate-400"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1.5 block">Пароль</label>
              <input
                type="password"
                placeholder="Минимум 8 символов"
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:border-indigo-400 focus:bg-white outline-none transition-all placeholder:text-slate-400"
              />
            </div>
            <Link
              href="/dashboard"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm text-center transition-colors mt-1 block"
            >
              Создать аккаунт
            </Link>
          </div>

          <p className="text-[11px] text-slate-400 text-center mt-4 leading-relaxed">
            Регистрируясь, ты соглашаешься с{" "}
            <a href="#" className="underline hover:text-slate-600">Terms</a> и{" "}
            <a href="#" className="underline hover:text-slate-600">Privacy Policy</a>
          </p>
        </div>

        <p className="text-center text-sm text-slate-500 mt-5">
          Уже есть аккаунт?{" "}
          <Link href="/login" className="text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">
            Войти
          </Link>
        </p>
      </motion.div>
    </div>
  );
}