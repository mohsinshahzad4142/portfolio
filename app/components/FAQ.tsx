'use client';
import { useState } from 'react';

const faqs = [
  {
    question: "How do you start a new project?",
    answer: "We start with a discovery chat or a detailed message about your requirements, goals, and timeline. Once aligned, I share a clear roadmap, proposal, and tech stack blueprint before diving into development."
  },
  {
    question: "What technologies do you specialize in?",
    answer: "I specialize in modern full-stack web development using React, Next.js, TypeScript, Tailwind CSS, Python FastAPI, Firebase, and AI APIs like Gemini for intelligent features."
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes! I regularly collaborate with international clients worldwide via direct contracts, Upwork, Fiverr, and PeoplePerHour, ensuring smooth communication across time zones."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines depend on complexity. A landing page or MVP prototype might take 3–7 days, while a full-stack SaaS web application or custom ERP system typically takes 2–4 weeks."
  },
  {
    question: "Do you provide post-launch support and maintenance?",
    answer: "Absolutely. I provide bug fixes, performance optimizations, and feature expansions post-launch to ensure your web application runs seamlessly."
  },
  {
    question: "Can you work with an existing codebase or application?",
    answer: "Yes, I can audit, refactor, optimize performance, or add new features to your existing React, Next.js, or full-stack codebase."
  }
];

export default function FAQ({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isDark = variant === "dark";

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`py-20 border-t ${isDark ? "border-slate-800 bg-slate-950 text-slate-100" : "border-gray-100 bg-white"}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h3 className={`text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>Frequently Asked Questions</h3>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-4"></div>
          <p className={isDark ? "text-slate-400" : "text-gray-600"}>
            Got questions? Here are answers to some of the most common things clients ask before starting a project.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border overflow-hidden transition-all ${isDark ? "border-slate-800 bg-slate-900/60 hover:border-blue-500/50" : "border-gray-200 bg-gray-50/50 hover:border-blue-300"}`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`service-faq-answer-${index}`}
                  id={`service-faq-question-${index}`}
                  className={`w-full px-6 py-4 text-left font-semibold flex justify-between items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true" className={`w-8 h-8 rounded-full border flex items-center justify-center text-blue-500 transition-transform duration-300 shrink-0 ${isDark ? "border-slate-700 bg-slate-950" : "border-gray-200 bg-white"} ${isOpen ? "rotate-180" : ""}`}>
                    ↓
                  </span>
                </button>
                
                {isOpen && (
                  <div id={`service-faq-answer-${index}`} role="region" aria-labelledby={`service-faq-question-${index}`} className={`px-6 pb-5 text-sm leading-relaxed border-t pt-3 animate-fadeIn ${isDark ? "border-slate-800 text-slate-300" : "border-gray-100 text-gray-600"}`}>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
