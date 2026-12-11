import { Layers, Terminal, Sparkles, GitBranch, Check, Plane } from 'lucide-react'
import {
  Classroom3DIllustration,
  MacBookTerminalIllustration,
  ReverseClassroomIllustration,
  CodeBattleIllustration,
} from './Illustrations'

export function TrackAndJourney() {
  const tracks = [
    {
      num: '01',
      title: 'Full-stack development',
      desc: 'Build responsive pages, connect them to APIs and data, then bring the pieces together in a small MERN application.',
      pills: ['REACT', 'APIS', 'MONGODB'],
      outcome: 'OUTCOME · CONNECT A MERN APP END TO END',
      bg: 'bg-[#fff4dd]',
      iconBg: 'bg-[#ffc96d]',
      Icon: Layers,
    },
    {
      num: '02',
      title: 'DSA & problem solving in Java',
      desc: 'Practise core interview patterns in Java with worked traces, coding exercises, edge cases and complexity checks.',
      pills: ['JAVA', 'ARRAYS', 'TREES & GRAPHS'],
      outcome: 'OUTCOME · SOLVE AND EXPLAIN CORE PATTERNS',
      bg: 'bg-[#e3f9ec]',
      iconBg: 'bg-[#86efac]',
      Icon: Terminal,
    },
    {
      num: '03',
      title: 'Generative AI in Python',
      desc: 'Prototype and evaluate a document-grounded helpdesk with offline exercises. Try a live LangChain model call as an optional extension.',
      pills: ['PYTHON', 'RAG', 'AGENTS + TOOLS', 'EVALUATION'],
      outcome: 'OUTCOME · PROTOTYPE AND EVALUATE A GENAI WORKFLOW',
      bg: 'bg-[#f3e8ff]',
      iconBg: 'bg-[#d8b4fe]',
      Icon: Sparkles,
    },
    {
      num: '04',
      title: 'System design & teamwork',
      desc: 'Scope requirements, shape APIs and data, and compare scaling and reliability choices for a product.',
      pills: ['TRADE-OFFS', 'APIS + DATA', 'RELIABILITY'],
      outcome: 'OUTCOME · EXPLAIN A DESIGN WITH TRADE-OFFS',
      bg: 'bg-[#e0ecff]',
      iconBg: 'bg-[#93c5fd]',
      Icon: GitBranch,
    },
  ]

  const journeySteps = [
    {
      num: '01',
      eyebrow: 'OUR CLASSROOM',
      title: 'Step into our 3D virtual classroom.',
      body: 'Meet your cohort in a real 3D campus. Walk into the live classroom, see concepts explained on the board, and learn together instead of studying alone.',
      pill: '✓ Live 3D campus · mentor-led',
      align: 'left' as const,
      renderVisual: () => <Classroom3DIllustration />,
    },
    {
      num: '02',
      eyebrow: 'VIRTUAL LABS',
      title: 'Write & ship real code in MacBook-style terminal labs.',
      body: 'Jump straight into cloud sandboxes with a clean terminal workflow. Branch code, run integration tests, debug APIs, and get unstuck with Prof. Molt.',
      pill: '✓ MacBook terminal · live tests',
      align: 'right' as const,
      renderVisual: () => <MacBookTerminalIllustration />,
    },
    {
      num: '03',
      eyebrow: 'REVERSE CLASSROOM',
      title: 'Flip the mic: you explain, peers & mentors review.',
      body: 'In our reverse classroom sessions, you walk the cohort through your architecture and PRs. Teaching it back cements the mental model for real interviews.',
      pill: '✓ Peer-led · 1-on-1 feedback',
      align: 'left' as const,
      renderVisual: () => <ReverseClassroomIllustration />,
    },
    {
      num: '04',
      eyebrow: 'CODE BATTLE',
      title: 'Compete in live cohort code battles.',
      body: 'Put your DSA and full-stack speed to the test in timed team battles. Watch test cases turn green live, climb the XP leaderboard, and win rewards.',
      pill: '✓ Timed sprints · cohort XP',
      align: 'right' as const,
      renderVisual: () => <CodeBattleIllustration />,
    },
  ]

  return (
    <>
      {/* 6. The SDE Track (bg-[var(--bg-peach)]) */}
      <section id="sde-track" className="bg-[var(--bg-peach)] py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.17em] text-[#ff5a5f]">
              THE SDE TRACK
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-[#111]">
              Build the skills teams expect from a junior engineer.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#111]/70">
              Follow one connected curriculum across full-stack development, DSA, GenAI and system design, alongside the habits of working on a real team.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
            {tracks.map(({ num, title, desc, pills, outcome, bg, iconBg, Icon }) => (
              <div
                key={num}
                className={`nb-card nb-card-hover relative overflow-hidden rounded-3xl ${bg} p-7`}
              >
                {/* Top-right curved dot-matrix corner */}
                <div className="bg-dot-matrix pointer-events-none absolute top-0 right-0 h-28 w-28 rounded-bl-[64px] border-b border-l border-[#111]/10" />
                <span className="absolute top-5 right-5 rounded-full border-[1.5px] border-[#111] bg-white px-3 py-1 text-xs font-black text-[#111]">
                  {num}
                </span>

                {/* Top-left square icon */}
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#111] ${iconBg}`}>
                  <Icon className="h-6 w-6 text-[#111]" />
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold text-[#111]">{title}</h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#111]/75 max-w-md">
                  {desc}
                </p>

                {/* Uppercase Tech Pills */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {pills.map((p) => (
                    <span
                      key={p}
                      className="rounded-lg border border-[#111]/25 bg-white/80 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[#111]"
                    >
                      {p}
                    </span>
                  ))}
                </div>

                {/* Dashed Divider & Outcome */}
                <div className="mt-6 border-t-2 border-dashed border-[#111]/15 pt-4 pr-10">
                  <span className="text-[11px] font-black uppercase tracking-[0.12em] text-[#111]/70">
                    {outcome}
                  </span>
                </div>

                {/* Faint watermark icon bottom-right */}
                <Icon className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 text-[#111]/[0.06]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Your Learning Journey (#how-it-works, #fff8f0) */}
      <section
        id="how-it-works"
        className="relative bg-[var(--bg-program)] py-24 px-4 sm:px-6 border-t border-[#30251d]/10 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111] bg-white px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#111] shadow-[0_2px_0_#111]">
              <Plane className="h-3.5 w-3.5 text-[#ff5a5f]" />
              YOUR LEARNING JOURNEY
            </div>
            <h2 className="font-display mt-5 text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-[#111]">
              From our classroom to live code battles.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#111]/70">
              Follow the flight path across four hands-on stages: Classroom, Virtual Labs, Reverse Classroom, and Code Battle.
            </p>
          </div>

          {/* Extreme Left / Extreme Right Zig-Zag Timeline with Curvy Path & Animated Airplane */}
          <div className="relative mt-16 space-y-16 lg:space-y-28">
            {/* Curvy Flight Path + Animated Airplane (Desktop) */}
            <svg
              className="pointer-events-none absolute inset-0 hidden lg:block h-full w-full z-0"
              viewBox="0 0 1200 1400"
              preserveAspectRatio="none"
              fill="none"
            >
              {/* Soft peach glow under the route */}
              <path
                d="M 280 155 C 540 155, 680 485, 920 485 C 1100 485, 480 835, 280 835 C 100 835, 680 1195, 920 1195"
                stroke="#ffc96d"
                strokeWidth="12"
                strokeLinecap="round"
                strokeOpacity="0.28"
              />
              {/* Main curvy dashed flight path */}
              <path
                id="journeyFlightPath"
                d="M 280 155 C 540 155, 680 485, 920 485 C 1100 485, 480 835, 280 835 C 100 835, 680 1195, 920 1195"
                stroke="#ff5a5f"
                strokeWidth="4"
                strokeDasharray="14 10"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />

              {/* 4 Station Waypoint Dots */}
              {[
                { cx: 280, cy: 155 },
                { cx: 920, cy: 485 },
                { cx: 280, cy: 835 },
                { cx: 920, cy: 1195 },
              ].map((pt, idx) => (
                <g key={idx}>
                  <circle cx={pt.cx} cy={pt.cy} r="13" fill="#ffc96d" stroke="#111" strokeWidth="3" />
                  <circle cx={pt.cx} cy={pt.cy} r="5" fill="#ff5a5f" />
                </g>
              ))}

              {/* Animated Neo-Brutalist Airplane flying along the curvy path */}
              <g>
                <g transform="translate(-20, -20)">
                  <circle cx="20" cy="20" r="21" fill="#fff8f0" stroke="#111" strokeWidth="2.5" />
                  <path
                    d="M32 20L14 11L17.5 18.5L11 18.5L9 15.5L7 15.5L8.5 20L7 24.5L9 24.5L11 21.5L17.5 21.5L14 29L32 20Z"
                    fill="#ff5a5f"
                    stroke="#111"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </g>
                <animateMotion dur="14s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#journeyFlightPath" />
                </animateMotion>
              </g>
            </svg>

            {journeySteps.map((item) => {
              const isRight = item.align === 'right'
              return (
                <div
                  key={item.num}
                  className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                >
                  {/* Visual Card (Extreme Left or Extreme Right) */}
                  <div
                    className={`lg:col-span-6 ${
                      isRight ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
                    }`}
                  >
                    <div className="nb-card nb-card-hover relative overflow-hidden rounded-3xl bg-white">
                      <div className="aspect-[15/10] w-full">{item.renderVisual()}</div>
                    </div>
                  </div>

                  {/* Text Block */}
                  <div
                    className={`lg:col-span-6 ${
                      isRight ? 'lg:order-1 lg:pr-8 lg:text-right' : 'lg:order-2 lg:pl-8'
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-3 rounded-full border-2 border-[#111] bg-white px-3.5 py-1.5 shadow-[0_3px_0_#111] ${
                        isRight ? 'lg:flex-row-reverse' : ''
                      }`}
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[#111] bg-[#ffc96d] font-display text-xs font-black text-[#111]">
                        {item.num}
                      </span>
                      <span className="text-xs font-black uppercase tracking-[0.16em] text-[#ff5a5f]">
                        {item.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-2xl sm:text-4xl font-bold tracking-tight text-[#111]">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 text-base leading-relaxed text-[#111]/75 max-w-lg ${
                        isRight ? 'lg:ml-auto' : ''
                      }`}
                    >
                      {item.body}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111] bg-[#fff0cf] px-3.5 py-1.5 text-xs font-extrabold text-[#111]">
                      <Check className="h-3.5 w-3.5 text-[#16a34a] stroke-[3] hidden" />
                      {item.pill}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
