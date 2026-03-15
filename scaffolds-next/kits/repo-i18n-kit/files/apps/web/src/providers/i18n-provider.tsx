"use client";

import * as React from "react";

export function I18nProvider({ children }: { children: React.ReactNode }) {
  return <div className="i18n-provider">{children}</div>;
}
