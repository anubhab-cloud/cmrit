import { lazy, Suspense, useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroAndAtAGlance } from './components/HeroAndAtAGlance'
import { CampusAndWhyLearn } from './components/CampusAndWhyLearn'
import { TrackAndJourney } from './components/TrackAndJourney'
import { RewardsAndMethod } from './components/RewardsAndMethod'
import { PricingFaqFooter } from './components/PricingFaqFooter'
import { LoginModal } from './components/LoginModal'
import DoodleCrewFooter from './components/ui/doodle-crew-footer-sunny'
import { navigateCampusUrl } from './campus/features/edu/campusRouter'

const StudentDashboard = lazy(() => import('./campus/features/edu/components/StudentDashboard'))
const CampusWorld = lazy(() => import('./campus/CampusWorld'))

type AppView = 'landing' | 'dashboard' | 'campus'

const DASHBOARD_ONLY_PATHS = new Set(['/dashboard', '/analytics', '/reports', '/leaderboard'])

function getViewFromLocation(): AppView {
  if (typeof window === 'undefined') return 'landing'
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/'
  if (DASHBOARD_ONLY_PATHS.has(path) || window.location.hash === '#dashboard') return 'dashboard'
  if (
    path === '/campus' ||
    path === '/profile' ||
    path === '/guide' ||
    path.startsWith('/labs') ||
    path.startsWith('/classroom') ||
    path.startsWith('/reverse-classroom') ||
    path.startsWith('/arena') ||
    path.startsWith('/district') ||
    window.location.hash === '#campus'
  ) {
    return 'campus'
  }
  return 'landing'
}

export default function App() {
  const [view, setView] = useState<AppView>(getViewFromLocation)
  const [loginOpen, setLoginOpen] = useState(false)

  useEffect(() => {
    const sync = () => setView(getViewFromLocation())
    window.addEventListener('popstate', sync)
    window.addEventListener('codyssey:route', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('codyssey:route', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const openDashboard = () => {
    navigateCampusUrl('/dashboard')
    setView('dashboard')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openCampus = () => {
    navigateCampusUrl('/campus')
    setView('campus')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeToLanding = () => {
    navigateCampusUrl('/')
    setView('landing')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLoginSuccess = (name: string) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('codyssey_demo_user', name)
    }
    setLoginOpen(false)
    openDashboard()
  }

  if (view === 'campus') {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#111c1b] font-display text-lg font-bold text-[#edf1e7]">
            Loading 3D Campus…
          </div>
        }
      >
        <CampusWorld onBackToDashboard={openDashboard} onBackToLanding={closeToLanding} />
      </Suspense>
    )
  }

  if (view === 'dashboard') {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#fffaf4] font-display text-lg font-bold text-[#111]">
            Loading Codyssey Dashboard…
          </div>
        }
      >
        <StudentDashboard />
      </Suspense>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg-peach)] text-[#171717]">
      <Navbar onOpenDashboard={openDashboard} onOpenLogin={() => setLoginOpen(true)} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} onSuccess={handleLoginSuccess} />
      <main>
        <HeroAndAtAGlance />
        <CampusAndWhyLearn />
        <TrackAndJourney />
        <RewardsAndMethod />
        <PricingFaqFooter />
      </main>
      <DoodleCrewFooter
        className="border-t-2 border-[#111]"
        palette={{
          background: '#fff1b8',
          ink: '#111111',
          accent: '#ff5a5f',
        }}
        fontFamily='"Space Grotesk", "Inter", system-ui, sans-serif'
        serifFamily='"Inter", system-ui, sans-serif'
        wordmark="CODYSSEY"
        brand="CODYSSEY"
        blurb="Learn software engineering in a 3D campus. Live mentor classes, Prof. Molt AI tutor, and cohort sprints."
        tagline="Explore. Learn. Build. Master."
        actions={[
          { label: 'Explore SDE Track', href: '#sde-track', icon: 'bolt', variant: 'outline' },
          { label: 'Enter 3D Campus', icon: 'plane', variant: 'solid', onClick: openCampus },
        ]}
        crew={[
          { kind: 'yeti', letter: 0, seat: 'front', offset: -0.32, name: 'Prof. Molt', says: 'Stuck on a bug? Ask me!' },
          { kind: 'bird', letter: 1, seat: 'top', offset: 0.02, name: 'Pip', says: 'Live class starts soon!' },
          { kind: 'mushroom', letter: 2, seat: 'front', offset: 0.12, scale: 0.95, name: 'Morel', says: 'MERN + DSA + GenAI!' },
          { kind: 'kid', letter: 4, seat: 'top', offset: -0.05, name: 'Juno', says: 'Code Battle in 5 mins!' },
          { kind: 'ghost', letter: 6, seat: 'behind', offset: 0, name: 'Boo', says: 'Always review your PRs!' },
          { kind: 'cat', letter: 7, seat: 'front', offset: 0.42, flip: true, name: 'Patch', says: 'Shipped my sprint today!' },
        ]}
        doodles={['sparkle', 'bolt', 'plane', 'star', 'flame', 'heart']}
        doodleCount={12}
        columns={[
          {
            title: 'SDE Track',
            links: [
              { label: 'Full-Stack MERN', href: '#sde-track' },
              { label: 'Java DSA', href: '#sde-track' },
              { label: 'Python GenAI', href: '#sde-track' },
              { label: 'System Design', href: '#sde-track' },
            ],
          },
          {
            title: '3D Campus',
            links: [
              { label: 'Launch 3D World', href: '#campus' },
              { label: 'Virtual Labs', href: '#how-it-works' },
              { label: 'Reverse Classroom', href: '#how-it-works' },
              { label: 'Code Battle', href: '#how-it-works' },
            ],
          },
          {
            title: 'Guides',
            links: [
              { label: 'MERN Roadmap', href: '#sde-track' },
              { label: 'Java DSA Roadmap', href: '#sde-track' },
              { label: 'RAG in Python', href: '#sde-track' },
              { label: 'Interview Prep', href: '#sde-track' },
            ],
          },
          {
            title: 'Connect',
            links: [
              { label: 'WhatsApp', href: 'https://wa.me/919035581380' },
              { label: 'Instagram', href: 'https://instagram.com' },
              { label: 'replymybugs@gmail.com', href: 'mailto:replymybugs@gmail.com' },
            ],
          },
        ]}
        copyright="© 2026 CODYSSEY. Explore. Learn. Build. Master."
        legal={[
          { label: 'Terms & Conditions', href: '#contact' },
          { label: 'Contact', href: '#contact' },
        ]}
        socials={[
          { label: 'WhatsApp', href: 'https://wa.me/919035581380' },
          { label: 'Instagram', href: 'https://instagram.com' },
        ]}
      />
    </div>
  )
}
