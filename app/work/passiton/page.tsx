import WardrobeComposition from "@/components/infographics/wardrobe-composition"
import DiscardReasons from "@/components/infographics/discard-reasons"
import DisposalBehavior from "@/components/infographics/disposal-behavior"
import BuyingMotivations from "@/components/infographics/buying-motivations"
import CircularPricingModel from "@/components/infographics/circular-pricing-model"
import ClothingLifecycle from "@/components/infographics/clothing-lifecycle"
import ThemeToggle from "@/components/theme-toggle"

export default function Page() {
  return (
    <>
      <ThemeToggle />
      <main className="min-h-screen bg-background py-16 px-4 md:px-8 transition-colors duration-300">
        <div className="max-w-5xl mx-auto space-y-24">
          {/* Hero Section */}
          <header className="space-y-16">
            {/* Project Title & Meta */}
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-balance">
                Designing Traceable<br />Garment Lifecycles
              </h1>
              
              <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-muted-foreground">
                <div>
                  <span className="block text-xs uppercase tracking-wider mb-1">Role</span>
                  <span className="text-foreground">UI/UX Designer (Personal Project)</span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider mb-1">Timeline</span>
                  <span className="text-foreground">May 2024 to Dec 2024</span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider mb-1">Platform</span>
                  <span className="text-foreground">Web (Concept to High-Fidelity Prototype)</span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider mb-1">Tools</span>
                  <span className="text-foreground">Figma, FigJam</span>
                </div>
              </div>

              <p className="text-lg text-muted-foreground max-w-2xl text-pretty">
                Led research and end-to-end design of a blockchain-enabled fashion reuse app 
                focused on extending garment lifecycle through traceability.
              </p>
            </div>

            {/* The Problem Statement */}
            <div className="border border-border rounded-2xl p-8 md:p-10 space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-medium tracking-tight">
                  What happens after clothing leaves our closets?
                </h2>
                <p className="text-muted-foreground text-pretty max-w-3xl leading-relaxed">
                  Ghana receives millions of unwanted clothes every week. Half of these items 
                  are unsellable and non-biodegradable. They often end up in informal dumpsites 
                  or are burned.
                </p>
              </div>

              {/* Animated Lifecycle Cycle */}
              <ClothingLifecycle />
            </div>

          {/* Survey Introduction */}
          <div className="space-y-6">
            <div className="flex items-baseline gap-4">
              <span className="text-6xl md:text-7xl font-light">50</span>
              <div>
                <p className="text-lg font-medium">respondents surveyed</p>
                <p className="text-sm text-muted-foreground">primarily ages 19–26 (Gen Z students / young adults)</p>
              </div>
            </div>
            
            <p className="text-muted-foreground text-pretty max-w-2xl">
              Since most fast fashion consumers are aged between 20 to 30, I ran a consumer 
              behavior survey from 50 people ranging in this group:
            </p>

            <p className="text-sm uppercase tracking-widest text-muted-foreground pt-4 border-t border-border">
              Understanding Consumer Behavior Survey
            </p>
          </div>
        </header>

        <section>
          <WardrobeComposition />
        </section>

        <section>
          <DiscardReasons />
        </section>

        <section>
          <DisposalBehavior />
        </section>

        <section>
          <BuyingMotivations />
        </section>

        <section>
          <CircularPricingModel />
        </section>

        </div>
      </main>
    </>
  )
}
