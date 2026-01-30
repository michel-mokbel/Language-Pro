"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { routing } from "@/i18n/routing";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const switchLocale = (newLocale: string) => {
    startTransition(() => {
      router.replace(pathname as string, { locale: newLocale });
    });
  };

  return (
    <div className="flex items-center gap-1 rtl:flex-row-reverse">
      {routing.locales.map((loc) => (
        <Button
          key={loc}
          variant={locale === loc ? "default" : "ghost"}
          size="sm"
          onClick={() => switchLocale(loc)}
          disabled={isPending}
          className="min-w-[2rem]"
        >
          {loc.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}
