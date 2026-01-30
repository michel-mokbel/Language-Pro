"use client";
import Image from "next/image";
import { Loader } from "lucide-react";
import {
  ClerkLoaded,
  ClerkLoading,
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";
import { useTranslations, useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import { ClerkButtonWrapper } from "@/components/clerk-button-wrapper";
import { LanguageSwitcher } from "@/components/language-switcher";

export const HomepageHeader = () => {
  const t = useTranslations("home");
  const locale = useLocale();
  const learnUrl = `/${locale}/learn`;
  return (
    <header className="z-10 w-full h-20 px-4 border-b-2 border-slate-200 rtl:px-4">
      <div className="flex items-center justify-between h-full mx-auto lg:max-w-screen-lg rtl:flex-row-reverse">
        <div className="flex items-center pt-8 pl-4 pb-7 gap-x-3 rtl:pl-0 rtl:pr-4 rtl:gap-x-0 rtl:gap-x-reverse">
          <Image src="/logo.webp" height={40} width={40} alt="Language Pro" />
          <h1 className="text-2xl font-extrabold tracking-widest text-green-600">
            Language Pro
          </h1>
        </div>
        <div className="flex items-center gap-3 rtl:flex-row-reverse">
          <LanguageSwitcher />
          <ClerkLoading>
            <Loader className="w-5 h-5 text-muted-foreground animate-spin" />
          </ClerkLoading>
          <ClerkLoaded>
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
            <SignedOut>
              <SignInButton
                mode="modal"
                fallbackRedirectUrl={learnUrl}
              >
                <ClerkButtonWrapper>
                  <Button size="lg" variant="ghost">
                    {t("login")}
                  </Button>
                </ClerkButtonWrapper>
              </SignInButton>
            </SignedOut>
          </ClerkLoaded>
        </div>
      </div>
    </header>
  );
};
