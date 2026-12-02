import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { PROJECTS, getAdjacentProjects, getProject } from "@/data/projects";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Sticker } from "@/components/ui/Sticker";
import { Tape } from "@/components/ui/Tape";
import { ClipImage } from "@/components/motion/ClipImage";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/cards/ProjectCard";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: project.tagline,
    path: `/work/${project.slug}`,
    image: project.hero.src,
  });
}

/**
 * The single reusable case-study layout. Renders whatever narrative
 * sections a project defines — so a 6-phase UX case study and a
 * 1-section logofolio share this page with zero custom code.
 */
export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { next } = getAdjacentProjects(project.slug);

  return (
    <article>
      {/* Case study header */}
      <Section tone="ember" className="pt-40 md:pt-52">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <Sticker tone="rose" tilt={-3}>{project.category}</Sticker>
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </Reveal>
        <h1 className="text-display-xl mt-8 text-cream">
          <TextReveal trigger="mount">{project.title}</TextReveal>
        </h1>
        <p className="text-display-sm mt-4 max-w-3xl text-muted">
          <TextReveal trigger="mount" delay={0.2}>
            {project.tagline}
          </TextReveal>
        </p>

        {/* Meta grid */}
        <Reveal delay={0.4}>
          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-line pt-8 md:grid-cols-4">
            {[
              ["Role", project.role],
              ["Timeline", project.timeline],
              ["Tools", project.tools.join(", ")],
              ["Client", project.client ?? `Personal — ${project.year}`],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-eyebrow text-muted">{label}</dt>
                <dd className="mt-2 text-sm font-medium text-cream">{value}</dd>
              </div>
            ))}
          </dl>
          {project.externalUrl && (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-script-md mt-8 inline-block text-rose underline-offset-4 hover:underline"
            >
              View on Behance ↗
            </a>
          )}
        </Reveal>
      </Section>

      {/* Hero image */}
      <div className="container-edit pt-6">
        <div className="relative rounded-paper bg-cream p-2 shadow-(--shadow-paper) md:p-3">
          <Tape className="-top-3 left-10 -rotate-6" />
          <Tape className="-top-3 right-10 rotate-6" />
          <ClipImage
            image={project.hero}
            className="aspect-[16/9] w-full rounded-[2px]"
            sizes="100vw"
            priority
          />
        </div>
      </div>

      {/* Overview */}
      <Section>
        <div className="grid gap-8 md:grid-cols-12">
          <p className="text-eyebrow text-rose md:col-span-3">Overview</p>
          <h2 className="text-display-sm max-w-3xl text-cream md:col-span-9">
            <TextReveal>{project.overview}</TextReveal>
          </h2>
        </div>
      </Section>

      {/* Narrative sections — data-driven, ordered as authored */}
      {project.sections.map((section) => (
        <Section key={section.id} className="pt-0">
          <div className="grid gap-8 md:grid-cols-12">
            <p className="text-eyebrow text-muted md:col-span-3">
              {section.label}
            </p>
            <div className="md:col-span-9">
              <h3 className="text-display-sm text-cream">
                <TextReveal>{section.heading}</TextReveal>
              </h3>
              <div className="mt-6 max-w-2xl space-y-5">
                {section.body.map((paragraph, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <p className="leading-relaxed text-muted">{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
          {section.images && section.images.length > 0 && (
            <div className="mt-14 grid gap-6">
              {section.images.map((image) => (
                <ClipImage
                  key={image.src}
                  image={image}
                  natural
                  className="w-full"
                  sizes="(max-width: 768px) 100vw, 90vw"
                />
              ))}
            </div>
          )}
        </Section>
      ))}

      {/* Results */}
      {project.results && project.results.length > 0 && (
        <Section tone="deep" className="py-24">
          <div className="grid gap-12 md:grid-cols-3">
            {project.results.map((result, i) => (
              <Reveal key={result.label} delay={i * 0.12}>
                <p
                  className="text-display-lg"
                  style={{ color: project.accent === "#12163D" ? "#D8CCFF" : project.accent }}
                >
                  {result.value}
                </p>
                <p className="mt-2 text-sm text-muted">{result.label}</p>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <Section>
          <div className="grid items-start gap-6 md:grid-cols-2">
            {project.gallery.map((image) => (
              <ClipImage
                key={image.src}
                image={image}
                natural
                className="w-full"
              />
            ))}
          </div>
        </Section>
      )}

      {/* Reflection */}
      {project.reflection && (
        <Section tone="ember">
          <div className="grid gap-8 md:grid-cols-12">
            <p className="text-eyebrow text-rose md:col-span-3">Reflection</p>
            <blockquote className="text-display-sm max-w-3xl text-cream md:col-span-9">
              <TextReveal>{project.reflection}</TextReveal>
            </blockquote>
          </div>
        </Section>
      )}

      {/* Next project */}
      <Section>
        <div className="mb-12 flex items-baseline justify-between">
          <p className="text-eyebrow text-muted">Next project</p>
          <Link
            href="/work"
            className="text-sm font-medium text-cream underline-offset-4 hover:text-rose hover:underline"
          >
            All work
          </Link>
        </div>
        <div className="mx-auto max-w-3xl">
          <ProjectCard project={next} size="featured" />
        </div>
      </Section>
    </article>
  );
}
