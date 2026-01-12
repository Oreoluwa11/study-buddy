import Image from "next/image";
import React from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import { MoveDown } from 'lucide-react';

export default function Home() {
  return (
    <div className=" min-h-screen bg-gradient-to-br from-black via-black via-25% to-[#460F9E]">
      <main className="px-20 py-10">

        <div className="bg-[#13151B] px-16 py-4 rounded-2xl flex justify-center border-t border-t-rgba(255, 255, 255, 0.71)/10 shadow-[0_0_40px_rgba(120, 80, 255, 0.04)] ">
          <div className="flex items-center gap-3">
            <Image
              src="images/icon.svg"
              alt="Study Buddy Logo"
              width={32}
              height={32}
            />
            <p className="text-lg">Study.Buddy</p>
          </div>
          
          <div className="ml-auto">
            <Link href={"/study"} className="bg-gradient-to-br from-[#6E27E0] to-[#460F9E] px-4 py-2 rounded-md">
              <button className="">
                Start Studying
              </button>
            </Link>
            
          </div>
        </div>

        <div className="mt-20 flex items-center justify-center gap-20">
          <div className="max-w-xl md:max-w-lg">
            <p className="text-6xl">STUDY SMARTER WITH <span className="text-[#6E27E0]">AI</span>...</p>
            <p className="mt-3 text-xl">An AI-powered study companion to help you learn effectively.
              <br />
              Your personal study assistant for clear explanations, summaries,
              and exam preparation — in simple language.
            </p>
            <Link href={"/study"} className="bg-gradient-to-br from-[#6E27E0] to-[#460F9E] px-6 py-2 rounded-lg mt-5 inline-block">
              <button className="text-lg">
                Start Studying
              </button>
            </Link>
          </div>
          <div>
            <Image
            src="images/robot.svg"
            alt="Robot"
            width={512}
            height={512}
            />
          </div>
        </div>

        <div className="mt-30 flex flex-col justify-center items-center text-center mx-auto">
          <div className="mx-auto">
            <p className="text-4xl">HOW IT WORKS</p>
            <hr className="bg-[#6E27E0] h-0.5 border-transparent w-55 mx-auto mb-3 rounded-lg mt-1.5" />
          </div>
          <div className="mt-10 flex flex-col gap-5">
            <div>
              <Card
                title="Ask Questions:"
                text="Type in any topic, concept, or problem you&apos;re struggling with — from school subjects to exam topics. 
                You can ask in your own words, just like you would ask a teacher in class. Whether it&apos;s 
                “Explain photosynthesis” or “Help me understand recursion,” the assistant is ready."
              />
              <MoveDown className="mx-auto mt-5 text-[#6E27E0]" />
            </div>
            <div>
              <Card
                title="Get Explanations"
                text="The AI breaks everything down in simple, easy-to-follow steps. 
                It avoids confusing language and uses examples to help you truly understand. 
                Even difficult topics become clearer and less intimidating."
              />
              <MoveDown className="mx-auto mt-5 text-[#6E27E0]" />
            </div>
            <div>
              <Card
                title="Prepare for Exams"
                text="Go beyond just reading. Generate short summaries, revision notes, and exam-style questions to test yourself. 
                This helps you remember what you&apos;ve learned and prepares you better for tests and exams."
              />
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
