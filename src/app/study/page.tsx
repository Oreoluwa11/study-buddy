"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Textarea } from "@/components/ui/textarea";

const Page = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");

    try {
        const res = await fetch("/api/study", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
        });

        const data = await res.json();
        setAnswer(data.answer);
    } catch {
        setAnswer("Something went wrong. Please try again.");
    } finally {
        setLoading(false);
    }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-black via-25% to-[#460F9E] text-white">
      <main className="px-20 py-10 space-y-12">
        {/* Header */}
        <div className="bg-[#13151B] px-16 py-4 rounded-2xl flex items-center gap-3 border-t border-t-[rgba(255,255,255,0.1)] shadow-[0_0_40px_rgba(120,80,255,0.04)]">
          <Image
            src="/images/icon.svg"
            alt="Study Buddy Logo"
            width={32}
            height={32}
          />
          <p className="text-lg">Study.Buddy</p>

          <div className="ml-auto flex gap-3">
            <Link
              href="/"
              className="bg-gradient-to-br from-[#6E27E0] to-[#460F9E] px-4 py-2 rounded-md"
            >
              Go Back
            </Link>

            <Link
              href="/study"
              className="bg-gradient-to-br from-[#6E27E0] to-[#460F9E] px-4 py-2 rounded-md"
            >
              New Chat
            </Link>
          </div>
        </div>

        <div>
            <p className="text-center text-3xl">Ready When You Are...</p>
        </div>

        {/* Study UI */}
        <div className="max-w-3xl mx-auto space-y-4">
          {answer && (
            <div className="p-4 rounded-md bg-[#13151B] border border-white/10">
              {answer}
            </div>
          )}
          <Textarea
            placeholder="Enter a topic or question..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="min-h-[120px] mt-10 bg-[#13151B] border border-white/10 text-white"
          />

          <button
            onClick={handleAsk}
            className="w-full bg-gradient-to-br from-[#6E27E0] to-[#460F9E] py-3 rounded-md"
          >
            {loading ? "Thinking..." : "Ask AI"}
          </button>

          
        </div>
      </main>
    </div>
  );
};

export default Page;
