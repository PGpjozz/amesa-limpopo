"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") || "");

    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", email }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setError(json.error || "Could not subscribe.");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Network error.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-2 sm:flex-row">
      <Input
        name="email"
        type="email"
        required
        placeholder="Your email"
        className="bg-white/95"
        aria-label="Email for AMESA Limpopo newsletter"
      />
      <Button type="submit" variant="primary" disabled={status === "loading"}>
        {status === "loading" ? "..." : "Subscribe"}
      </Button>
      {status === "success" ? (
        <p className="text-sm text-green-200 sm:basis-full">Subscribed. Thank you.</p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-red-200 sm:basis-full">{error}</p>
      ) : null}
    </form>
  );
}
