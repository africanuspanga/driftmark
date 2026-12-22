import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { SiteHeader, FloatingWhatsApp } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  Breadcrumbs,
  breadcrumbJsonLd,
  CtaBand,
  Eyebrow,
  faqJsonLd,
  FaqSection,
  JsonLd,
  PrimaryActions,
  ProcessSection,
  TextLink,
} from "@/components/page-parts";
import { landingBySlug, landingPages, type Block } from "@/lib/landing-pages";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = landingBySlug((await params).slug);
  if (!page) return {};
  const images = [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Driftmark Technologies" }];
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${SITE_URL}/${page.slug}`,
      type: page.kind === "guide" ? "article" : "website",
      images,
    },
    twitter: { card: "summary_large_image", title: page.metaTitle, description: page.metaDescription, images: ["/og-image.jpg"] },
  };
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function SectionHeading({ block }: { block: Block }) {
  const dark = block.type === "cards" && block.dark;
  const intro = "intro" in block ? block.intro : undefined;
  return (
    <div className="mb-12 md:mb-16">
      <Eyebrow dark={dark}>{block.eyebrow}</Eyebrow>
      <h2 className="text-3xl md:text-5xl font-light leading-tight max-w-3xl text-balance">{block.title}</h2>
      {intro ? (
        <p className={`mt-6 text-base md:text-lg leading-relaxed max-w-3xl ${dark ? "text-background/65" : "text-foreground/70"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}

function BlockBody({ block }: { block: Block }) {
  switch (block.type) {
    case "cards": {
      const line = block.dark ? "bg-background/15 border-background/15" : "bg-border border-border";
      const cols = block.items.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
      return (
        <div className={`grid grid-cols-1 ${cols} gap-px border ${line}`}>
          {block.items.map((item) => (
            <div key={item.title} className={`p-8 md:p-10 flex flex-col gap-4 ${block.dark ? "bg-foreground" : "bg-background"}`}>
              <h3 className="text-xl md:text-2xl font-light leading-snug">{item.title}</h3>
              <p className={`text-base leading-relaxed ${block.dark ? "text-background/65" : "text-foreground/70"}`}>{item.body}</p>
              {item.href ? (
                <TextLink href={item.href} light={block.dark}>
                  {item.linkLabel}
                </TextLink>
              ) : null}
            </div>
          ))}
        </div>
      );
    }
    case "table":
      return (
        <>
          <div
            className="overflow-x-auto border border-border focus-visible:outline-2 focus-visible:outline-foreground"
            role="region"
            aria-label={block.title}
            tabIndex={0}
          >
            <table className={`w-full text-left ${block.head.length > 2 ? "min-w-[720px]" : ""}`}>
              <thead>
                <tr className="border-b border-border">
                  {block.head.map((h, i) => (
                    <th key={i} scope="col" className="p-4 md:p-6 text-sm md:text-base font-medium text-foreground align-bottom">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-border last:border-b-0">
                    <th scope="row" className="p-4 md:p-6 text-base font-medium text-foreground align-top max-w-xs">
                      {row[0]}
                    </th>
                    {row.slice(1).map((cell, i) => (
                      <td key={i} className="p-4 md:p-6 text-base text-foreground/75 align-top tabular-nums">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-3xl">{block.note}</p> : null}
        </>
      );
    case "steps":
      return (
        <ol className="border-t border-border">
          {block.items.map((item, i) => (
            <li key={item.title} className="grid grid-cols-[2.5rem_1fr] md:grid-cols-[4rem_1fr_1.5fr] gap-x-4 gap-y-3 border-b border-border py-8">
              <span className="text-xl md:text-2xl font-light text-muted-foreground tabular-nums">{i + 1}</span>
              <h3 className="text-xl md:text-2xl font-light leading-snug">{item.title}</h3>
              <p className="col-start-2 md:col-start-3 text-base text-foreground/70 leading-relaxed">{item.body}</p>
            </li>
          ))}
        </ol>
      );
    case "list":
      return (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
          {block.items.map((item) => (
            <li key={item} className="flex gap-4 border-t border-border py-6 text-base md:text-lg text-foreground/80 leading-relaxed">
              <Check className="h-5 w-5 mt-1 shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
  }
}

/** Only real, checkable work: products anyone can open. */
function ProofSection() {
  return (
    <section className="bg-background px-6 md:px-12 lg:px-20 py-20 md:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24">
        <div>
          <Eyebrow>Our work</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-light leading-tight text-balance">
            More than 100 websites and systems delivered
          </h2>
          <p className="mt-6 text-base text-foreground/70 leading-relaxed max-w-xl">
            We also build and run our own products, so you can try our work before you talk to us.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            <TextLink href="/school-management-system">Atlas, for schools</TextLink>
            <TextLink href="https://shopi.tz">Shopi, for social sellers</TextLink>
            <TextLink href="https://www.cvchapchap.com/">CV Chap Chap, for job seekers</TextLink>
          </div>
        </div>
        <div>
          <Eyebrow>Where we work</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-light leading-tight text-balance">Built for businesses across Africa</h2>
          <p className="mt-6 text-base text-foreground/70 leading-relaxed max-w-xl">
            We take on projects from anywhere, including South Africa, Egypt, Nigeria, Algeria, Morocco, Kenya,
            Ethiopia, Ghana, Angola and Côte d&apos;Ivoire. We work remotely or on-site, and our working day is within
            three hours of every country on the mainland. We plan around your customers&apos; languages, payment
            methods and connection speeds from the start.
          </p>
        </div>
      </div>
    </section>
  );
}

export default async function LandingPageRoute({ params }: Props) {
  const page = landingBySlug((await params).slug);
  if (!page) notFound();

  const url = `${SITE_URL}/${page.slug}`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: page.name, href: `/${page.slug}` },
  ];
  const org = { "@id": `${SITE_URL}/#organization` };
  const pageJsonLd =
    page.kind === "service"
      ? { "@context": "https://schema.org", "@type": "Service", name: page.name, serviceType: page.name, url, description: page.metaDescription, provider: org }
      : page.kind === "guide"
        ? { "@context": "https://schema.org", "@type": "Article", headline: page.h1, description: page.metaDescription, datePublished: "2026-12-22", dateModified: page.updated, image: `${SITE_URL}/og-image.jpg`, mainEntityOfPage: url, author: org, publisher: org }
        : { "@context": "https://schema.org", "@type": "AboutPage", name: page.h1, description: page.metaDescription, url, dateModified: page.updated, mainEntity: org };

  return (
    <main className="overflow-x-clip">
      <SiteHeader />

      <section className="bg-background px-6 md:px-12 lg:px-20 pt-28 md:pt-40 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={crumbs} />
          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-foreground max-w-5xl text-balance">
            {page.h1}
          </h1>
          <p className="mt-8 text-lg md:text-xl text-foreground leading-relaxed max-w-3xl">{page.answer}</p>
          {page.intro ? (
            <p className="mt-5 text-base md:text-lg text-foreground/70 leading-relaxed max-w-3xl">{page.intro}</p>
          ) : null}
          {page.kind !== "service" ? (
            <p className="mt-6 text-sm text-muted-foreground">
              Updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>
            </p>
          ) : null}
          <div className="mt-12">
            <PrimaryActions message={page.message} />
          </div>
        </div>
      </section>

      {page.blocks.map((block) => {
        const dark = block.type === "cards" && block.dark;
        return (
          <section
            key={block.title}
            className={`px-6 md:px-12 lg:px-20 py-20 md:py-28 ${
              dark ? "bg-foreground text-background" : "bg-background text-foreground border-t border-border"
            }`}
          >
            <div className="max-w-7xl mx-auto">
              <SectionHeading block={block} />
              <BlockBody block={block} />
            </div>
          </section>
        );
      })}

      {page.kind === "service" ? (
        <>
          <ProofSection />
          <ProcessSection />
        </>
      ) : null}

      <section className="bg-background px-6 md:px-12 lg:px-20 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto border-t border-border pt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <h2 className="text-2xl md:text-3xl font-light text-foreground">Related pages</h2>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {page.related.map((r) => (
              <TextLink key={r.href} href={r.href}>
                {r.label}
              </TextLink>
            ))}
          </div>
        </div>
        {page.sources ? (
          <div className="max-w-7xl mx-auto mt-12 text-sm text-muted-foreground leading-relaxed">
            <h2 className="font-medium text-foreground mb-3">Sources</h2>
            <ul className="flex flex-col gap-2">
              {page.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground transition-colors">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <FaqSection faqs={page.faqs} title={page.faqTitle} />
      <CtaBand title={page.cta} message={page.message} />
      <SiteFooter />
      <FloatingWhatsApp message={page.message} />
      <JsonLd data={pageJsonLd} />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </main>
  );
}
