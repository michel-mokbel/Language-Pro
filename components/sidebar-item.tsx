"use client";
import { Link, usePathname } from "@/i18n/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";

type Props = {
  label: string;
  iconSrc?: string;
  icon?: React.ReactNode;
  href: string;
};

export const SidebarItem = ({ label, iconSrc, icon, href }: Props) => {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Button
      variant={active ? "sidebarOutline" : "sidebar"}
      className="justify-start h-[52px]"
      asChild
    >
      <Link href={href}>
        {icon ? (
          <span className="mr-5 rtl:ml-5 rtl:mr-0 flex shrink-0 [&>svg]:size-8">
            {icon}
          </span>
        ) : iconSrc ? (
          <Image
            src={iconSrc}
            alt={label}
            className="mr-5 rtl:ml-5 rtl:mr-0"
            height={32}
            width={32}
          />
        ) : null}
        {label}
      </Link>
    </Button>
  );
};
