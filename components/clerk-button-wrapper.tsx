"use client";

import * as React from "react";

const CLERK_PROP_NAMES = new Set([
  "afterSignInUrl",
  "afterSignUpUrl",
  "afterSignOutUrl",
  "mode",
  "forceRedirectUrl",
  "redirectUrl",
  "signInUrl",
  "signUpUrl",
]);

function isClerkProp(key: string): boolean {
  if (CLERK_PROP_NAMES.has(key)) return true;
  const lower = key.toLowerCase();
  return (
    (lower.includes("sign") && (lower.includes("url") || lower.includes("mode"))) ||
    lower.includes("redirecturl") ||
    (key.startsWith("after") && lower.includes("url"))
  );
}

/**
 * Wraps content that is used as the direct child of Clerk's SignInButton/SignUpButton.
 * Absorbs Clerk props (afterSignInUrl, etc.) so they never reach the DOM and trigger React warnings.
 */
export function ClerkButtonWrapper({
  children,
  ...rest
}: React.HTMLAttributes<HTMLSpanElement>) {
  const safeProps: Record<string, unknown> = {};
  for (const key of Object.keys(rest)) {
    if (!isClerkProp(key)) safeProps[key] = (rest as Record<string, unknown>)[key];
  }
  return <span {...safeProps}>{children}</span>;
}
