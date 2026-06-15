"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function PilotForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/pilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          name: formData.get("name"),
          organization: formData.get("organization"),
          message: formData.get("message"),
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "Something went wrong.");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-sage bg-sage-light p-8 text-center">
        <p className="font-serif text-xl text-forest">
          Thanks — we&apos;ll be in touch.
        </p>
        <p className="mt-2 text-sm text-forest-soft">
          We typically respond within a business day to set up a free
          benchmark.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" type="text" autoComplete="name" />
        <Field
          label="Organization"
          name="organization"
          type="text"
          autoComplete="organization"
        />
      </div>
      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-forest">
          What are you evaluating?{" "}
          <span className="text-forest-soft">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="e.g. a chest X-ray pneumonia model we're considering"
          className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-forest placeholder:text-forest-soft/60 focus:border-sage focus:outline-none"
        />
      </div>

      {status === "error" && <p className="text-sm text-red-700">{errorMessage}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-full bg-sage px-8 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-sage-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Request a Pilot"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-forest">
        {label}{" "}
        {required ? null : <span className="text-forest-soft">(optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-forest placeholder:text-forest-soft/60 focus:border-sage focus:outline-none"
      />
    </div>
  );
}
