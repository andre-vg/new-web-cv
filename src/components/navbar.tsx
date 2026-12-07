"use client";

import {
  Briefcase,
  Folder,
  Home,
  Languages,
  Mail,
  SunMoon,
  User,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "~/i18n/navigation";
import { Dock, DockIcon, DockItem, DockLabel } from "./ui/dock";

export function Navbar() {
  const t = useTranslations("Navbar");
  const a11y = useTranslations("A11y");
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const otherLocale = locale === "pt" ? "en" : "pt";

  const items = [
    { title: t("Home"), href: "#inicio", icon: Home },
    { title: t("About"), href: "#sobre", icon: User },
    { title: t("Experience"), href: "#experiencia", icon: Briefcase },
    { title: t("Projects"), href: "#projetos", icon: Folder },
    { title: t("Contact"), href: "#contato", icon: Mail },
  ];

  const itemClassName =
    "aspect-square cursor-pointer rounded-full text-ink transition-colors hover:bg-ink/10";

  return (
    <nav
      aria-label={a11y("nav")}
      className="fixed inset-x-0 bottom-3 z-50 flex justify-center px-1 print:hidden"
    >
      <Dock className="gap-1 px-1 min-[360px]:gap-2 min-[360px]:px-2 sm:gap-4 sm:px-4">
        {items.map(({ title, href, icon: Icon }) => (
          <DockItem
            key={href}
            href={href}
            label={title}
            className={itemClassName}
          >
            <DockLabel>{title}</DockLabel>
            <DockIcon>
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </DockIcon>
          </DockItem>
        ))}

        <DockItem
          label={t("Theme")}
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className={itemClassName}
        >
          <DockLabel>{t("Theme")}</DockLabel>
          <DockIcon>
            <SunMoon className="h-5 w-5" strokeWidth={1.75} />
          </DockIcon>
        </DockItem>

        <DockItem
          label={t("SwitchLanguage")}
          onClick={() => router.replace(pathname, { locale: otherLocale })}
          className={itemClassName}
        >
          <DockLabel>{t("Language")}</DockLabel>
          <DockIcon>
            <Languages className="h-5 w-5" strokeWidth={1.75} />
          </DockIcon>
        </DockItem>
      </Dock>
    </nav>
  );
}
