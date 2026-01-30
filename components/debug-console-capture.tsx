"use client";

import { useEffect } from "react";

const INGEST =
  "http://127.0.0.1:7246/ingest/264bff47-9df1-48c7-84c5-ceefc0f06a99";

function sendLog(level: "error" | "warn", args: unknown[], hypothesisId: string) {
  try {
    const message =
      typeof args[0] === "string" ? args[0] : JSON.stringify(args[0]);
    const stack =
      args[0] instanceof Error ? args[0].stack : undefined;
    const data: Record<string, unknown> = {
      level,
      message,
      argsCount: args.length,
      timestamp: Date.now(),
    };
    if (stack) data.stack = stack.substring(0, 800);
    if (args.length > 1) data.extra = String(args[1]);
    fetch(INGEST, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "console-capture",
        message: `console.${level}: ${message.substring(0, 120)}`,
        data,
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "run1",
        hypothesisId,
      }),
    }).catch(() => {});
  } catch (_) {}
}

export function DebugConsoleCapture() {
  useEffect(() => {
    const origError = console.error;
    const origWarn = console.warn;
    console.error = function (...args: unknown[]) {
      sendLog("error", args, "H1");
      origError.apply(console, args);
    };
    console.warn = function (...args: unknown[]) {
      sendLog("warn", args, "H2");
      origWarn.apply(console, args);
    };
    return () => {
      console.error = origError;
      console.warn = origWarn;
    };
  }, []);
  return null;
}
