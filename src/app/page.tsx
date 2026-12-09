import Link from "next/link";
import { site, projects, certifications, education, impact, experience } from "@/lib/content";
import { Card, Pill } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { GlitchText } from "@/components/GlitchText";

export default function Home() {
  return (
    <div className="space-y-12">
      <Reveal>
        <section className="rounded-3xl border border-neutral-800 bg-neutral-950/70 p-8 shadow-sm backdrop-blur cy-glow">

          <h1 className="mt-2 text-4xl font-semibold tracking-tight">
            <GlitchText text={site.headline} className="cy-neon" />
          </h1>
          <p className="font-mono text-sm text-neutral-300 mt-2">{site.location}</p>

          <p className="mt-4 max-w-3xl text-lg text-neutral-300">{site.subheadline}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {site.keywords.map((k) => (
              <Pill key={k}>{k}</Pill>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold hover:bg-white/15">
              View Projects
            </Link>
            <Link href="/resume" className="rounded-2xl border border-neutral-800 px-5 py-3 text-sm font-semibold hover:bg-white/5">
              Resume
            </Link>
            <Link href={site.links.linkedin} className="rounded-2xl border border-neutral-800 px-5 py-3 text-sm font-semibold hover:bg-white/5">
              LinkedIn
            </Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section aria-label="Professional impact" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {impact.map((item) => (
            <Card key={item.label}>
              <div className="text-2xl font-semibold text-cyan-300">{item.value}</div>
              <p className="mt-2 text-sm text-neutral-300">{item.label}</p>
            </Card>
          ))}
        </section>
      </Reveal>

      <Reveal>
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Professional Experience</h2>
            <Link href="/resume" className="font-mono text-sm text-cyan-300 hover:underline">Full experience →</Link>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {experience.map((item) => (
              <div key={item.company} className="rounded-xl border border-neutral-800 bg-neutral-950/50 p-4">
                <h3 className="font-semibold">{item.company}</h3>
                <p className="mt-1 text-sm text-neutral-200">{item.role}</p>
                <p className="mt-2 font-mono text-xs text-neutral-400">{item.when}</p>
              </div>
            ))}
          </div>
        </Card>
      </Reveal>

      <Reveal>
        <section className="grid gap-6 md:grid-cols-2">
          {projects.slice(0, 2).map((p) => (
            <Card key={p.slug}>
              <h2 className="text-xl font-semibold">{p.title}</h2>
              <p className="mt-1 text-sm text-neutral-300">{p.subtitle}</p>
              <p className="mt-4 text-neutral-200">{p.oneLiner}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.slice(0, 6).map((t) => (
                  <Pill key={t}>{t}</Pill>
                ))}
              </div>
              <div className="mt-6">
                <Link href={`/projects/${p.slug}`} className="font-mono text-sm text-cyan-300 hover:underline">
                  Details →
                </Link>
              </div>
            </Card>
          ))}
        </section>
      </Reveal>

      <Reveal>
        <section className="grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="text-lg font-semibold">Certifications</h3>
            <ul className="mt-4 space-y-2 text-sm text-neutral-200">
              {certifications.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold">Education</h3>
            <div className="mt-4 space-y-4 text-sm text-neutral-200">
              {education.map((e) => (
                <div key={e.school}>
                  <div className="flex flex-col sm:flex-row sm:justify-between">
                    <span className="font-semibold">{e.school}</span>
                    <span className="text-neutral-400">{e.when}</span>
                  </div>
                  <div className="text-neutral-300">{e.program}</div>
                  <ul className="mt-2 space-y-1 text-neutral-200">
                    {e.bullets.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </Reveal>
    </div>
  );
}