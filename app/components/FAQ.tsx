import { cms } from "@/lib/cms";

export default async function FAQ({ variant = "light" }: { variant?: "light" | "dark" }) {
  const faqs = (await cms.getEntries("faqs"))
    .filter((entry) => entry.data.page === "services")
    .sort((first, second) => first.data.order - second.data.order);
  const isDark = variant === "dark";

  return (
    <section className={`border-t py-20 ${isDark ? "border-slate-800 bg-slate-950 text-slate-100" : "border-gray-100 bg-white"}`}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <h2 className={`mb-4 text-3xl font-bold md:text-4xl ${isDark ? "text-white" : "text-gray-900"}`}>
            Hiring a Web Developer: Common Questions
          </h2>
          <p className={isDark ? "text-slate-400" : "text-gray-600"}>
            Direct answers about services, project planning, and remote collaboration.
          </p>
        </header>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.slug}
              className={`group rounded-2xl border p-5 ${isDark ? "border-slate-800 bg-slate-900/60" : "border-gray-200 bg-gray-50/50"}`}
            >
              <summary className={`cursor-pointer font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isDark ? "text-white" : "text-gray-900"}`}>
                {faq.data.question}
              </summary>
              <p className={`pt-3 text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>
                {faq.data.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
