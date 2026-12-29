import {
  Check,
  Copy,
  Download,
  Share2,
  Mail,
  MessageCircle,
} from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { services, contact } from "./content";

export default function Brief({ initialService }: { initialService?: number }) {
  const [picked, setPicked] = useState<number[]>(
    initialService === undefined ? [] : [initialService],
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [ready, setReady] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [shareable, setShareable] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const output = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setShareable(typeof navigator.share === "function");
  }, []);
  useEffect(() => {
    const title = heading.current;
    const dialog = title?.closest("dialog");
    if (dialog?.open) {
      dialog.scrollTop = 0;
      title?.focus({ preventScroll: true });
    }
  }, [ready]);
  const brief = [
    "Project enquiry for Qbit Digitals",
    "",
    "Name: " + name.trim(),
    "Email: " + email.trim(),
    "Services: " +
      (picked.length
        ? picked.map((i) => services[i].name).join(", ")
        : "Open to suggestions"),
    "",
    details.trim(),
  ].join("\n");
  const encoded = encodeURIComponent(brief);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setFeedback("Brief copied. Paste it into your message to Qbit Digitals.");
    } catch {
      output.current?.focus();
      output.current?.select();
      setFeedback("Select Copy on your device to copy the highlighted text.");
    }
  };

  return (
    <div className="brief pad">
      <div className="eyebrow">
        <i className="bits" aria-hidden="true" />
        Qbit Digitals
      </div>
      <h2 id="modal-title" ref={heading} tabIndex={-1}>
        {ready ? "Your project brief" : "Start a project"}
        <span>.</span>
      </h2>
      {ready ? (
        <div className="review">
          <p>
            Review your brief, then share it with Qbit Digitals. Nothing has
            been sent yet.
          </p>
          <textarea
            aria-label="Project brief"
            ref={output}
            readOnly
            value={brief}
            rows={8}
          />
          <div className="actions">
            {contact.email && (
              <a
                className="primary"
                href={
                  "mailto:" +
                  contact.email +
                  "?subject=Project%20enquiry&body=" +
                  encoded
                }
              >
                <Mail size={18} />
                Open email
              </a>
            )}
            {contact.whatsapp && (
              <a
                className="primary"
                target="_blank"
                rel="noreferrer"
                href={"https://wa.me/" + contact.whatsapp + "?text=" + encoded}
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            )}
            {!contact.email && !contact.whatsapp && shareable && (
              <button
                className="primary"
                onClick={async () => {
                  try {
                    await navigator.share({
                      title: "Project brief",
                      text: brief,
                    });
                  } catch (e) {
                    if ((e as Error).name !== "AbortError")
                      setFeedback(
                        "Sharing is unavailable here. Copy or download your brief instead.",
                      );
                  }
                }}
              >
                <Share2 size={17} />
                Share
              </button>
            )}
            <button
              className={
                contact.whatsapp || contact.email || shareable
                  ? "secondary"
                  : "primary"
              }
              onClick={copy}
            >
              <Copy size={17} />
              Copy brief
            </button>
            <a
              download="Qbit-project-brief.txt"
              className="secondary"
              href={"data:text/plain;charset=utf-8," + encoded}
            >
              <Download size={17} />
              Download
            </a>
          </div>
          <p className="feedback" aria-live="polite">
            {feedback}
          </p>
          <button
            className="text-link"
            onClick={() => {
              setReady(false);
              setFeedback("");
            }}
          >
            Edit details
          </button>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (details.trim() && name.trim()) setReady(true);
          }}
        >
          <fieldset>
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
          <button type="submit" className="primary">
            Review brief
          </button>
          <p className="privacy">
            Your details stay on this device until you share the brief.
          </p>
        </form>
      )}
    </div>
  );
}
