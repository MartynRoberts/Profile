import ExternalLink from "./UI/ExternalLink";
import Input from "./UI/Input";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "../utils/analytics";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  // "idle" | "loading" | "success" | "error"
  const confirmationRef = useRef(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (status === "success") confirmationRef.current.focus();
  }, [status]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;
    setStatus("loading");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setStatus("error");
        return;
      }
      form.reset();
      trackEvent("Contact Form Submitted", { result: "success" });
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  }

  return (
    <section id="contact">
      <h2>Get in touch</h2>
      <div className="contact-grid">
        <div>
          <p>
            Have an opportunity you'd like to discuss? Feel free to drop me a
            message or connect with me on LinkedIn.
          </p>
          <div className="actions">
            <ExternalLink
              href="https://www.linkedin.com/in/moroberts/"
              rel="me"
            >
              LinkedIn
            </ExternalLink>
            <ExternalLink href="https://github.com/MartynRoberts" rel="me">
              GitHub
            </ExternalLink>
          </div>
        </div>
        <div>
          <p role="status" className="sr-only">
            {status === "loading" && "Sending message."}
          </p>
          {status === "success" ? (
            <div className="contact-success">
              <h3 ref={confirmationRef} tabIndex={-1}>
                Message sent successfully
              </h3>
              <p>Thanks — I’ll get back to you soon.</p>
              <button type="button" onClick={() => setStatus("idle")}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} aria-busy={status === "loading"}>
              <Input type="text" id="name" label="Name" autoComplete="name" />
              <Input
                type="email"
                id="email"
                label="Email"
                autoComplete="email"
              />
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required />
              <button type="submit" disabled={status === "loading"}>
                {status === "loading" ? <span>Sending…</span> : "Send message"}
              </button>
              <p role="alert">
                {status === "error" &&
                  "Something went wrong. Please try again."}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
