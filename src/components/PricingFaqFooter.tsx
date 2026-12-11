import { useState } from 'react'
import { ArrowRight, Plus, X, MessageCircle, Instagram, Mail } from 'lucide-react'
import { MascotLogo } from './Illustrations'

export function PricingFaqFooter() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const faqs = [
    {
      q: 'Do I need experience?',
      a: 'No prior coding team experience is required. Basic familiarity with programming concepts helps, and our live classes, Prof. Molt AI tutor, and cohort mentors guide you step by step from the first week.',
    },
    {
      q: 'How do live classes work?',
      a: 'You enter the 3D campus classroom four times a week for mentor-led sessions, plus a weekly team sprint. Concepts are demonstrated live on the board and code editor, followed by hands-on exercises and doubt-solving.',
    },
    {
      q: 'What does the program fee include?',
      a: 'The ₹499 program fee covers full access to the 3D campus, live classes, Prof. Molt AI tutor, team sprints, code reviews, mock interview practice, and your personalized completion certificate.',
    },
    {
      q: 'Does this guarantee a job or referral?',
      a: 'No program can honestly guarantee a job. What you do get is real team project proof on GitHub, mock interview readiness, top-performer rewards, and a peer community sharing active job links and referrals.',
    },
  ]

  const guides = [
    {
      tag: 'ROADMAP',
      title: 'MERN Stack Roadmap for Beginners',
      desc: 'Step-by-step path from HTML/CSS and JavaScript to React, Node, Express, and MongoDB.',
    },
    {
      tag: 'PROJECTS',
      title: 'MERN Stack Projects for Your Resume',
      desc: 'Practical full-stack project ideas that demonstrate APIs, auth, and real state management.',
    },
    {
      tag: 'CAREER PREP',
      title: 'SDE Technical Interview Preparation',
      desc: 'How to structure DSA practice, GitHub PRs, and project demos for junior engineering roles.',
    },
    {
      tag: 'DSA',
      title: 'Java DSA Roadmap for Beginners',
      desc: 'Core arrays, recursion, trees, graphs, and complexity patterns explained clearly.',
    },
    {
      tag: 'GENAI',
      title: 'RAG Tutorial in Python',
      desc: 'Build and evaluate a document-grounded helpdesk with retrieval and structured prompts.',
    },
  ]

  return (
    <>
      {/* 12. FAQ Section (bg-[var(--bg-peach)]) */}
      <section className="bg-[var(--bg-peach)] pb-20 pt-4 px-4 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.17em] text-[#ff5a5f]">
              QUESTIONS, ANSWERED
            </p>
            <h2 className="font-display mt-2.5 text-3xl sm:text-5xl font-bold tracking-tight text-[#111]">
              Before you join
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.q} className="nb-card-sm overflow-hidden rounded-2xl bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold text-[#111] hover:bg-[#fffaf4] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#111] bg-[#fff0cf]">
                      {isOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#111]/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#111]/75">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 13. SEO Guides + 14. Contact Us + 15. Footer (with subtle square grid background) */}
      <div className="bg-peach-grid border-t border-[#30251d]/10">
        {/* Guides Section */}
        <section className="py-20 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111]">
                Plan your next step in software development
              </h2>
              <p className="mt-3 text-base text-[#111]/70">
                Learn full-stack development with MERN, practise JavaScript DSA, build a GenAI prototype and prepare for SDE engineering roles.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((g) => (
                <a
                  key={g.title}
                  href="#sde-track"
                  className="nb-card nb-card-hover flex flex-col justify-between rounded-2xl bg-white p-6"
                >
                  <div>
                    <span className="inline-block rounded-md border border-[#111]/20 bg-[#fff0cf] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#684d30]">
                      {g.tag}
                    </span>
                    <h3 className="font-display mt-3.5 text-lg font-bold text-[#111]">{g.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#111]/70">{g.desc}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1 text-xs font-extrabold text-[#ff5a5f]">
                    Read guide <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Us Card */}
        <section id="contact" className="pb-20 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="nb-card rounded-3xl bg-white p-8 sm:p-11 text-center">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111]">Contact Us</h3>
              <p className="mt-2 text-sm sm:text-base text-[#111]/70">
                Reach out on WhatsApp or follow us for updates.
              </p>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <a
                  href="https://wa.me/919035581380"
                  target="_blank"
                  rel="noreferrer"
                  className="nb-card-sm flex items-center gap-3 rounded-2xl bg-[#fffaf4] px-4 py-3.5 text-left transition-transform hover:-translate-y-0.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#111] bg-[#f7e2d4]">
                    <MessageCircle className="h-5 w-5 text-[#111]" />
                  </span>
                  <span className="text-sm font-extrabold text-[#111] truncate">
                    WhatsApp: 9035581380
                  </span>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="nb-card-sm flex items-center gap-3 rounded-2xl bg-[#fffaf4] px-4 py-3.5 text-left transition-transform hover:-translate-y-0.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#111] bg-[#f7e2d4]">
                    <Instagram className="h-5 w-5 text-[#111]" />
                  </span>
                  <span className="text-sm font-extrabold text-[#111]">Instagram</span>
                </a>

                <a
                  href="mailto:replymybugs@gmail.com"
                  className="nb-card-sm flex items-center gap-3 rounded-2xl bg-[#fffaf4] px-4 py-3.5 text-left transition-transform hover:-translate-y-0.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#111] bg-[#f7e2d4]">
                    <Mail className="h-5 w-5 text-[#111]" />
                  </span>
                  <span className="text-sm font-extrabold text-[#111] truncate">
                    replymybugs@gmail.com
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#30251d]/15 py-10 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl space-y-6">
            {/* Row 1 */}
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-xs sm:text-sm font-bold text-[#111]/80">
              <a href="#contact" className="hover:text-[#ff5a5f]">Login</a>
              <a href="#sde-track" className="hover:text-[#ff5a5f]">SDE Cohort</a>
              <a href="#how-it-works" className="hover:text-[#ff5a5f]">Enter Campus</a>
              <a href="#contact" className="hover:text-[#ff5a5f]">Terms & Conditions</a>
            </div>

            {/* Row 2 */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#111]/65">
              {guides.map((g) => (
                <a key={g.title} href="#sde-track" className="underline underline-offset-4 hover:text-[#111]">
                  {g.title}
                </a>
              ))}
            </div>

            {/* Row 3 */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#30251d]/10 pt-6">
              <div className="flex items-center gap-2">
                <MascotLogo className="w-8 h-8" />
                <div>
                  <span className="font-display text-base font-black tracking-tight text-[#111]">CODYSSEY</span>
                  <div className="text-[10px] font-semibold text-[#14532d]">Explore. Learn. Build. Master.</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium text-[#111]/65">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#111]">
                  Instagram
                </a>
                <span>© 2026 CODYSSEY. All rights reserved.</span>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* 16. Floating WhatsApp FAB */}
      <a
        href="https://wa.me/919035581380"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#111] bg-[#25d366] text-white shadow-[0_6px_0_#000] transition-transform hover:scale-105 active:scale-95"
      >
        <MessageCircle className="h-7 w-7 fill-current" />
      </a>
    </>
  )
}
