"use client";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export const Promo = () => {
  const t = useTranslations("promo");
  return (
    <aside className="border-2 rounded-xl p-4 space-y-4">
      <div className="space-y-2">
        <div className="flex items-center gap-x-2 rtl:flex-row-reverse">
          <Image src="/unlimited.svg" alt="Pro" height={26} width={26} />
          <h3 className="font-bold text-lg">{t("upgradeToPro")}</h3>
        </div>
        <p className="text-muted-foreground">{t("getUnlimited")}</p>
      </div>
      <Button variant="super" className="w-full" size="lg">
        <Link href="/shop">{t("upgradeToday")}</Link>
      </Button>
    </aside>
  );
};
