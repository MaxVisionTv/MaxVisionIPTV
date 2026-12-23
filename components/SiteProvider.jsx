"use client";

import { createContext, useContext } from "react";

const SiteContext = createContext(null);

// Business details, logo and menu, for the parts of the site that run in the browser.
export default function SiteProvider({ value, children }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
