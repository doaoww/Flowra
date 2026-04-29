"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, BarChart2, Focus, ArrowRight, CheckCircle, Zap, Brain } from "lucide-react";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay } as const,
});

const features = [
  {
    icon: Brain,
    title: "AI-планирование",
    desc: "Введи задачу на обычном языке — AI выставит дедлайн, категорию и разобьёт на шаги.",
  },
  {
    icon: BarChart2,
    title: "Аналитика",
    desc: "Следи за прогрессом по дням и категориям. Видь, куда уходит твоё время.",
  },
  {
    icon: Focus,
    title: "Фокус-режим",
    desc: "Оставь на экране одну задачу и встроенный Pomodoro таймер. Без отвлечений.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header */}
      <header className="glass-nav sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" strokeWidth={1.5} />
            </div>
            <span className="font-bold text-slate-900 tracking-tight">Flowra</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-500">
            <a href="#features" className="hover:text-slate-900 transition-colors">Возможности</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Цены</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 transition-colors"
            >
              Войти
            </Link>
            <Link
              href="/signup"
              className="text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded-lg transition-colors"
            >
              Начать бесплатно
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
          <motion.div {...fade(0.05)}>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full mb-6">
              <Zap className="w-3 h-3" strokeWidth={2} />
              Powered by AI
            </span>
          </motion.div>

          <motion.h1
            {...fade(0.1)}
            className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6"
          >
            Управляй задачами
            <br />
            <span className="text-indigo-600">умнее, не больше</span>
          </motion.h1>

          <motion.p
            {...fade(0.15)}
            className="text-lg text-slate-500 max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Flowra превращает хаотичный список дел в чёткий план.
            Просто пиши задачи так, как думаешь — AI сделает остальное.
          </motion.p>

          <motion.div {...fade(0.2)} className="flex items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Начать бесплатно
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-6 py-3 rounded-xl border border-slate-200 transition-colors text-sm"
            >
              Открыть демо
            </Link>
          </motion.div>

          {/* Mock UI preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-16 bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-100 overflow-hidden max-w-3xl mx-auto"
          >
            <div className="bg-slate-50 border-b border-slate-100 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-300" />
                <div className="w-3 h-3 rounded-full bg-amber-300" />
                <div className="w-3 h-3 rounded-full bg-emerald-300" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white rounded-md px-3 py-1 text-xs text-slate-400 border border-slate-100 text-center">
                  app.flowra.io/dashboard
                </div>
              </div>
            </div>
            <div className="p-6 text-left">
              <div className="flex gap-4">
                <div className="w-40 shrink-0 flex flex-col gap-2">
                  {["Все задачи", "Работа", "Учёба", "Личное"].map((item, i) => (
                    <div
                      key={item}
                      className={`px-3 py-2 rounded-lg text-xs font-medium ${
                        i === 0 ? "bg-indigo-50 text-indigo-700" : "text-slate-400"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  {[
                    { text: "Написать отчёт по Q2", done: true, cat: "Работа" },
                    { text: "Подготовить презентацию", done: false, cat: "Работа" },
                    { text: "Повторить алгоритмы", done: false, cat: "Учёба" },
                  ].map((task) => (
                    <div
                      key={task.text}
                      className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl"
                    >
                      <div
                        className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 ${
                          task.done ? "bg-indigo-600 border-indigo-600" : "border-slate-300"
                        }`}
                      >
                        {task.done && (
                          <CheckCircle className="w-3 h-3 text-white" strokeWidth={2.5} />
                        )}
                      </div>
                      <span className={`text-xs flex-1 ${task.done ? "line-through text-slate-400" : "text-slate-700"}`}>
                        {task.text}
                      </span>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md">
                        {task.cat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features */}
        <section id="features" className="max-w-6xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">
              Всё что нужно для продуктивности
            </h2>
            <p className="text-slate-500 text-base max-w-md mx-auto">
              Никаких лишних функций. Только то, что реально помогает делать дела.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="bg-white border border-slate-100 rounded-2xl p-6 hover:border-slate-200 hover:shadow-sm transition-all"
              >
                <div className="w-9 h-9 bg-indigo-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-4.5 h-4.5 text-indigo-600" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2 tracking-tight">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="max-w-6xl mx-auto px-6 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-indigo-600 rounded-2xl px-10 py-12 text-center"
          >
            <h2 className="text-3xl font-bold text-white tracking-tight mb-3">
              Готов стать продуктивнее?
            </h2>
            <p className="text-indigo-200 mb-8 text-sm">
              Бесплатно. Без кредитной карты. Начни за 30 секунд.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-white hover:bg-indigo-50 text-indigo-600 font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Создать аккаунт
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-6">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-xs text-slate-400">
          <span>© 2025 Flowra</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}