"use client";

import Image from "next/image";
import Link from "next/link";
import { useSite } from "./SiteProvider";

export default function Logo({ className = "h-[clamp(1.4rem,6.6vw,2rem)] sm:h-9" }) {
  const { business, logo } = useSite();
  return (
    <Link href="/" className="inline-block shrink-0 rounded-md" aria-label={`${business.name} home`}>
      <Image src={logo.src} alt="" width={logo.w} height={logo.h} sizes="280px" loading="eager" className={`w-auto ${className}`} />
    </Link>
  );
}
