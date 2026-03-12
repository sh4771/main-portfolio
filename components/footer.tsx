import Image from "next/image"
import Link from "next/link"

const workLinks = [
  { href: "/work/passiton", label: "PassItOn" },
  { href: "/work/schedulink", label: "ScheduLink" },
  { href: "/work/robotics-lab", label: "Robotics & Rehab Lab" },
]

const infoLinks = [
  { href: "/about", label: "About", external: false },
  { href: "https://linkedin.com/in/violethyun", label: "LinkedIn", external: true },
  { href: "mailto:violet.hyun@example.com", label: "Email", external: true },
  { href: "/Violet_Hyun_Resume.pdf", label: "Resume", external: true },
]

export function Footer() {
  return (
    <footer className="border-t border-border/30">
      <div className="mx-auto w-full max-w-[640px] px-6 py-12">
        <div className="grid grid-cols-3 gap-8">
          {/* Name */}
          <div>
            <Image
              src="/vh_logo.png"
              alt="VH logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover"
            />
            <p className="mt-1.5 text-[11px] text-muted-foreground/50">
              Product Designer
            </p>
          </div>

          {/* Work links */}
          <div>
            <p className="mb-3 text-[10px] font-medium tracking-[0.15em] text-muted-foreground/50 uppercase">
              Work
            </p>
            <ul className="flex flex-col gap-2">
              {workLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info links */}
          <div>
            <p className="mb-3 text-[10px] font-medium tracking-[0.15em] text-muted-foreground/50 uppercase">
              Info
            </p>
            <ul className="flex flex-col gap-2">
              {infoLinks.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("mailto") ? undefined : "_blank"}
                      rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                      className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
