import type { Metadata } from "next";
import Link from "next/link";
import { getLocale } from "@/lib/i18n/server";
import { pick } from "@/lib/i18n/config";
import { aboutUsMsgs } from "@/lib/i18n/messages/about-us";
import { SUPPORT_EMAIL } from "@/lib/brand";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = pick(aboutUsMsgs, locale);
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: "/about-us" },
  };
}

export default async function AboutUsPage() {
  const locale = await getLocale();
  const t = pick(aboutUsMsgs, locale);
  return (
    <div className="space-y-14">
      <section className="space-y-3 text-center">
        <p className="font-data text-xs font-semibold tracking-[0.12em] text-primary">{t.heroEyebrow}</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.heroTitle}</h1>
        <p className="mx-auto max-w-xl text-pretty leading-relaxed text-muted-foreground">{t.heroBody}</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">{t.missionTitle}</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>{t.mission1}</li>
          <li>{t.mission2}</li>
          <li>{t.mission3}</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">{t.originTitle}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t.originBody}</p>
      </section>

      <section className="space-y-3 rounded-2xl border bg-card p-6">
        <h2 className="text-lg font-semibold">{t.howWeMakeMoneyTitle}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t.howWeMakeMoneyBody}</p>
        <Link href="/pricing" className="inline-block text-sm font-semibold text-primary underline underline-offset-2">
          {t.ctaPricing}
        </Link>
      </section>

      <section className="space-y-2 text-center">
        <h2 className="text-lg font-semibold">{t.ctaTitle}</h2>
        <p className="text-sm text-muted-foreground">{t.ctaBody}</p>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-deep dark:hover:bg-primary/80"
        >
          {t.ctaEmail}
        </a>
      </section>
    </div>
  );
}
