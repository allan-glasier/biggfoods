"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/animations/FadeIn";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      if (response.ok) {
        setSubmitted(true);
        form.reset();
      }
    } catch {
      // Fallback: open mailto
      const name = formData.get("name") as string;
      const email = formData.get("email") as string;
      const message = formData.get("message") as string;
      window.location.href = `mailto:info@biggfoods.ca?subject=Message from ${name}&body=${encodeURIComponent(
        `From: ${name} (${email})\n\n${message}`
      )}`;
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <FadeIn>
        <Card hover={false} className="flex flex-col items-center py-12 text-center">
          <CheckCircle size={48} className="text-amber mb-4" />
          <h3 className="font-display text-2xl text-amber">Message Sent!</h3>
          <p className="mt-2 text-charcoal-400">
            Thanks for reaching out. Big G will get back to you soon.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 text-sm text-amber underline"
          >
            Send another message
          </button>
        </Card>
      </FadeIn>
    );
  }

  return (
    <FadeIn className="w-full">
      <Card hover={false} className="h-full">
        <h3 className="font-display text-xl text-amber mb-6">
          Send a Message
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Web3Forms access key - replace with real key */}
          <input
            type="hidden"
            name="access_key"
            value="YOUR_WEB3FORMS_KEY"
          />
          <input type="hidden" name="subject" value="New message from biggfoods.ca" />
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-medium text-charcoal-300"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full rounded-lg border border-charcoal-700 bg-charcoal-800 px-4 py-3 text-charcoal-100 placeholder-charcoal-500 transition-colors focus:border-amber focus:outline-none"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-charcoal-300"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full rounded-lg border border-charcoal-700 bg-charcoal-800 px-4 py-3 text-charcoal-100 placeholder-charcoal-500 transition-colors focus:border-amber focus:outline-none"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-1 block text-sm font-medium text-charcoal-300"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full resize-none rounded-lg border border-charcoal-700 bg-charcoal-800 px-4 py-3 text-charcoal-100 placeholder-charcoal-500 transition-colors focus:border-amber focus:outline-none"
              placeholder="What's on your mind?"
            />
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full gap-2">
            {sending ? "Sending..." : "Send Message"}
            <Send size={18} />
          </Button>
        </form>
      </Card>
    </FadeIn>
  );
}
