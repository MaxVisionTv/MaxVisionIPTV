import Ribbon from "./Ribbon";
import WhatsAppButton from "./WhatsAppButton";

export default function Closing({ title = "Send a photo of your wall. We'll do the rest.", message }) {
  return (
    <section className="p-3 sm:p-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[radial-gradient(90%_120%_at_80%_0%,#2b2d34_0%,#111216_45%,#050506_100%)] text-white sm:rounded-[3rem]">
        <Ribbon path={[-0.62, -0.2, 0.12, 0.6]} narrowPath={[-0.7, -0.6, 0.06, 0.5]} scale={1.25} className="-z-10" />
        <div className="wrap flex min-h-[31rem] flex-col items-start pb-56 pt-20 lg:min-h-[36rem] lg:pt-24">
          <h2 className="h-page max-w-4xl">{title}</h2>
          <WhatsAppButton message={message} className="btn-gold mt-10">Message us on WhatsApp</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
