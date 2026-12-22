import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "h-[clamp(1.4rem,6.6vw,2rem)] sm:h-9" }) {
  return (
    <Link href="/" className="inline-block shrink-0 rounded-md" aria-label="Max Vision home">
      <Image src="/logo-light.png" alt="" width={977} height={122} sizes="280px" loading="eager" className={`w-auto ${className}`} />
    </Link>
  );
}
