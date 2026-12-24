"use client";

import { useEffect, useId, useRef, useState } from "react";
import { iconNames } from "@/lib/content/icons";
import { PAGE_LINKS } from "@/lib/content/schema";
import AdminIcon from "./AdminIcon";
import Dialog from "./Dialog";
import Dropdown from "./Dropdown";
import ImageField from "./ImageField";
import { copyItem, emptyItem, move, quiet, small, thumb, tile } from "./ui";

const capital = (s) => s[0].toUpperCase() + s.slice(1);
const HALF = new Set(["number", "icon", "choice", "digits", "email"]);
const isHalf = (f) => HALF.has(f.type) || (f.type === "text" && f.max <= 60);

function Switch({ checked, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className="group relative h-7 w-12 shrink-0 rounded-full before:absolute before:-inset-2.5 bg-[#cfc2ad] transition aria-checked:bg-linear-to-r aria-checked:from-[#c98f2f] aria-checked:to-[#e3aa45]">
      <span className="absolute left-1 top-1 size-5 rounded-full bg-white shadow transition-transform duration-300 ease-glide group-aria-checked:translate-x-5" />
    </button>
  );
}

// The number doubles as a menu for moving the item, which also works on phones and with a keyboard.
function Position({ index, count, onMove, what }) {
  return (
    <Dropdown
      compact
      aria-label={`Position of ${what}`} title="Change position"
      options={Array.from({ length: count }, (_, i) => ({ value: i, label: i + 1 }))} value={index} disabled={count < 2} onChange={(to) => onMove(index, to)}
      className="h-9 w-13 rounded-lg bg-[#fbe7bd] px-1.5 font-bold tabular-nums text-[#7a4d0c] ring-1 ring-inset ring-[#ecd19b] transition enabled:hover:ring-[#b27a1f] aria-expanded:ring-2 aria-expanded:ring-[#b27a1f]"
    />
  );
}

// Drag and drop for a list, by its grip.
function useDrag(onMove) {
  const [drag, setDrag] = useState(null);
  const [over, setOver] = useState(null);
  const end = () => {
    setDrag(null);
    setOver(null);
  };
  return {
    row: (i) => ({
      onDragOver: (e) => {
        if (drag === null) return;
        e.preventDefault();
        e.stopPropagation();
        if (over !== i) setOver(i);
      },
      onDrop: (e) => {
        if (drag === null) return;
        e.preventDefault();
        e.stopPropagation();
        if (drag !== i) onMove(drag, i);
        end();
      },
      "data-over": (drag !== null && over === i && drag !== i) || undefined,
      "data-dragging": drag === i || undefined,
    }),
    grip: (i) => ({
      draggable: true,
      onDragStart: (e) => {
        e.stopPropagation();
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", "");
        const row = e.currentTarget.closest("[data-row]");
        if (row) e.dataTransfer.setDragImage(row, 20, 20);
        setDrag(i);
      },
      onDragEnd: end,
    }),
  };
}
const dragging = "transition data-dragging:opacity-40 data-over:ring-2 data-over:ring-[#d9a44c]";
const Grip = (props) => <span {...props} title="Drag to move" className="hidden cursor-grab p-1 text-[#a8957c] hover:text-ink active:cursor-grabbing sm:block"><AdminIcon name="grip" /></span>;

function OrderField({ field, value, onChange }) {
  const reorder = (from, to) => onChange(move(value, from, to));
  const drag = useDrag(reorder);
  return (
    <ul className="space-y-2">
      <li className="flex min-h-14 items-center gap-3 rounded-2xl bg-[#f3ebdd] px-4 text-ink-soft"><AdminIcon name="lock" /> Top of the page <span className="ml-auto text-[0.9375rem]">Always first</span></li>
      {value.map((o, i) => (
        <li key={o.id} data-row="" {...drag.row(i)} className={`${dragging} flex min-h-14 items-center gap-2 rounded-2xl bg-white px-3 ring-1 ring-inset ring-line`}>
          <Grip {...drag.grip(i)} />
          <Position index={i} count={value.length} onMove={reorder} what={field.options[o.id]} />
          <span className={`min-w-0 flex-1 px-1 font-semibold ${o.show ? "" : "text-ink-soft line-through"}`}>{field.options[o.id]}</span>
          <span className="hidden text-[0.9375rem] text-ink-soft sm:block">{o.show ? "Shown" : "Hidden"}</span>
          <Switch checked={o.show} label={`Show ${field.options[o.id]}`} onChange={(show) => onChange(value.map((x, k) => (k === i ? { ...x, show } : x)))} />
        </li>
      ))}
    </ul>
  );
}

// The name of a list with its Add button on the right, above the items.
function ListHead({ field, count, onAdd }) {
  const full = count >= field.limit;
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="font-semibold">{field.label}</p>
        {field.hint && <p className="text-[0.9375rem] text-ink-soft">{field.hint}</p>}
        {full && <p className="text-[0.9375rem] text-ink-soft">{field.limit} is the most that fits here.</p>}
      </div>
      {!full && <button type="button" onClick={onAdd} className={`${quiet} shrink-0`}><AdminIcon name="plus" /> Add {field.item}</button>}
    </div>
  );
}

function StringsField({ field, value, onChange, invalid }) {
  const Tag = field.long ? "textarea" : "input";
  const lines = useRef(null);
  const added = useRef(null);
  // Puts the cursor in the line that was just added.
  useEffect(() => {
    if (added.current === null) return;
    lines.current?.querySelectorAll("[data-line]")[added.current]?.focus();
    added.current = null;
  }, [value.length]);
  const add = () => {
    added.current = field.addLast ? value.length : 0;
    onChange(field.addLast ? [...value, ""] : ["", ...value]);
  };
  const set = (i, v) => onChange(value.map((x, k) => (k === i ? v : x)));
  return (
    <div ref={lines} className="space-y-2">
      <ListHead field={field} count={value.length} onAdd={add} />
      {value.map((v, i) => (
        <div key={i} className={`flex items-start gap-2 ${field.long ? "max-sm:flex-wrap max-sm:justify-between max-sm:rounded-2xl max-sm:bg-[#fdf8ee] max-sm:p-2.5" : ""}`}>
          <span className="pt-1"><Position index={i} count={value.length} onMove={(from, to) => onChange(move(value, from, to))} what={`${field.item} ${i + 1}`} /></span>
          <Tag data-line="" className={`input min-w-0 flex-1 ${field.long ? "max-sm:order-last max-sm:!basis-full" : "max-sm:!px-3"}`} aria-label={`${capital(field.item)} ${i + 1}`} aria-invalid={invalid || undefined} maxLength={field.max} value={v} onChange={(e) => set(i, e.target.value)} />
          <button type="button" aria-label={`Remove ${field.item} ${i + 1}`} onClick={() => onChange(value.filter((_, k) => k !== i))} className="mt-1 grid size-9 shrink-0 place-items-center rounded-lg text-ink-soft transition hover:bg-[#fbe4e1] hover:text-[#b3261e]"><AdminIcon name="close" className="size-4.5" /></button>
        </div>
      ))}
    </div>
  );
}

function IconField({ value, onChange, label, id }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button id={id} type="button" onClick={() => setOpen(true)} className="input !flex items-center gap-3 !py-1.5 text-left">
        <span className={`${tile} size-8`}><AdminIcon name={value} /></span>
        <span className="capitalize">{value}</span>
        <span className="ml-auto font-semibold text-[#8a5a12]">Change</span>
      </button>
      {open && (
        <Dialog title={label} about="Pick the drawing that fits best." width="34rem" onClose={() => setOpen(false)}>
          <div className="grid grid-cols-4 gap-2 p-5 max-[359px]:grid-cols-3 sm:grid-cols-6 sm:p-6">
            {iconNames.map((n) => (
              <button key={n} type="button" aria-pressed={n === value} onClick={() => { onChange(n); setOpen(false); }} className="flex flex-col items-center gap-1.5 rounded-2xl bg-white px-1 py-3 text-sm capitalize ring-1 ring-inset ring-line transition hover:ring-[#b27a1f] aria-pressed:bg-[#fbe7bd] aria-pressed:ring-2 aria-pressed:ring-[#d9a44c]">
                <AdminIcon name={n} className="size-7 text-[#8a5a12]" />
                {n}
              </button>
            ))}
          </div>
        </Dialog>
      )}
    </>
  );
}

function HeadingField({ value, onChange, invalid }) {
  const v = value || {};
  const part = (key, label, max) => (
    <label className="flex flex-col justify-end text-[0.9375rem] text-ink-soft">
      {label}
      <input className={`input mt-1 ${key === "gold" ? "!font-semibold !text-[#8a5a12]" : ""}`} aria-invalid={invalid || undefined} maxLength={max} value={v[key] || ""} onChange={(e) => onChange({ ...v, [key]: e.target.value })} />
    </label>
  );
  const glue = v.after && !/^[,.!?:;]/.test(v.after) ? " " : "";
  return (
    <div className="rounded-2xl bg-[#fdf8ee] p-4 ring-1 ring-inset ring-line">
      <p aria-hidden="true" className="mb-4 min-h-8 text-2xl font-bold tracking-tight [overflow-wrap:anywhere]">
        {v.before} {v.gold && <span className="gold-text">{v.gold}</span>}{glue}{v.after}
      </p>
      <div className="grid gap-3 @xl:grid-cols-3">
        {part("before", "Normal words", 80)}
        {part("gold", "Gold words", 60)}
        {part("after", "Words after the gold (optional)", 60)}
      </div>
    </div>
  );
}

function LinkField({ value, onChange, id, invalid }) {
  const known = PAGE_LINKS.some((p) => p.href === value);
  const [custom, setCustom] = useState(Boolean(value) && !known);
  return (
    <div className="grid gap-2">
      <Dropdown
        id={id} aria-invalid={(invalid && !custom) || undefined} placeholder="Pick a page"
        options={[...PAGE_LINKS.map((p) => ({ value: p.href, label: `${p.label} page` })), { value: "custom", label: "Another address" }]}
        value={custom ? "custom" : value}
        onChange={(v) => { const c = v === "custom"; setCustom(c); onChange(c ? "" : v); }}
      />
      {custom && <input className="input" aria-label="Address" aria-invalid={invalid || undefined} value={value} placeholder="https://" onChange={(e) => onChange(e.target.value)} />}
    </div>
  );
}

function ListItem({ field, item, index, count, onMove, onChange, onCopy, onRemove, drag, path, errors, root, startOpen }) {
  const hasErrors = Object.keys(errors).some((k) => k.startsWith(`${path}.`));
  const [open, setOpen] = useState(startOpen);
  const [confirming, setConfirming] = useState(false);
  const row = useRef(null);
  // A just-added item opens by itself; bring it into view when it lands further down.
  useEffect(() => {
    if (startOpen) row.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, []);
  const shown = open || hasErrors;
  const picture = field.fields.find((f) => f.type === "image");
  const icon = field.fields.find((f) => f.type === "icon");
  const name = (field.title && item[field.title]) || `${capital(field.item)} ${index + 1}`;
  const src = picture && item[picture.name]?.src;

  return (
    <li ref={row} data-row="" {...drag.row(index)} className={`${dragging} scroll-mb-28 scroll-mt-36 rounded-2xl bg-white ring-1 ring-inset ${hasErrors ? "ring-2 ring-[#b3261e]" : shown ? "ring-[#d9a44c]" : "ring-line"}`}>
      <div className="flex items-center gap-2 p-2.5 sm:px-3">
        <Grip {...drag.grip(index)} />
        <Position index={index} count={count} onMove={onMove} what={name} />
        <button type="button" aria-expanded={shown} onClick={() => setOpen(!shown)} className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xl px-1.5 text-left">
          {src ? (
            <img src={thumb(src, 120)} alt="" loading="lazy" className="checks size-11 shrink-0 rounded-lg object-contain" />
          ) : icon ? (
            <span className={`${tile} size-10 max-sm:hidden`}><AdminIcon name={item[icon.name]} /></span>
          ) : null}
          <span className="line-clamp-2 min-w-0 flex-1 font-semibold leading-tight [overflow-wrap:anywhere] sm:line-clamp-1">{name}</span>
          <span className="shrink-0 px-1 font-semibold text-[#8a5a12]">{shown ? "Close" : "Edit"}</span>
        </button>
      </div>
      {shown && (
        <div className="border-t border-line px-3 py-4 sm:p-5">
          <FieldGrid fields={field.fields} data={item} path={path} errors={errors} root={root} onChange={onChange} />
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
            {count < field.limit && <button type="button" onClick={onCopy} className={small}><AdminIcon name="copy" className="size-4.5" /> Make a copy</button>}
            {count > field.min && !confirming && <button type="button" onClick={() => setConfirming(true)} className={`${small} hover:!bg-[#fbe4e1] hover:!text-[#b3261e]`}><AdminIcon name="trash" className="size-4.5" /> Delete</button>}
            {confirming && (
              <span className="flex flex-wrap items-center gap-2 rounded-xl bg-[#fbe4e1] py-1.5 pl-3.5 pr-1.5">
                Delete this {field.item}?
                <button type="button" autoFocus onClick={onRemove} className="min-h-9 rounded-lg bg-[#b3261e] px-3 font-semibold text-white">Yes, delete</button>
                <button type="button" onClick={() => setConfirming(false)} className="min-h-9 rounded-lg px-3 font-semibold">Keep it</button>
              </span>
            )}
          </div>
        </div>
      )}
    </li>
  );
}

function ListField({ field, value, onChange, path, errors, root }) {
  const [opened, setOpened] = useState(null);
  const reorder = (from, to) => onChange(move(value, from, to));
  const drag = useDrag(reorder);
  const insert = (item, at) => {
    setOpened(item._k);
    onChange([...value.slice(0, at), item, ...value.slice(at)]);
  };
  return (
    <div>
      <ListHead field={field} count={value.length} onAdd={() => insert(emptyItem(field.fields), field.addLast ? value.length : 0)} />
      <ul className="space-y-2.5">
        {value.map((item, i) => (
          <ListItem
            key={item._k}
            field={field} item={item} index={i} count={value.length} drag={drag} root={root} errors={errors}
            path={`${path}.${i}`}
            startOpen={item._k === opened}
            onMove={reorder}
            onChange={(next) => onChange(value.map((x, k) => (k === i ? next : x)))}
            onCopy={() => insert(copyItem(field.fields, item), i + 1)}
            onRemove={() => onChange(value.filter((_, k) => k !== i))}
          />
        ))}
      </ul>
    </div>
  );
}

function Field({ field: f, value, onChange, path, errors, root }) {
  const id = useId();
  const error = errors[path];
  const plain = { id, className: "input", "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-e` : undefined };
  const typed = (e) => onChange(e.target.value);

  if (f.type === "toggle") {
    return (
      <div className="flex items-center gap-4 rounded-2xl bg-[#fdf8ee] px-4 py-3 ring-1 ring-inset ring-line">
        <span className="min-w-0 flex-1">
          <span className="font-semibold">{f.label}</span>
          {f.hint && <span className="block text-[0.9375rem] text-ink-soft">{f.hint}</span>}
        </span>
        <Switch checked={Boolean(value)} label={f.label} onChange={onChange} />
      </div>
    );
  }

  const inputs = {
    text: () => <input {...plain} maxLength={f.max} value={value ?? ""} onChange={typed} />,
    textarea: () => <textarea {...plain} rows={3} maxLength={f.max} value={value ?? ""} onChange={typed} />,
    digits: () => <input {...plain} inputMode="tel" maxLength={20} value={value ?? ""} onChange={typed} />,
    email: () => <input {...plain} type="email" maxLength={120} value={value ?? ""} onChange={typed} />,
    url: () => <input {...plain} type="url" maxLength={500} placeholder="https://" value={value ?? ""} onChange={typed} />,
    number: () => <input {...plain} type="number" inputMode="decimal" min={f.min} max={f.max} step="any" value={value ?? ""} onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))} />,
    choice: () => {
      const options = (root[f.from] || []).map((o) => o.name).filter(Boolean);
      return <Dropdown {...plain} options={options.map((o) => ({ value: o, label: o }))} value={value} onChange={onChange} />;
    },
    heading: () => <HeadingField value={value} onChange={onChange} invalid={Boolean(error)} />,
    icon: () => <IconField id={id} label={f.label} value={value} onChange={onChange} />,
    link: () => <LinkField id={id} value={value ?? ""} onChange={onChange} invalid={Boolean(error)} />,
    image: () => <ImageField field={f} value={value} onChange={onChange} invalid={Boolean(error)} />,
    strings: () => <StringsField field={f} value={value || []} onChange={onChange} invalid={Boolean(error)} />,
    order: () => <OrderField field={f} value={value || []} onChange={onChange} />,
    list: () => <ListField field={f} value={value || []} onChange={onChange} path={path} errors={errors} root={root} />,
  };
  const single = ["text", "textarea", "digits", "email", "url", "number", "choice", "icon", "link"].includes(f.type);
  const ownHead = f.type === "list" || f.type === "strings";
  const Label = single ? "label" : "p";
  const left = (f.type === "text" || f.type === "textarea") && value?.length > f.max * 0.85 ? f.max - value.length : null;

  return (
    <div role={single ? undefined : "group"} aria-label={single ? undefined : f.label}>
      {!ownHead && (
        <div className="mb-1.5 flex items-baseline justify-between gap-3">
          <Label {...(single && { htmlFor: id })} className="font-semibold">
            {f.label}
            {f.optional && <span className="font-normal text-ink-soft"> (optional)</span>}
          </Label>
          {left !== null && <span className="shrink-0 text-sm tabular-nums text-ink-soft">{left} left</span>}
        </div>
      )}
      {f.hint && !single && f.type !== "image" && !ownHead && <p className="-mt-1 mb-2 text-[0.9375rem] text-ink-soft">{f.hint}</p>}
      {inputs[f.type]()}
      {/* Under the box, so two boxes side by side always start on the same line. */}
      {f.hint && single && <p className="mt-1.5 text-[0.9375rem] text-ink-soft">{f.hint}</p>}
      {error && <p id={`${id}-e`} data-error="" className="mt-1.5 flex items-center gap-1.5 text-[0.9375rem] font-medium text-[#b3261e]"><AdminIcon name="alert" className="size-4.5 shrink-0" />{error}</p>}
    </div>
  );
}

export default function FieldGrid({ fields, data, onChange, path = "", errors, root }) {
  return (
    <div className="@container">
      <div className="grid items-start gap-x-5 gap-y-6 @lg:grid-cols-2">
        {fields.filter((f) => f.type !== "id").map((f) => (
          <div key={f.name} className={isHalf(f) ? "" : "@lg:col-span-2"}>
            <Field field={f} value={data[f.name]} path={path ? `${path}.${f.name}` : f.name} errors={errors} root={root || data} onChange={(v) => onChange({ ...data, [f.name]: v })} />
          </div>
        ))}
      </div>
    </div>
  );
}
