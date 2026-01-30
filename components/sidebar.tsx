"use client";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ClerkLoading, ClerkLoaded, UserButton } from "@clerk/nextjs";
import { Loader, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { SidebarItem } from "@/components/sidebar-item";
import { LanguageSwitcher } from "@/components/language-switcher";

type Props = {
  className?: string;
};

export const Sidebar = ({ className }: Props) => {
  const t = useTranslations("nav");
  return (
    <div
      className={cn(
        "flex h-full lg:w-[256px] lg:fixed left-0 top-0 px-4 border-r-2 flex-col rtl:left-auto rtl:right-0 rtl:border-r-0 rtl:border-l-2 rtl:pl-0 rtl:pr-4",
        className
      )}
    >
      <Link href="/">
        <div className="pt-8 pl-4 pb-7 flex items-center gap-x-3 rtl:pl-0 rtl:pr-4 rtl:gap-x-0 rtl:gap-x-reverse">
          <Image src="/logo.webp" height={40} width={40} alt="Language Pro" />
          <h1 className="text-2xl font-extrabold text-green-600 tracking-widest">
            Language Pro
          </h1>
        </div>
      </Link>
      <div className="flex flex-col gap-y-2 flex-1">
        <SidebarItem label={t("home")} href="/" icon={<Home />} />
        <SidebarItem label={t("learn")} href="/learn" iconSrc="/learn.svg" />
        <SidebarItem
          label={t("leaderboard")}
          href="/leaderboard"
          iconSrc="/leaderboard.svg"
        />
        <SidebarItem label={t("quests")} href="/quests" iconSrc="/quests.svg" />
        <SidebarItem label={t("shop")} href="/shop" iconSrc="/shop.svg" />
      </div>
      <div className="p-4 flex flex-col gap-3 rtl:flex-row-reverse">
        <LanguageSwitcher />
        <ClerkLoading>
          <Loader className="h-5 w-5 text-muted-foreground animate-spin" />
        </ClerkLoading>
        <ClerkLoaded>
          <UserButton
            afterSignOutUrl="/"
            appearance={{
              elements: { userButtonPopoverCard: { pointerEvents: "initial" } },
            }}
          />
        </ClerkLoaded>
      </div>
    </div>
  );
};
