export interface CaseStudyData {
  slug: string
  title: string
  subtitle: string
  category: string
  year: string
  role: string
  duration: string
  tools: string[]
  image: string
  overview: string
  problem: {
    title: string
    body: string
  }
  research: {
    title: string
    body: string
    methods: string[]
  }
  insights: {
    title: string
    items: { heading: string; body: string }[]
  }
  designProcess: {
    title: string
    body: string
    phases: { label: string; description: string }[]
  }
  prototype: {
    title: string
    body: string
  }
  outcome: {
    title: string
    body: string
    metrics?: { label: string; value: string }[]
  }
}

export const caseStudies: Record<string, CaseStudyData> = {
  passiton: {
    slug: "passiton",
    title: "PassItOn",
    subtitle:
      "Extending garment lifecycles through NFC-enabled chain-of-custody records",
    category: "Product Design",
    year: "2025",
    role: "Lead Product Designer",
    duration: "4 months",
    tools: ["Figma", "Arduino", "NFC Tools", "Miro"],
    image: "/images/passiton.jpg",
    overview:
      "PassItOn is a physical-digital system that uses NFC tags embedded in clothing to create transparent, traceable records of garment ownership. By making the lifecycle of a garment visible, the project challenges the opacity of fast fashion supply chains and encourages longer use, repair, and mindful passing-on of clothing.",
    problem: {
      title: "The Problem",
      body: "The fashion industry produces over 100 billion garments annually, yet the average garment is worn only seven times before being discarded. Consumers have almost no visibility into where their clothes come from, how they were made, or where they go after disposal. This opacity enables waste and disconnects people from the true cost of their clothing.",
    },
    research: {
      title: "Research",
      body: "I conducted a mixed-methods research study combining qualitative interviews with quantitative surveys to understand people's relationships with their clothing and their awareness of garment lifecycles.",
      methods: [
        "15 in-depth interviews with secondhand shoppers and sustainability advocates",
        "Survey of 120+ participants on clothing disposal habits",
        "Competitive analysis of existing garment-tracking solutions",
        "Contextual inquiry at thrift stores and clothing swaps",
      ],
    },
    insights: {
      title: "Key Insights",
      items: [
        {
          heading: "Emotional attachment extends lifespan",
          body: "Garments with personal stories or known provenance were kept 3x longer than anonymous purchases.",
        },
        {
          heading: "Transparency builds trust",
          body: "Participants expressed willingness to pay more for clothing with verified ethical sourcing information.",
        },
        {
          heading: "Passing on is preferable to discarding",
          body: "78% of participants preferred giving clothes to someone specific rather than donating to anonymous bins.",
        },
      ],
    },
    designProcess: {
      title: "Design Process",
      body: "The design process followed a human-centered approach, iterating through multiple prototypes that balanced physical and digital interaction paradigms.",
      phases: [
        {
          label: "Define",
          description:
            "Synthesized research into design principles centered on visibility, storytelling, and ease of transfer.",
        },
        {
          label: "Ideate",
          description:
            "Explored 30+ concepts ranging from QR codes to blockchain ledgers, ultimately selecting NFC for its seamlessness.",
        },
        {
          label: "Prototype",
          description:
            "Built functional NFC-tagged garments with a companion mobile interface for reading and writing garment histories.",
        },
        {
          label: "Test",
          description:
            "Ran usability testing with 12 participants, refining the tap-to-read interaction and information architecture.",
        },
      ],
    },
    prototype: {
      title: "Prototype",
      body: "The final prototype consists of NFC tags sewn into garment care labels, paired with a progressive web app that reads tag data via smartphone. Each tap reveals the garment's journey: where it was made, who owned it, how it was cared for, and any repairs or modifications. Owners can add their own chapter to the garment's story before passing it on.",
    },
    outcome: {
      title: "Outcome & Reflection",
      body: "PassItOn was presented at Columbia University's design showcase and received recognition for its innovative approach to sustainability through interaction design. The project demonstrated that making invisible systems visible can meaningfully shift behavior around consumption and care.",
      metrics: [
        { label: "Usability Score", value: "92/100" },
        { label: "Avg. Engagement", value: "4.2 min" },
        { label: "Pass-on Intent", value: "+67%" },
      ],
    },
  },

  schedulink: {
    slug: "schedulink",
    title: "ScheduLink",
    subtitle:
      "Making spontaneous meetups easier through real-time availability sharing",
    category: "UX Design",
    year: "2025",
    role: "UX Designer & Researcher",
    duration: "3 months",
    tools: ["Figma", "Maze", "Notion", "React Native"],
    image: "/images/schedulink.jpg",
    overview:
      "ScheduLink is a mobile platform designed for college students who want to spend more time with close friends but struggle to coordinate schedules. By sharing real-time availability within trusted circles, the app removes the friction of planning and enables spontaneous connection.",
    problem: {
      title: "The Problem",
      body: "College students report feeling increasingly isolated despite being surrounded by peers. Existing scheduling tools are designed for formal meetings and professional contexts, not for the casual, spontaneous social interactions that build and maintain friendships. The cognitive load of coordinating via group chats leads to plans falling through.",
    },
    research: {
      title: "Research",
      body: "Research combined diary studies, contextual interviews, and analysis of existing social coordination tools to understand how students currently plan time together.",
      methods: [
        "7-day diary study with 20 college students tracking social planning attempts",
        "12 semi-structured interviews about friendship maintenance",
        "Heuristic evaluation of 8 existing scheduling and social apps",
        "Co-design workshops with student groups",
      ],
    },
    insights: {
      title: "Key Insights",
      items: [
        {
          heading: "Spontaneity requires infrastructure",
          body: "The most valued hangouts were unplanned, but they still needed a way to know who was available.",
        },
        {
          heading: "Privacy is contextual",
          body: "Students wanted to share availability with close friends but not acquaintances, requiring nuanced privacy controls.",
        },
        {
          heading: "Low-effort signaling matters",
          body: "Students preferred passive sharing (auto-detected free time) over active scheduling (sending invites).",
        },
      ],
    },
    designProcess: {
      title: "Design Process",
      body: "Iterative design sprints moved from broad exploration to focused refinement, with continuous user feedback shaping each decision.",
      phases: [
        {
          label: "Empathize",
          description:
            "Mapped the emotional journey of social planning, identifying frustration points and moments of delight.",
        },
        {
          label: "Define",
          description:
            "Created personas and journey maps for three distinct student archetypes with different social planning styles.",
        },
        {
          label: "Design",
          description:
            "Developed a visual language emphasizing warmth and approachability, with a focus on glanceable availability.",
        },
        {
          label: "Validate",
          description:
            "Conducted moderated usability tests and unmoderated Maze studies to validate core flows.",
        },
      ],
    },
    prototype: {
      title: "Prototype",
      body: "The high-fidelity prototype features a map-based view showing friends' real-time availability, a simple toggle for broadcasting your own free time, and lightweight nudge notifications. The interface prioritizes glanceability and uses warm, friendly visual cues to reduce the social anxiety of reaching out.",
    },
    outcome: {
      title: "Outcome & Reflection",
      body: "User testing showed that ScheduLink significantly reduced the perceived effort of making plans, with participants reporting that the passive availability sharing felt natural rather than invasive. The project highlighted how designing for social dynamics requires deep empathy and careful consideration of privacy boundaries.",
      metrics: [
        { label: "Task Completion", value: "96%" },
        { label: "Ease of Use", value: "4.7/5" },
        { label: "Would Recommend", value: "89%" },
      ],
    },
  },

  "robotics-lab": {
    slug: "robotics-lab",
    title: "Robotics & Rehabilitation Lab",
    subtitle:
      "Improving digital access and communication in clinical research",
    category: "Research",
    year: "2024",
    role: "UX Researcher & Designer",
    duration: "Ongoing",
    tools: ["Figma", "Qualtrics", "ATLAS.ti", "Miro"],
    image: "/images/robotics-lab.jpg",
    overview:
      "At Columbia University's Robotics and Rehabilitation Lab, I work on improving the digital interfaces used by patients, researchers, and clinicians in rehabilitation studies. The role involves a blend of UX research, service design, and product thinking to bridge gaps between complex technical systems and the people who depend on them.",
    problem: {
      title: "The Problem",
      body: "Rehabilitation research involves multiple stakeholders with very different needs and technical abilities. Patients navigating recovery need clear, accessible interfaces. Researchers need efficient data collection. Clinicians need actionable dashboards. Existing tools were fragmented, creating friction at every touchpoint and risking data quality.",
    },
    research: {
      title: "Research",
      body: "Conducted extensive stakeholder research across three user groups to understand workflows, pain points, and opportunities for design intervention.",
      methods: [
        "Shadowing sessions with clinicians during patient interactions",
        "Contextual inquiry with researchers using existing data tools",
        "Accessibility audits of current patient-facing interfaces",
        "Stakeholder mapping and service blueprinting",
      ],
    },
    insights: {
      title: "Key Insights",
      items: [
        {
          heading: "Accessibility is non-negotiable",
          body: "Patients with motor and cognitive impairments needed interfaces far simpler than standard clinical tools provided.",
        },
        {
          heading: "Data silos create real harm",
          body: "Disconnected systems meant clinicians sometimes made decisions with incomplete information.",
        },
        {
          heading: "Trust requires transparency",
          body: "Patients were more engaged in their rehabilitation when they could see and understand their own progress data.",
        },
      ],
    },
    designProcess: {
      title: "Design Process",
      body: "Working within the constraints of a clinical research environment required balancing speed with rigor, innovation with compliance.",
      phases: [
        {
          label: "Audit",
          description:
            "Comprehensive review of existing tools, workflows, and pain points across all three stakeholder groups.",
        },
        {
          label: "Co-Design",
          description:
            "Participatory design sessions with patients and clinicians to ensure solutions met real needs.",
        },
        {
          label: "Prototype",
          description:
            "Created accessible prototypes tested with assistive technology users and validated against WCAG guidelines.",
        },
        {
          label: "Implement",
          description:
            "Worked with engineering team to implement designs iteratively, maintaining close feedback loops.",
        },
      ],
    },
    prototype: {
      title: "Prototype",
      body: "The redesigned system includes a simplified patient portal with large touch targets and clear progress visualization, a researcher dashboard with real-time data synchronization, and a clinician view that surfaces the most relevant patient metrics. All interfaces follow WCAG 2.1 AA standards and have been tested with screen readers and switch access devices.",
    },
    outcome: {
      title: "Outcome & Reflection",
      body: "The redesigned interfaces have been adopted across multiple ongoing studies at the lab. This work reinforced my belief that the most impactful design often happens in contexts where good design is most scarce: clinical, academic, and public-service settings where user experience has historically been an afterthought.",
      metrics: [
        { label: "Patient Satisfaction", value: "+45%" },
        { label: "Data Entry Errors", value: "-62%" },
        { label: "Task Time Reduction", value: "38%" },
      ],
    },
  },

  "games4peace": {
    slug: "games4peace",
    title: "Games4Peace",
    subtitle:
      "Using game mechanics to foster cross-cultural dialogue and understanding",
    category: "Product Design",
    year: "2024",
    role: "Lead UX Designer",
    duration: "6 months",
    tools: ["Figma", "Unity", "Miro", "Qualtrics"],
    image: "/images/games4peace.jpg",
    overview:
      "Games4Peace is an educational platform that uses collaborative game mechanics to facilitate dialogue between youth from different cultural and political backgrounds. Rather than lecturing about conflict resolution, the platform embeds these principles into engaging gameplay, making learning feel natural and emergent.",
    problem: {
      title: "The Problem",
      body: "Traditional conflict resolution and peace education programs often feel preachy and disconnected from how young people actually learn and engage. Siloed media consumption reinforces in-group thinking, and there are few low-friction opportunities for meaningful cross-cultural connection among youth. Current games rarely address systemic issues or encourage perspective-taking at scale.",
    },
    research: {
      title: "Research",
      body: "I conducted research across educators, game designers, and youth (ages 14–18) to understand what makes peace education stick and what game mechanics could scaffold perspective-taking.",
      methods: [
        "8 interviews with educators in conflict-affected regions",
        "15 interviews with game designers on mechanics that foster collaboration",
        "Survey of 180+ youth on existing peace education and gaming habits",
        "Play testing of 5 existing multiplayer games to extract mechanics patterns",
        "Co-design workshops with 3 youth groups from different regions",
      ],
    },
    insights: {
      title: "Key Insights",
      items: [
        {
          heading: "Asymmetry builds empathy",
          body: "When players had different goals that required negotiation, they naturally engaged with the other side's perspective.",
        },
        {
          heading: "Systems beat sermons",
          body: "Youth engaged deeply when they discovered principles through gameplay systems rather than explicit messaging.",
        },
        {
          heading: "Shared authorship increases investment",
          body: "Allowing players to create content within the game world increased emotional investment and replayability by 3x.",
        },
      ],
    },
    designProcess: {
      title: "Design Process",
      body: "The design integrated UX design, game design, and educational psychology, requiring close collaboration with game developers and educators at every stage.",
      phases: [
        {
          label: "Research & Discovery",
          description:
            "Mapped game mechanics that naturally scaffold perspective-taking and identified where conflict resolution principles could emerge from gameplay.",
        },
        {
          label: "Concept & Prototyping",
          description:
            "Iterated on core gameplay loops using paper prototypes and low-fidelity digital prototypes with youth groups.",
        },
        {
          label: "UI/UX Design",
          description:
            "Designed accessible, culturally-responsive interfaces that felt welcoming to diverse player bases and supported non-English players.",
        },
        {
          label: "Playtesting & Iteration",
          description:
            "Conducted extensive playtesting across 4 countries, refining mechanics and onboarding based on feedback.",
        },
      ],
    },
    prototype: {
      title: "Prototype",
      body: "The final prototype features turn-based cooperative missions where 2–4 players from different backgrounds must negotiate shared resources and conflicting objectives to succeed. Players earn currency by making trades, sharing information, or resolving disputes fairly. The game includes a content creation system that lets educators and players design new scenarios, embedding real-world issues into the game world.",
    },
    outcome: {
      title: "Outcome & Reflection",
      body: "Games4Peace was piloted in 3 schools across 2 countries, with participants reporting increased understanding of opposing viewpoints and sustained engagement over time. The project demonstrated that game design is a powerful vehicle for systems thinking and perspective-taking, and that intentional UX design can make peace education feel intrinsically motivating rather than externally imposed.",
      metrics: [
        { label: "Perspective Shift", value: "+58%" },
        { label: "Avg Session Time", value: "42 min" },
        { label: "Want to Play Again", value: "91%" },
      ],
    },
  },
}
