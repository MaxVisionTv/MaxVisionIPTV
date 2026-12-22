import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { installDevices } from "@/lib/installation";

// The same devices as the installation guide, so the two always agree.
export default function Devices() {
  return (
    <section className="wrap pb-16 lg:pb-24">
      <div className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-[#f9ecd4] px-4 py-1.5 font-semibold"><Icon name="stick" className="size-5 text-[#a86f1f]" />Devices</p>
        <h2 className="h-section mt-4 font-bold">Watch on any device. <span className="text-[#bd8420]">Anywhere.</span></h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-ink-soft">One subscription works on all your devices. We help you install and get started.</p>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {installDevices.map((d) => (
          <li key={d.id} className="rise">
            <Link href="/installation" className="group flex h-full flex-col items-center rounded-3xl bg-white/85 p-5 text-center shadow-[0_24px_50px_-34px_rgb(90_60_20/0.55)] ring-1 ring-inset ring-[#eadbc4] transition duration-300 hover:-translate-y-1 hover:ring-[#d9a44c]">
              <span className="grid h-28 w-full place-items-center">
                <Image src={d.photo} alt="" sizes="200px" className="max-h-28 w-auto max-w-[80%] object-contain drop-shadow-[0_12px_12px_rgb(40_25_10/0.3)] transition-transform duration-300 group-hover:scale-110" />
              </span>
              <h3 className="mt-3 text-xl font-bold tracking-tight">{d.label}</h3>
              <p className="mt-1 text-base text-ink-soft">{d.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
