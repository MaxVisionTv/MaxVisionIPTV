"use client";

import AdminIcon from "./AdminIcon";
import { primary } from "./ui";

// Opens the search box that lives in Shell.jsx.
export default function SearchButton() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("admin:search"))} className={`${primary} !min-h-12 !px-5 text-lg`}>
      <AdminIcon name="search" /> Find anything
    </button>
  );
}
