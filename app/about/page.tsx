import type { Metadata } from "next"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "About - Violet",
  description:
    "Product Designer working at the intersection of research, storytelling, and systems thinking.",
}

const experience = [
  {
    label: "Current",
    item: "Designing and conducting research at Robotics and Rehabilitation Lab at Columbia University.",
  },
  {
    label: "Previous",
    item: "Designed at Games4Peace, Miss K Cosmetics, and K Museum of Contemporary Art.",
  },
  {
    label: "Previous",
    item: "Merchandised at Chloé.",
  },
]

const education = [
  {
    label: "Current",
    item: "Design student at Columbia University.",
  },
  {
    label: "Previous",
    item: "Studied at NYU Tisch.",
  },
]

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="pt-32 pb-12">
        <div className="mx-auto w-full max-w-[640px] px-6">
          <h1 className="font-serif text-[1.5rem] font-normal leading-snug tracking-tight text-foreground">
            {"My name is Violet."}
          </h1>

          <p className="mt-2 text-[0.9rem] leading-relaxed text-muted-foreground">
            {
              "Product Designer working at the intersection of research, storytelling, and systems thinking."
            }
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/about-portrait.jpg"
                alt="Portrait of Violet"
                fill
                className="object-cover"
                priority
                sizes="640px"
              />
            </div>
          </div>

          <section className="mt-10 border-t border-border/30 pt-6">
            <p className="mb-4 text-[10px] tracking-[0.15em] text-muted-foreground/40 uppercase">
              Experience
            </p>
            <div className="flex flex-col gap-0">
              {experience.map((entry, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[72px_1fr] items-baseline gap-x-5 border-b border-border/20 py-3 last:border-none"
                >
                  <span className="text-[13px] text-muted-foreground/50">
                    {entry.label}
                  </span>
                  <span className="text-[13px] text-foreground/85">{entry.item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 border-t border-border/30 pt-6">
            <p className="mb-4 text-[10px] tracking-[0.15em] text-muted-foreground/40 uppercase">
              Education
            </p>
            <div className="flex flex-col gap-0">
              {education.map((entry, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[72px_1fr] items-baseline gap-x-5 border-b border-border/20 py-3 last:border-none"
                >
                  <span className="text-[13px] text-muted-foreground/50">
                    {entry.label}
                  </span>
                  <span className="text-[13px] text-foreground/85">{entry.item}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
