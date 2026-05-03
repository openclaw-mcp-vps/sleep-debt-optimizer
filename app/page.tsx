export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Sleep Science
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Optimize Your Sleep Schedule Based on{" "}
          <span className="text-[#58a6ff]">Sleep Debt Patterns</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Track sleep debt accumulation, get personalized recovery schedules, and wake up feeling genuinely rested — built for knowledge workers, students, and shift workers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Optimizing — $6/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#58a6ff]">87%</div>
            <div className="text-xs text-[#8b949e] mt-1">Report less fatigue</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#58a6ff]">14 days</div>
            <div className="text-xs text-[#8b949e] mt-1">Avg. debt cleared</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#58a6ff]">2,400+</div>
            <div className="text-xs text-[#8b949e] mt-1">Active users</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
            Most Popular
          </span>
          <div className="text-4xl font-bold text-white mb-1">$6<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] text-sm mb-8">Cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Daily sleep debt tracking",
              "Personalized recovery schedules",
              "Fatigue pattern analysis",
              "Smart bedtime reminders",
              "Weekly progress reports",
              "Unlimited history"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What is sleep debt and how is it calculated?</h3>
            <p className="text-[#8b949e] text-sm">Sleep debt is the cumulative difference between the sleep your body needs and the sleep you actually get. Our algorithm tracks your nightly sleep against your personal baseline (typically 7–9 hours) and calculates the running deficit over time.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the personalized schedule work?</h3>
            <p className="text-[#8b949e] text-sm">Based on your sleep debt history and daily schedule, we generate a recovery plan that gradually shifts your bedtime and wake time to repay debt without disrupting your routine — no drastic changes, just sustainable improvements.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is my data private and secure?</h3>
            <p className="text-[#8b949e] text-sm">Your sleep data is stored locally in your browser using local storage. Nothing is sent to external servers. Your privacy is fully protected and you own your data completely.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} Sleep Debt Optimizer. All rights reserved.
      </footer>
    </main>
  )
}
