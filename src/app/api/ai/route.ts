import { NextRequest, NextResponse } from "next/server";

const MOCK = {
  breakdown: [
    "Изучить тему и собрать материалы",
    "Составить план действий",
    "Выполнить первый этап",
    "Проверить результат",
    "Завершить и задокументировать",
  ],
  phrases: [
    "Ты справишься! 💜",
    "Ещё одна задача — и ты герой ✨",
    "Продуктивность зашкаливает 🚀",
    "Не забудь попить воды 💧",
    "Ты лучше, чем вчера 🌸",
    "Фокус — твоя суперсила 🎯",
    "Маленькие шаги = большие победы 🏆",
  ],
};

export async function POST(req: NextRequest) {
  const { action, text } = await req.json();
  const KEY = process.env.OPENAI_API_KEY;

  // ── Мок-режим (без ключа) ─────────────────────────────────────────────────
  if (!KEY) {
    if (action === "breakdown") {
      return NextResponse.json({ subtasks: MOCK.breakdown });
    }
    if (action === "parse") {
      // Простой парсинг без AI
      const lower = (text as string).toLowerCase();
      const category =
        lower.includes("работ") || lower.includes("встреч") || lower.includes("офис")
          ? "Work"
          : lower.includes("учёб") || lower.includes("курс") || lower.includes("лекц") || lower.includes("экзам")
          ? "Study"
          : "Personal";
      const priority =
        lower.includes("срочн") || lower.includes("важн") || lower.includes("!!")
          ? "high"
          : lower.includes("можно") || lower.includes("потом")
          ? "low"
          : "medium";
      return NextResponse.json({ text, category, priority, deadline: null });
    }
    if (action === "cheer") {
      const phrase = MOCK.phrases[Math.floor(Math.random() * MOCK.phrases.length)];
      return NextResponse.json({ phrase });
    }
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }

  // ── Реальный OpenAI ───────────────────────────────────────────────────────
  const prompts: Record<string, string> = {
    breakdown: `Разбей задачу "${text}" на 5 конкретных подзадач. Верни ТОЛЬКО JSON массив строк без пояснений: ["подзадача1","подзадача2","подзадача3","подзадача4","подзадача5"]`,
    parse: `Распарси задачу: "${text}". Верни ТОЛЬКО JSON без пояснений: {"text":"чистое название задачи","category":"Work"|"Study"|"Personal","priority":"low"|"medium"|"high","deadline":"YYYY-MM-DD"|null}`,
    cheer: `Дай одну короткую мотивационную фразу по-русски (до 6 слов). Только текст, без кавычек и пояснений.`,
  };

  if (!prompts[action]) {
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompts[action] }],
        temperature: 0.7,
        max_tokens: 300,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      console.error("OpenAI error:", err);
      // Фолбэк на мок при ошибке API
      if (action === "breakdown") return NextResponse.json({ subtasks: MOCK.breakdown });
      if (action === "cheer") return NextResponse.json({ phrase: MOCK.phrases[0] });
      return NextResponse.json({ text, category: "Personal", priority: "medium", deadline: null });
    }

    const data = await res.json();
    const raw = data.choices?.[0]?.message?.content?.trim() ?? "";

    if (action === "breakdown") {
      try {
        const subtasks = JSON.parse(raw.replace(/```json|```/g, "").trim());
        return NextResponse.json({ subtasks });
      } catch {
        return NextResponse.json({ subtasks: MOCK.breakdown });
      }
    }

    if (action === "parse") {
      try {
        const parsed = JSON.parse(raw.replace(/```json|```/g, "").trim());
        return NextResponse.json(parsed);
      } catch {
        return NextResponse.json({ text, category: "Personal", priority: "medium", deadline: null });
      }
    }

    if (action === "cheer") {
      return NextResponse.json({ phrase: raw || MOCK.phrases[0] });
    }

  } catch (err) {
    console.error("AI route error:", err);
    // Фолбэк на мок при любой ошибке
    if (action === "breakdown") return NextResponse.json({ subtasks: MOCK.breakdown });
    if (action === "cheer") return NextResponse.json({ phrase: MOCK.phrases[0] });
    return NextResponse.json({ text, category: "Personal", priority: "medium", deadline: null });
  }
}