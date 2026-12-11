import { Navbar } from './components/Navbar'
import { HeroAndAtAGlance } from './components/HeroAndAtAGlance'
import { CampusAndWhyLearn } from './components/CampusAndWhyLearn'
import { TrackAndJourney } from './components/TrackAndJourney'
import { RewardsAndMethod } from './components/RewardsAndMethod'
import { PricingFaqFooter } from './components/PricingFaqFooter'

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg-peach)] text-[#171717]">
      <Navbar />
      <main>
        <HeroAndAtAGlance />
        <CampusAndWhyLearn />
        <TrackAndJourney />
        <RewardsAndMethod />
        <PricingFaqFooter />
      </main>
    </div>
  )
}
