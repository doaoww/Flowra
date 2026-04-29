"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface Props {
  doneTodos: number;
}

export default function CheerWidget({ doneTodos }: Props) {
  const [phrase, setPhrase] = useState("Загружаю позитив... ✨");

  const fetchPhrase = async () => {
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "cheer", text: String(doneTodos) }),
      });
      const data = await res.json();
      setPhrase(data.phrase);
    } catch {
      setPhrase("Ты справляешься! 💜");
    }
  };

  useEffect(() => {
    fetchPhrase();
  }, [doneTodos]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-4 flex items-center gap-3"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
      </motion.div>
      <p className="text-sm text-gray-600 italic flex-1">{phrase}</p>
      <button
        onClick={fetchPhrase}
        className="text-xs text-purple-400 hover:text-purple-600 transition-colors"
      >
        ↻
      </button>
    </motion.div>
  );
}