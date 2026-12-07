import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { getTranslations } from "next-intl/server";

const LINKEDIN =
  "https://www.linkedin.com/in/andr%C3%A9-gon%C3%A7alves-a74535163/";
const PORTFOLIO = "https://andrevg.com/";
const GITHUB = "https://github.com/andre-vg";

type Role = {
  title: string;
  period: string;
  description: string;
};

type ExperienceItem = {
  org: string;
  fullName: string;
  location: string;
  start: number;
  end: number | null;
  roles: Role[];
  tags: string[];
};

type ProjectItem = {
  name: string;
  description: string;
  tags: string[];
};

type SkillGroup = {
  title: string;
  items: string[];
};

type Pillar = {
  title: string;
  text: string;
};

function formatRange(start: number, end: number | null, present: string) {
  return `${Math.floor(start)} – ${end === null ? present : Math.floor(end)}`;
}

function Trajectory({
  items,
  present,
  todayLabel,
}: {
  items: ExperienceItem[];
  present: string;
  todayLabel: string;
}) {
  const now = new Date();
  const today = now.getFullYear() + now.getMonth() / 12;
  const startYear = 2021;
  const endYear = Math.max(2027, Math.ceil(today));
  const pct = (year: number) =>
    ((year - startYear) / (endYear - startYear)) * 100;

  return (
    <div className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-2 sm:grid-cols-[7rem_1fr] sm:gap-x-4">
      <div aria-hidden />
      <div className="text-muted relative h-4 text-[11px]">
        <span className="absolute left-0">2021</span>
        <span className="absolute" style={{ left: `${pct(2023)}%` }}>
          2023
        </span>
        <span className="absolute" style={{ left: `${pct(2025)}%` }}>
          2025
        </span>
        <span
          className="absolute -translate-x-full whitespace-nowrap"
          style={{ left: `${pct(today)}%` }}
        >
          {todayLabel}
        </span>
      </div>

      {items.map((item, index) => {
        const left = pct(item.start);
        const right = pct(item.end ?? today);

        return (
          <Fragment key={item.org}>
            <div className="pt-0.5">
              <p className="text-sm leading-tight font-medium">{item.org}</p>
              <p className="text-muted text-[11px]">
                {formatRange(item.start, item.end, present)}
              </p>
            </div>
            <div className="relative h-7">
              <div
                className="trajectory-bar bg-moss absolute top-1/2 h-3 -translate-y-1/2 overflow-hidden rounded-full"
                style={{
                  left: `${left}%`,
                  width: `${Math.max(right - left, 1.5)}%`,
                  animationDelay: `${index * 80}ms`,
                }}
              >
                {item.end === null && (
                  <span className="bg-signal absolute inset-y-0 right-0 w-1.5 rounded-full" />
                )}
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-line scroll-mt-8 border-t">
      <div className="mx-auto grid w-full max-w-[80rem] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-24">
        <div className="lg:col-span-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight lg:text-3xl">
            {title}
          </h2>
        </div>
        <div className="lg:col-span-8 lg:col-start-5">{children}</div>
      </div>
    </section>
  );
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  const experience = t.raw("Experience.items") as ExperienceItem[];
  const pillars = t.raw("About.pillars") as Pillar[];
  const projects = t.raw("Projects.items") as ProjectItem[];
  const skillGroups = t.raw("Skills.groups") as SkillGroup[];
  const certifications = t.raw("Education.certifications") as string[];
  const aboutBody = t.raw("About.body") as string[];

  const email = t("Contact.email");
  const year = new Date().getFullYear();

  return (
    <>
      <header
        id="inicio"
        className="mx-auto w-full max-w-[80rem] scroll-mt-8 px-5 pt-10 pb-14 sm:px-8 lg:px-12 lg:pt-14 lg:pb-20"
      >
        <div className="text-muted flex flex-wrap items-baseline justify-between gap-3 text-xs">
          <p>{t("Hero.location")}</p>
          <p className="flex items-center gap-2">
            <span className="bg-signal h-1.5 w-1.5 rounded-full" />
            {t("Hero.current")}
          </p>
        </div>

        <h1 className="font-display mt-10 text-[clamp(3rem,13vw,12rem)] leading-[0.82] font-bold tracking-[-0.045em] lg:mt-16">
          <span className="rise block">André</span>
          <span
            className="rise block pl-[6vw] lg:pl-[10vw]"
            style={{ animationDelay: "90ms" }}
          >
            Gonçalves
          </span>
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-12 lg:mt-14">
          <div
            className="rise order-2 sm:order-none sm:col-span-5 lg:col-span-3"
            style={{ animationDelay: "160ms" }}
          >
            <div className="bg-line/40 relative aspect-[4/3] w-full overflow-hidden sm:aspect-[4/5]">
              <Image
                src="/andre-goncalves.jpg"
                alt={t("Hero.portraitAlt")}
                fill
                priority
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 100vw"
                className="object-cover object-[50%_28%] grayscale"
              />
            </div>
          </div>

          <div className="order-1 sm:order-none sm:col-span-7 lg:col-span-6 lg:col-start-5">
            <p
              className="rise max-w-md text-lg leading-snug font-medium sm:text-xl"
              style={{ animationDelay: "200ms" }}
            >
              {t("Hero.role")}
            </p>
            <p
              className="rise text-muted mt-4 max-w-xl text-base leading-relaxed"
              style={{ animationDelay: "260ms" }}
            >
              {t("Hero.intro")}
            </p>
            <div
              className="rise mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm"
              style={{ animationDelay: "320ms" }}
            >
              <a
                href={`mailto:${email}`}
                className="decoration-signal hover:decoration-ink underline decoration-2 underline-offset-4"
              >
                {t("Hero.contact")}
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="decoration-line hover:decoration-ink underline decoration-2 underline-offset-4"
              >
                {t("Contact.linkedin")}
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="decoration-line hover:decoration-ink underline decoration-2 underline-offset-4"
              >
                {t("Contact.github")}
              </a>
              <a
                href={PORTFOLIO}
                target="_blank"
                rel="noreferrer"
                className="decoration-line hover:decoration-ink underline decoration-2 underline-offset-4"
              >
                {t("Contact.portfolio")}
              </a>
            </div>
          </div>
        </div>
      </header>

      <section aria-labelledby="trajetoria" className="border-line border-t">
        <div className="mx-auto grid w-full max-w-[80rem] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-16">
          <div className="lg:col-span-3">
            <h2
              id="trajetoria"
              className="font-display text-2xl font-semibold tracking-tight"
            >
              {t("Hero.trajectory")}
            </h2>
            <p className="text-muted mt-2 max-w-[18rem] text-sm leading-relaxed">
              {t("Hero.trajectoryNote")}
            </p>
          </div>
          <div className="lg:col-span-8 lg:col-start-5">
            <Trajectory
              items={experience}
              present={t("Hero.present")}
              todayLabel={t("Hero.today")}
            />
          </div>
        </div>
      </section>

      <Section id="sobre" title={t("About.title")}>
        <p className="font-display text-2xl leading-snug tracking-tight sm:text-3xl">
          {t("About.lead")}
        </p>
        <div className="text-muted mt-6 space-y-4 text-base leading-relaxed">
          {aboutBody.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="border-line border-t pt-4">
              <h3 className="font-medium">{pillar.title}</h3>
              <p className="text-muted mt-2 text-sm leading-relaxed">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="experiencia" title={t("Experience.title")}>
        {experience.map((item) => (
          <article
            key={item.org}
            className="border-line border-t py-8 first:border-t-0 first:pt-0 last:pb-0"
          >
            <div className="grid gap-5 sm:grid-cols-[1fr_1.6fr]">
              <div>
                <h3 className="font-display text-xl font-semibold">
                  {item.org}
                </h3>
                <p className="text-muted mt-1 text-sm">{item.fullName}</p>
                <p className="text-muted mt-2 text-xs">
                  {formatRange(item.start, item.end, t("Hero.present"))},{" "}
                  {item.location}
                </p>
              </div>
              <div className="space-y-5">
                {item.roles.map((role) => (
                  <div key={role.title}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="font-medium">{role.title}</h4>
                      <span className="text-muted text-xs">{role.period}</span>
                    </div>
                    <p className="text-muted mt-2 text-sm leading-relaxed">
                      {role.description}
                    </p>
                  </div>
                ))}
                <p className="text-muted text-xs">{item.tags.join(", ")}</p>
              </div>
            </div>
          </article>
        ))}
      </Section>

      <Section id="projetos" title={t("Projects.title")}>
        <p className="text-muted mb-8 max-w-xl text-base leading-relaxed">
          {t("Projects.intro")}
        </p>
        {projects.map((project) => (
          <article
            key={project.name}
            className="border-line border-t py-8 first:border-t-0 first:pt-0 last:pb-0"
          >
            <div className="grid gap-4 sm:grid-cols-[1fr_1.6fr]">
              <h3 className="font-display text-2xl leading-tight font-semibold">
                {project.name}
              </h3>
              <div>
                <p className="text-muted text-sm leading-relaxed">
                  {project.description}
                </p>
                <p className="text-muted mt-3 text-xs">
                  {project.tags.join(", ")}
                </p>
              </div>
            </div>
          </article>
        ))}
      </Section>

      <Section id="competencias" title={t("Skills.title")}>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-medium">{group.title}</h3>
              <p className="text-muted mt-2 text-sm leading-relaxed">
                {group.items.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="formacao" title={t("Education.title")}>
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-semibold">
              {t("Education.degree")}
            </h3>
            <p className="text-muted mt-1 text-sm">{t("Education.school")}</p>
            <p className="text-muted mt-2 text-xs">{t("Education.period")}</p>
          </div>
          <div>
            <h3 className="font-medium">
              {t("Education.certificationsTitle")}
            </h3>
            <ul className="text-muted mt-3 space-y-2 text-sm">
              {certifications.map((certification) => (
                <li
                  key={certification}
                  className="border-line border-t pt-2 first:border-t-0 first:pt-0"
                >
                  {certification}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="contato" title={t("Contact.title")}>
        <p className="font-display max-w-xl text-2xl leading-snug tracking-tight sm:text-3xl">
          {t("Contact.lead")}
        </p>
        <a
          href={`mailto:${email}`}
          className="font-display decoration-signal hover:decoration-ink mt-8 inline-block text-2xl font-semibold break-words underline decoration-4 underline-offset-[6px] sm:text-4xl"
        >
          {email}
        </a>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="decoration-line hover:decoration-ink underline decoration-2 underline-offset-4"
          >
            {t("Contact.linkedin")}
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="decoration-line hover:decoration-ink underline decoration-2 underline-offset-4"
          >
            {t("Contact.github")}
          </a>
          <a
            href={PORTFOLIO}
            target="_blank"
            rel="noreferrer"
            className="decoration-line hover:decoration-ink underline decoration-2 underline-offset-4"
          >
            {t("Contact.portfolio")}
          </a>
          <span className="text-muted">{t("Contact.location")}</span>
        </div>
      </Section>

      <footer className="border-line border-t">
        <div className="text-muted mx-auto flex w-full max-w-[80rem] flex-wrap items-center justify-between gap-4 px-5 py-8 text-xs sm:px-8 lg:px-12">
          <p>© {year} André Gonçalves</p>
          <a href="#inicio" className="hover:text-ink print:hidden">
            {t("Footer.top")}
          </a>
        </div>
      </footer>
    </>
  );
}
