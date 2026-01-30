import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

const navigation = createNavigation(routing);

export const redirect = navigation.redirect;
export const Link = navigation.Link;
export const useRouter = navigation.useRouter;
export const usePathname = navigation.usePathname;
