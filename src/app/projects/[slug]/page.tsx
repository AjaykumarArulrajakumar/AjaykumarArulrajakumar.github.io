import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, profile } from "@/data/content";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import CodeViewer from "@/components/ui/CodeViewer";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const plain = p.result.replace(/<[^>]+>/g, "");
  return { title: p.short, description: plain, openGraph: { title: `${p.short} | Ajaykumar A`, description: plain, images: ["/og.jpg"] } };
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-14 lg:grid-cols-[260px_minmax(0,1fr)]">
      <Reveal>
        <p className="eyebrow text-mute">{n}</p>
        <h2 className="mt-2 text-[28px] font-bold tracking-[-0.03em] text-navy">{title}</h2>
      </Reveal>
      <Reveal delay={0.05}>{children}</Reveal>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const accent = p.tone === "teal" ? "text-teal" : "text-navy";
  const bar = p.tone === "teal" ? "bg-teal" : "bg-navy";
  return (
    <>
      <Nav home={false} />
      <main id="main">
        <header id="top" className="wrap pb-8 pt-24 md:pt-28">
          <Reveal>
            <a href="/#work" className="text-[14px] font-semibold text-teal">
              All projects
            </a>
            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[12px] uppercase tracking-[0.14em]">
              <span className={`h-2.5 w-2.5 rounded-full ${bar}`} aria-hidden="true" />
              <span className={accent}>{p.tag}</span>
              <span className="text-mute">| {p.signature}</span>
              <span className={`rounded-full px-3 py-1 normal-case tracking-normal ${p.synthetic ? "bg-gold/40 text-gold-deep" : "bg-teal/10 text-teal"}`}>
                {p.dataLabel}
              </span>
            </div>
            <h1 className="mt-6 max-w-[18ch] text-[clamp(40px,6vw,88px)] font-bold leading-[0.98] tracking-[-0.05em] text-navy">{p.title}</h1>
            <p
              className="mt-6 max-w-[70ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-charcoal [&_b]:font-semibold [&_b]:text-navy"
              dangerouslySetInnerHTML={{ __html: p.result }}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-navy">
                Code on GitHub
              </a>
              <a href="#analysis" className="btn btn-ghost">
                {["n8n-sales-funnel", "ai-rca-assistant"].includes(p.slug) ? "Read the workflow and code" : p.slug === "ai-review-triage" ? "Read the Python" : "Read the SQL and Python"}
              </a>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {p.findings.slice(0, 4).map((f, k) => (
              <Reveal key={f.label} delay={k * 0.05}>
                <div className="glass h-full rounded-[22px] p-5">
                  <p className="text-[clamp(22px,2vw,28px)] font-extrabold leading-tight tracking-[-0.04em] text-gold-deep">
                    <Counter to={null} display={f.value} />
                  </p>
                  <p className="mt-2 text-[13px] text-mute">{f.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </header>

        <div className="wrap">
          <Block n="01" title="Business problem">
            <p className="max-w-[70ch] text-[17px] leading-relaxed text-charcoal [&_b]:font-semibold [&_b]:text-navy" dangerouslySetInnerHTML={{ __html: p.problem }} />
          </Block>

          <Block n="02" title="Dataset">
            <p className="max-w-[70ch] text-[17px] leading-relaxed text-charcoal">{p.dataset.note}</p>
            <p className="mt-3 text-[15px] text-mute">
              <b className="text-navy">Source: </b>
              {p.dataset.url ? (
                <a className="text-teal underline underline-offset-4" href={p.dataset.url} target="_blank" rel="noreferrer">
                  {p.dataset.source}
                </a>
              ) : (
                p.dataset.source
              )}
            </p>
            {p.synthetic && (
              <p className="mt-4 max-w-[70ch] rounded-2xl bg-gold/30 p-4 text-[14px] text-charcoal">
                {(p as { syntheticNote?: string }).syntheticNote ??
                  "Part of this project runs on synthetic data, generated because the real data is not public. It shows the method, not facts about any company."}
              </p>
            )}
          </Block>

          <Block n="03" title="Tools used">
            <div className="flex flex-wrap gap-2">
              {p.tools.map((t) => (
                <span key={t} className="glass rounded-full px-4 py-2 text-[14px] text-navy">
                  {t}
                </span>
              ))}
            </div>
          </Block>

          <Block n="04" title={["n8n-sales-funnel", "ai-rca-assistant"].includes(p.slug) ? "How it was built" : "Data cleaning and method"}>
            <ol className="grid gap-3 md:grid-cols-2">
              {p.method.map((s, k) => (
                <li key={s} className="glass flex gap-4 rounded-[18px] p-4">
                  <span className={`font-mono text-[13px] ${accent}`}>0{k + 1}</span>
                  <span className="text-[15px] leading-snug text-charcoal">{s}</span>
                </li>
              ))}
            </ol>
          </Block>

          <section id="analysis" className="grid gap-6 border-t border-line py-14 lg:grid-cols-[260px_minmax(0,1fr)]">
            <Reveal>
              <p className="eyebrow text-mute">05</p>
              <h2 className="mt-2 text-[28px] font-bold tracking-[-0.03em] text-navy">{["n8n-sales-funnel", "ai-rca-assistant"].includes(p.slug) ? "Workflow and code" : p.slug === "ai-review-triage" ? "Python pipeline" : "SQL and Python analysis"}</h2>
              <p className="mt-3 text-[14px] text-mute">{["n8n-sales-funnel", "ai-rca-assistant"].includes(p.slug) ? "The importable n8n workflow and the JavaScript inside its Code nodes." : "The real files from the repository, including the saved results."}</p>
            </Reveal>
            <CodeViewer slug={p.slug} files={p.code} repo={p.repo} />
          </section>

          <Block n="06" title="Visualisations">
            <div className="grid gap-5 md:grid-cols-2">
              {p.charts.map((c) => (
                <figure key={c.file} className="glass overflow-hidden rounded-[22px] p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.file} alt={c.caption} loading="lazy" className="w-full rounded-[14px] bg-white" />
                  <figcaption className="px-2 pb-1 pt-3 text-[14px] text-charcoal">{c.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Block>

          <Block n="07" title="Key findings">
            <table className="w-full text-left text-[15px]">
              <tbody>
                {p.findings.map((f) => (
                  <tr key={f.label} className="border-b border-line">
                    <th scope="row" className="py-3 pr-4 font-medium text-charcoal">
                      {f.label}
                    </th>
                    <td className="py-3 text-right font-semibold text-navy">{f.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Block>

          <Block n="08" title="Business recommendations">
            <ol className="grid gap-3">
              {p.recommendations.map((r, k) => (
                <li key={r} className="flex gap-4 rounded-[18px] bg-teal/10 p-5 ring-1 ring-teal/15">
                  <span className="font-mono text-[13px] text-teal">0{k + 1}</span>
                  <span className="leading-relaxed text-navy">{r}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[70ch] border-l-2 border-gold-deep pl-4 text-[15px] leading-relaxed text-charcoal">
              <b className="text-navy">Caveat. </b>
              {p.caveat}
            </p>
          </Block>

          <Block n="09" title="Links">
            <div className="flex flex-wrap gap-3">
              <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-navy">
                Project code on GitHub
              </a>
              <a href={profile.repo} target="_blank" rel="noreferrer" className="btn btn-ghost">
                Full portfolio repository
              </a>
              {p.dataset.url && (
                <a href={p.dataset.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  Original dataset
                </a>
              )}
            </div>
          </Block>

          <nav aria-label="More projects" className="flex flex-wrap justify-between gap-4 border-t border-line py-14">
            <a href={`/projects/${prev.slug}/`} className="btn btn-ghost">
              Previous: {prev.short}
            </a>
            <a href={`/projects/${next.slug}/`} className="btn btn-primary">
              Next: {next.short}
            </a>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
