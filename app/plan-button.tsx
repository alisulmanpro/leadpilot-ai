"use client";

import { useId, useRef } from "react";

export function PlanButton({ name, price, featured }: { name: string; price: number; featured: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  return <>
    <button className={featured ? "button" : "button button-outline"} type="button" onClick={() => dialog.current?.showModal()}>Choose {name}</button>
    <dialog ref={dialog} className="plan-dialog" aria-labelledby={headingId}>
      <p className="eyebrow">Sample plan</p><h3 id={headingId}>{name} · ${price}/month</h3>
      <p>This plan is for illustration only. This portfolio demo doesn’t take payments or create accounts.</p>
      <form method="dialog"><button className="button" type="submit">Close</button></form>
    </dialog>
  </>;
}
