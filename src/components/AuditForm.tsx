"use client";

import { useState, type FormEvent } from "react";

export default function AuditForm() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    let website = String(data.get("website") || "").trim();
    if (website && !/^https?:\/\//i.test(website)) {
      website = `https://${website}`;
    }

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          company: data.get("company"),
          website,
          email: data.get("email"),
          frustration: data.get("frustration") || undefined,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        success?: boolean;
      };
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Something went wrong.");
      }
      setDone(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="audit-form-status">
        <p className="text-paragraph u-extra-bold u-mb-1">
          Got it. We&apos;ll send your audit within 24 hours.
        </p>
        <p className="text-paragraph u-text-gray u-mb-0">
          Watch your inbox. If the review points to a system problem after the
          form, we&apos;ll invite you to an Operations Walkthrough.
        </p>
      </div>
    );
  }

  return (
    <form className="audit-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" type="text" required autoComplete="name" />
      </label>
      <label>
        Company
        <input name="company" type="text" required autoComplete="organization" />
      </label>
      <label>
        Website
        <input
          name="website"
          type="text"
          required
          placeholder="https://yoursite.com"
          autoComplete="url"
        />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        What&apos;s frustrating you about the site or the process after a lead
        comes in?
        <textarea name="frustration" />
      </label>
      <button type="submit" className="btn w-button" disabled={submitting}>
        {submitting ? "Sending…" : "Request free audit"}
      </button>
      {error ? (
        <p className="text-paragraph u-mb-0" style={{ color: "#a4293e" }}>
          {error}
        </p>
      ) : null}
    </form>
  );
}
