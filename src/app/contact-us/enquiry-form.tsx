"use client";

import { useActionState, useEffect, useLayoutEffect, useRef, useState } from "react";
import { sendEnquiry, type EnquiryState } from "./actions";

const inputs = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "company", label: "Company", type: "text", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
] as const;

type Name = keyof NonNullable<EnquiryState["errors"]>;

/** A new key gives an empty form again after an enquiry has been sent. */
export function EnquiryForm() {
  const [round, setRound] = useState(0);
  return <Enquiry key={round} onReset={() => setRound((r) => r + 1)} />;
}

function Enquiry({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const sent = state.status === "sent";
  // Fields changed since the last answer from the server. Their old error no longer applies.
  const [edited, setEdited] = useState<{ since: EnquiryState; names: string[] }>({ since: state, names: [] });
  const onInput = (event: React.InputEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;
    if (edited.since !== state) setEdited({ since: state, names: [name] });
    else if (!edited.names.includes(name)) setEdited({ since: state, names: [...edited.names, name] });
  };

  // Take the visitor to what needs attention: the first field to correct, or the confirmation.
  useEffect(() => {
    if (sent) thanks.current?.focus();
    else if (state.errors) form.current?.querySelector<HTMLElement>("[aria-invalid]")?.focus();
  }, [sent, state]);

  // Next.js keeps a page's state when the visitor leaves it. Drafts are worth keeping, an old thank-you is not.
  const reset = useRef<(() => void) | null>(null);
  useEffect(() => {
    reset.current = sent ? onReset : null;
  }, [sent, onReset]);
  useLayoutEffect(() => () => reset.current?.(), []);

  if (sent) {
    return (
      <div className="flex h-full flex-col items-start justify-center text-sienna/60">
        <h2 ref={thanks} tabIndex={-1} className="rise text-4xl text-ink outline-none sm:text-5xl">
          <span>Enquiry sent</span>
        </h2>
        <div className="stitches mt-7 w-full" style={{ "--wait": "0.3s" } as React.CSSProperties} />
        <div className="fade-up" style={{ "--wait": "0.6s" } as React.CSSProperties}>
          <p className="mt-7 text-lg text-muted">Thank you. Our business development team will reply by email.</p>
          <button type="button" onClick={onReset} className="btn-outline mt-8 cursor-pointer">Send another enquiry</button>
        </div>
      </div>
    );
  }

  const problem = (name: Name) => (edited.since === state && edited.names.includes(name) ? undefined : state.errors?.[name]);
  const error = (name: Name) =>
    problem(name) && <p id={`${name}-error`} className="mt-2 text-[#a11212]">{problem(name)}</p>;
  const describe = (name: Name, hint?: string) => {
    const invalid = Boolean(problem(name));
    return {
      "aria-invalid": invalid || undefined,
      "aria-describedby": [hint, invalid && `${name}-error`].filter(Boolean).join(" ") || undefined,
    };
  };

  return (
    <form ref={form} action={action} onInput={onInput} noValidate className="grid h-full gap-x-10 gap-y-8 sm:grid-cols-2 sm:grid-rows-[auto_auto_auto_1fr_auto]">
      <div className="sm:col-span-2 sm:mb-2">
        <h2 className="text-4xl sm:text-[2.75rem]">Send an enquiry</h2>
        <p className="mt-3 text-muted">Please fill in every field.</p>
      </div>
      {inputs.map(({ name, label, ...rest }) => (
        <div key={name} className="field">
          <label htmlFor={name} className="font-medium">{label}</label>
          {/* The blank placeholder lets the stylesheet tell a filled field from an empty one. */}
          <div className="field-seam">
            <input id={name} name={name} required placeholder=" " defaultValue={state.values?.[name]} {...rest} {...describe(name)} />
          </div>
          {error(name)}
        </div>
      ))}
      <div className="field flex flex-col sm:col-span-2">
        <label htmlFor="message" className="font-medium">What would you like made?</label>
        <p id="message-hint" className="text-muted">Garment type, fabric, quantity and delivery date all help.</p>
        <div className="field-seam grow">
          <textarea id="message" name="message" rows={4} required placeholder=" " defaultValue={state.values?.message} {...describe("message", "message-hint")} />
        </div>
        {error("message")}
      </div>
      <div hidden>
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className={`btn min-w-44 max-sm:w-full ${pending ? "btn-sewing" : ""}`}>
          {pending ? "Sending…" : "Send enquiry"}
        </button>
        <p role="alert" className="mt-4 text-[#a11212] empty:hidden">{state.message}</p>
      </div>
    </form>
  );
}
