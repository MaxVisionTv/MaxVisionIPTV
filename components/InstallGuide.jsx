"use client";

import Image from "next/image";
import { useState } from "react";
import Gold from "./Gold";
import Icon from "./Icon";

const gold = "gold-text";
const card = "rounded-3xl bg-white/80 ring-1 ring-inset ring-[#eadbc4] shadow-[0_24px_50px_-34px_rgb(90_60_20/0.55)]";

// Last word of a step title is shown in gold.
function GoldTitle({ text }) {
  const i = text.lastIndexOf(" ");
  if (i === -1) return <span className={gold}>{text}</span>;
  return (
    <>
      {text.slice(0, i)} <span className={gold}>{text.slice(i + 1)}</span>
    </>
  );
}

export default function InstallGuide({ content }) {
  const devices = content.items;
  const [deviceId, setDeviceId] = useState(devices[0].id);
  const [stepIndex, setStepIndex] = useState(0);
  const device = devices.find((d) => d.id === deviceId);
  const step = device.steps[stepIndex];
  const last = device.steps.length - 1;

  function pickDevice(id) {
    setDeviceId(id);
    setStepIndex(0);
  }

  return (
    <>
      <section id="choose-device" data-edit="devices" className="wrap scroll-mt-28 pb-12 lg:pb-16">
        <div className="text-center">
          <h2 className="h-section fade-up flex items-center justify-center gap-4 font-bold">
            <span aria-hidden="true" className="hidden h-px w-14 bg-linear-to-r from-transparent to-[#d9a44c] sm:block" />
            <span><Gold value={content.heading} /></span>
            <span aria-hidden="true" className="hidden h-px w-14 bg-linear-to-l from-transparent to-[#d9a44c] sm:block" />
          </h2>
          <p className="fade-up mt-2 text-lg text-ink-soft" style={{ "--i": 1 }}>{content.text}</p>
        </div>

        <div role="group" aria-label="Choose your device" className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {devices.map((d, i) => {
            const active = d.id === deviceId;
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={active}
                onClick={() => pickDevice(d.id)}
                style={{ "--i": i }}
                className="fade-up group relative flex cursor-pointer flex-col items-center gap-3 rounded-2xl bg-white/80 px-3 pb-4 pt-5 font-semibold shadow-[0_18px_36px_-28px_rgb(90_60_20/0.55)] ring-1 ring-inset ring-[#eadbc4] transition duration-200 hover:-translate-y-1 hover:ring-[#d9a44c] active:scale-95 aria-pressed:bg-linear-to-b aria-pressed:from-[#fff3d9] aria-pressed:to-[#fbe3b1] dark:aria-pressed:from-[#3d2a12] dark:aria-pressed:to-[#4d3514] aria-pressed:ring-2 aria-pressed:ring-[#d9a44c]"
              >
                <span className="grid h-20 w-full place-items-center">
                  <Image src={d.photo.src} width={d.photo.w} height={d.photo.h} alt="" sizes="160px" className="max-h-20 w-auto max-w-[85%] object-contain drop-shadow-[0_10px_10px_rgb(40_25_10/0.3)] transition-transform duration-200 group-hover:scale-110" />
                </span>
                <span className="text-base sm:text-lg">{d.label}</span>
                {/* Small pointer under the selected card. */}
                <span aria-hidden="true" className="absolute -bottom-2 left-1/2 hidden size-4 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#d9a44c] bg-[#fbe3b1] group-aria-pressed:block" />
              </button>
            );
          })}
        </div>
      </section>

      <section id="steps" className="wrap scroll-mt-28 pb-12 lg:pb-16">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.4fr]">
          {/* Left: the device and its list of steps. */}
          <div key={device.id} className={`${card} fade-up p-6 sm:p-7`}>
            <div className="flex items-start gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#fbe7bd] text-[#a86f1f]">
                <Icon name={device.icon} className="size-8" />
              </span>
              <div>
                <h3 className="text-2xl font-bold tracking-tight">{device.label} Setup</h3>
                <p className="mt-1 text-lg text-ink-soft">{device.summary}</p>
              </div>
            </div>

            <ol className="mt-6 space-y-2">
              {device.steps.map((s, i) => {
                const active = i === stepIndex;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      aria-current={active ? "step" : undefined}
                      onClick={() => setStepIndex(i)}
                      className="flex w-full cursor-pointer items-center gap-4 rounded-xl px-3 py-3 text-left text-lg font-semibold transition-colors hover:bg-[#fff3dc] aria-[current=step]:bg-linear-to-r aria-[current=step]:from-[#fde7bd] aria-[current=step]:to-[#fff3dc] dark:aria-[current=step]:from-[#4a3314] dark:aria-[current=step]:to-[#2c1d0d] aria-[current=step]:ring-1 aria-[current=step]:ring-inset aria-[current=step]:ring-[#f0dcb8]"
                    >
                      <span className={`grid size-9 shrink-0 place-items-center rounded-full text-base font-bold ring-1 ring-inset ${active ? "bg-linear-to-br from-[#d39a3f] to-[#a86f1f] text-white ring-transparent" : "bg-white ring-[#e3d3b8]"}`}>
                        {i + 1}
                      </span>
                      {s.title}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right: the chosen step. */}
          <div className={`${card} flex flex-col p-6 sm:p-8`}>
            <div key={`${device.id}-${stepIndex}`} className="fade-up grid flex-1 items-center gap-8 md:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="inline-flex rounded-full bg-[#f9ecd4] px-4 py-1 text-base font-semibold">Step {stepIndex + 1} of {device.steps.length}</p>
                <h3 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl"><GoldTitle text={step.title} /></h3>
                <p className="mt-3 text-lg text-ink-soft">{step.lead}</p>
                <ol className="mt-5 space-y-3">
                  {step.points.map((p, i) => (
                    <li key={p} className="flex items-start gap-3 text-lg">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-[#fbe7bd] text-sm font-bold text-[#8a5a12]">{i + 1}</span>
                      {p}
                    </li>
                  ))}
                </ol>
              </div>

              {step.image ? (
                <Image src={step.image.src} width={step.image.w} height={step.image.h} alt={step.image.alt} sizes="(min-width: 768px) 40vw, 90vw" className="float h-auto w-full drop-shadow-[0_20px_24px_rgb(60_40_15/0.3)]" />
              ) : (
              /* No picture for this step yet: show the device instead. */
              <div aria-hidden="true" className="grid h-40 place-items-center sm:h-48 md:aspect-[4/3] md:h-auto">
                <Image src={device.photo.src} width={device.photo.w} height={device.photo.h} alt="" sizes="360px" className="float max-h-full w-auto max-w-full object-contain drop-shadow-[0_20px_20px_rgb(60_40_15/0.3)]" />
              </div>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStepIndex((n) => n - 1)}
                disabled={stepIndex === 0}
                className="inline-flex min-h-12 cursor-pointer items-center rounded-full bg-white px-6 text-lg font-semibold ring-1 ring-inset ring-[#e3d3b8] transition hover:ring-[#b27a1f] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setStepIndex((n) => n + 1)}
                disabled={stepIndex === last}
                className="inline-flex min-h-12 cursor-pointer items-center rounded-full bg-linear-to-r from-gold to-gold-lit px-7 text-lg font-semibold shadow-[0_14px_24px_-12px_rgb(168_111_31/0.7)] transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next Step
              </button>
            </div>
          </div>
        </div>

        {device.tip && <div id="tip" key={`${device.id}-tip`} className="fade-up mt-5 flex scroll-mt-28 flex-col gap-3 rounded-2xl bg-[#fff3dc] p-5 ring-1 ring-inset ring-[#f0dcb8] sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-3 text-lg">
            <Icon name="info" className="mt-0.5 size-6 shrink-0 text-[#a86f1f]" />
            <span><strong>Tip:</strong> {device.tip}</span>
          </p>
        </div>}
      </section>
    </>
  );
}
