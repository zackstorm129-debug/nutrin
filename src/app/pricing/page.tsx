import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { getLocale } from "@/lib/i18n/server";
import { fmt, pick } from "@/lib/i18n/config";
import { pricingMsgs } from "@/lib/i18n/messages/pricing";
import { SUPPORT_EMAIL } from "@/lib/brand";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = pick(pricingMsgs, locale);
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: "/pricing" },
  };
}

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cn("size-4 shrink-0", className)} aria-hidden="true">
      <path d="M3 8.5 6.2 11.5 13 4.5" />
    </svg>
  );
}

function Dash() {
  return <span className="text-muted-foreground/60" aria-hidden="true">—</span>;
}

export default async function PricingPage() {
  const locale = await getLocale();
  const t = pick(pricingMsgs, locale);

  const freeFeatures = [t.freeFeat1, t.freeFeat2, t.freeFeat3, t.freeFeat4, t.freeFeat5, t.freeFeat6];
  const plusFeatures = [t.plusFeat1, t.plusFeat2, t.plusFeat3, t.plusFeat4, t.plusFeat5, t.plusFeat6];

  const compareGroups = [
    {
      title: t.groupCore,
      rows: [
        { label: t.rowFoods, free: true, plus: true },
        { label: t.rowPlan, free: true, plus: true },
        { label: t.rowSafety, free: true, plus: true },
      ],
    },
    {
      title: t.groupSync,
      rows: [
        { label: t.rowDevice, free: true, plus: false },
        { label: t.rowCloud, free: false, plus: true },
        { label: t.rowBabies, free: t.rowBabiesFreeValue, plus: t.rowBabiesPlusValue },
      ],
    },
    {
      title: t.groupReports,
      rows: [
        { label: t.rowBasicInsights, free: true, plus: true },
        { label: t.rowAdvancedInsights, free: false, plus: true },
        { label: t.rowPdf, free: false, plus: true },
      ],
    },
    {
      title: t.groupSupport,
      rows: [
        { label: t.rowEmailSupport, free: true, plus: true },
        { label: t.rowPrioritySupport, free: false, plus: true },
      ],
    },
  ];

  const faqs = [
    { q: t.faq1q, a: t.faq1a },
    { q: t.faq2q, a: t.faq2a },
    { q: t.faq3q, a: t.faq3a },
    { q: t.faq4q, a: t.faq4a },
    { q: t.faq5q, a: t.faq5a },
    { q: t.faq6q, a: fmt(t.faq6a, { email: SUPPORT_EMAIL }) },
  ];

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="space-y-3 text-center">
        <p className="font-data text-xs font-semibold tracking-[0.12em] text-primary">{t.heroEyebrow}</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.heroTitle}</h1>
        <p className="mx-auto max-w-xl text-pretty leading-relaxed text-muted-foreground">{t.heroBody}</p>
      </section>

      {/* Plan cards */}
      <section className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-5 rounded-2xl border bg-card p-6">
          <div>
            <h2 className="text-lg font-bold">{t.freeName}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t.freeTagline}</p>
          </div>
          <div>
            <div className="text-4xl font-bold tracking-tight">{t.freePriceBig}</div>
            <p className="mt-1 text-sm text-muted-foreground">{t.freePriceNote}</p>
          </div>
          <Link
            href="/onboarding"
            className="inline-flex items-center justify-center rounded-full border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60"
          >
            {t.freeCta}
          </Link>
          <ul className="space-y-2.5 text-sm">
            {freeFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Check className="mt-0.5 text-primary" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex flex-col gap-5 rounded-2xl border-2 border-primary bg-card p-6">
          <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            {t.plusRecommended}
          </span>
          <div>
            <h2 className="text-lg font-bold">{t.plusName}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t.plusTagline}</p>
          </div>
          <div>
            <div className="text-4xl font-bold tracking-tight">{t.plusPriceBig}</div>
            <p className="mt-1 text-sm text-muted-foreground">{t.plusPriceNote}</p>
          </div>
          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Nutrin Plus — lista de espera")}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-deep dark:hover:bg-primary/80"
          >
            {t.plusCta}
            <span className="rounded-full bg-primary-foreground/20 px-2 py-0.5 text-[11px] font-semibold">{t.plusComingSoon}</span>
          </a>
          <ul className="space-y-2.5 text-sm">
            {plusFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Check className="mt-0.5 text-primary" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="text-center text-sm text-muted-foreground">{t.trustLine}</p>

      <p className="text-center text-sm">
        {t.questionsLine}{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-primary underline underline-offset-2">
          {t.talkToUs}
        </a>
      </p>

      {/* Comparison table */}
      <section className="space-y-4">
        <h2 className="text-center text-xl font-bold">{t.compareTitle}</h2>
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted text-left">
                <th className="px-4 py-3 font-semibold">{t.compareFeature}</th>
                <th className="px-4 py-3 text-center font-semibold">{t.freeName}</th>
                <th className="px-4 py-3 text-center font-semibold text-primary">{t.plusName}</th>
              </tr>
            </thead>
            <tbody>
              {compareGroups.map((group) => (
                <Fragment key={group.title}>
                  <tr className="border-b bg-secondary/40">
                    <td colSpan={3} className="px-4 py-2 font-data text-[11px] font-semibold tracking-[0.1em] text-secondary-foreground">
                      {group.title}
                    </td>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.label} className="border-b last:border-0">
                      <td className="px-4 py-3">{row.label}</td>
                      <td className="px-4 py-3 text-center">
                        {typeof row.free === "boolean" ? (
                          row.free ? <Check className="mx-auto text-primary" /> : <Dash />
                        ) : (
                          row.free
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {typeof row.plus === "boolean" ? (
                          row.plus ? <Check className="mx-auto text-primary" /> : <Dash />
                        ) : (
                          row.plus
                        )}
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Guarantee */}
      <section className="flex flex-col items-center gap-4 rounded-2xl border bg-secondary/40 p-8 text-center sm:flex-row sm:text-left">
        <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-primary text-primary">
          <span className="text-lg font-bold leading-none">{t.guaranteeDays}</span>
        </div>
        <div>
          <p className="font-data text-xs font-semibold tracking-[0.1em] text-primary">{t.guaranteeTitle}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.guaranteeBody}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="space-y-4">
        <h2 className="text-center text-xl font-bold">{t.faqTitle}</h2>
        <div className="mx-auto max-w-2xl divide-y rounded-2xl border">
          {faqs.map((f) => (
            <details key={f.q} className="group p-4">
              <summary className="cursor-pointer list-none font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="text-center text-sm">
          {t.faqNotFound}{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-primary underline underline-offset-2">
            {t.talkToUs}
          </a>
        </p>
      </section>

      {/* Final CTA */}
      <section className="space-y-4 rounded-2xl border bg-card p-8 text-center">
        <h2 className="text-2xl font-bold">{t.finalTitle}</h2>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">{t.finalBody}</p>
        <Link
          href="/onboarding"
          className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-deep dark:hover:bg-primary/80"
        >
          {t.finalCta}
        </Link>
        <p className="text-xs text-muted-foreground">{t.trustLine}</p>
      </section>
    </div>
  );
}
