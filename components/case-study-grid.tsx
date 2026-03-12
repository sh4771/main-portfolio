"use client"

import Image from "next/image"
import Link from "next/link"

export interface CaseStudy {
  slug: string
  title: string
  description: string
  tags: string[]
  image: string
  year: string
  status: string
}

const projects: CaseStudy[] = [
  {
    slug: "passiton",
    title: "PassItOn",
    description:
      "A physical-digital system exploring how NFC tags and chain-of-custody records can extend garment lifecycles and expose supply chain opacity.",
    tags: ["product design", "sustainability"],
    image: "/images/passiton.jpg",
    year: "2025",
    status: "SHIPPED",
  },
  {
    slug: "schedulink",
    title: "ScheduLink",
    description:
      "A student-focused scheduling platform designed to make spontaneous meetups easier by sharing real-time availability between close friends.",
    tags: ["ux design", "mobile"],
    image: "/images/schedulink.jpg",
    year: "2025",
    status: "SHIPPED",
  },
  {
    slug: "robotics-lab",
    title: "Robotics & Rehabilitation Lab",
    description:
      "UX research and product design work improving digital access and communication between patients, researchers, and clinicians.",
    tags: ["research", "health tech"],
    image: "/images/robotics-lab.jpg",
    year: "2024",
    status: "ONGOING",
  },
]

function CaseStudyCard({ project }: { project: CaseStudy }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <article>
        {/* Image -- large centered card with rounded corners */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-card">
          <Image
            src={project.image}
            alt={`${project.title} case study preview`}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 640px"
          />
        </div>

        {/* Text below image */}
        <div className="mt-4">
          <div className="flex items-center gap-3">
            <h3 className="text-[0.9rem] font-medium text-foreground transition-colors group-hover:text-accent">
              {project.title}
            </h3>
            <span className="text-[11px] text-muted-foreground/40">
              {project.year}
            </span>
          </div>

          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-card px-2.5 py-0.5 text-[11px] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  )
}

export function CaseStudyGrid() {
  return (
    <section id="work" className="pb-24 pt-6">
      <div className="mx-auto w-full max-w-[640px] px-6">
        {/* Stacked cards */}
        <div className="flex flex-col gap-16">
          {projects.map((project) => (
            <CaseStudyCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export { projects }
