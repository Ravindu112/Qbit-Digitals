import { Check, Send } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { services, contact } from "./content";

function submissionError(status: number, message: unknown) {
  if (status === 429) return "Too many requests. Please try again in a few minutes.";
  if (status >= 500) return "The email service is temporarily unavailable.";
  if (typeof message === "string" && /web server|HTML files/i.test(message)) {
    return "FormSubmit couldn’t verify the page address. Please open the website over HTTP or HTTPS.";
  }
  if (typeof message === "string" && message.trim()) {
    return "FormSubmit declined the message. " + message.trim().slice(0, 250);
  }
  return `The email service returned an unexpected response (HTTP ${status}).`;
}

export default function Brief({ initialService }: { initialService?: number }) {
  const [picked, setPicked] = useState<number[]>(
    initialService === undefined ? [] : [initialService],
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [step, setStep] = useState<"edit" | "sending" | "sent" | "pending">("edit");
  const [error, setError] = useState("");
  const sending = step === "sending";
  const sent = step === "sent";
  const pending = step === "pending";
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = heading.current;
    const dialog = title?.closest("dialog");
    if (dialog?.open) {
      dialog.scrollTop = 0;
      title?.focus({ preventScroll: true });
    }
  }, [sent, pending]);

  const send = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step !== "edit" || !name.trim() || !details.trim()) return;
    setError("");
    setStep("sending");
    const selectedServices = picked.length
      ? picked.map((i) => services[i].name).join(", ")
      : "Open to suggestions";
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new URLSearchParams({
          _url: window.location.origin + window.location.pathname,
          _subject: "New project enquiry for Qbit Digitals",
          _template: "table",
          name: name.trim(),
          email: email.trim(),
          services: selectedServices,
          message: details.trim(),
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && (result?.success === true || result?.success === "true")) {
        setStep("sent");
        return;
      }
      const message = result?.message;
      if (
        response.ok &&
        typeof message === "string" &&
        /needs? activation|activate (?:this |the |your )?form|activation (?:email|link)/i.test(message)
      ) {
        setStep("pending");
        return;
      }
      setError(submissionError(response.status, message));
      setStep("edit");
    } catch (cause) {
      setStep("edit");
      setError(
        cause instanceof Error && cause.name === "TimeoutError"
          ? "The email service took too long to respond. Delivery is unconfirmed."
          : "We couldn’t reach the email service. Check your connection and try again.",
      );
    }
  };

  return (
    <div className="brief pad">
      <div className="eyebrow">
        <i className="bits" aria-hidden="true" />
        Qbit Digitals
      </div>
      <h2 id="modal-title" ref={heading} tabIndex={-1}>
        {sent ? "Message sent" : pending ? "Delivery pending" : "Start a project"}
        <span>.</span>
      </h2>
      {sent ? (
        <p>Thanks for getting in touch. We’ll reply to {email.trim()}.</p>
      ) : pending ? (
        <p>
          FormSubmit is holding your message until Qbit Digitals confirms the
          activation email sent to {contact.email}. You don’t need to send it again.
        </p>
      ) : (
        <form onSubmit={send} aria-busy={sending}>
          <fieldset disabled={sending}>
            <legend>
              What do you need? <small>Select any that apply</small>
            </legend>
            <div className="choose">
              {services.map((service, i) => (
                <button
                  type="button"
                  key={service.short}
                  aria-pressed={picked.includes(i)}
                  onClick={() =>
                    setPicked(
                      picked.includes(i)
                        ? picked.filter((id) => i !== id)
                        : [...picked, i],
                    )
                  }
                >
                  {picked.includes(i) && <Check size={15} />}
                  {service.short}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="form-grid">
            <label>
              Your name
              <input
                autoComplete="name"
                readOnly={sending}
                required
                maxLength={80}
                value={name}
                placeholder="Full name"
                onChange={(e) => {
                  e.currentTarget.setCustomValidity(
                    e.target.value.trim() ? "" : "Please add your name.",
                  );
                  setName(e.target.value);
                }}
              />
            </label>
            <label>
              Email address
              <input
                autoComplete="email"
                readOnly={sending}
                type="email"
                required
                maxLength={140}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </label>
          </div>
          <label>
            Tell us about your project
            <textarea
              rows={4}
              readOnly={sending}
              maxLength={1200}
              value={details}
              required
              placeholder="What are you working on? Include any goals or deadlines."
              onChange={(e) => {
                e.currentTarget.setCustomValidity(
                  e.target.value.trim()
                    ? ""
                    : "Add a few details about your project.",
                );
                setDetails(e.target.value);
              }}
            />
          </label>
          {error && (
            <p role="alert">
              {error} You can also email us at{" "}
              <a href={"mailto:" + contact.email}>{contact.email}</a>.
            </p>
          )}
          <button type="submit" className="primary" disabled={sending}>
            <Send size={17} />
            {sending ? "Sending…" : error ? "Try again" : "Send"}
          </button>
          <p className="privacy">
            FormSubmit forwards your message to {contact.email}.
          </p>
        </form>
      )}
    </div>
  );
}
