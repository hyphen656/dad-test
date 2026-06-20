"use client";

import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";

export function Reserve() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes("@")) setSubmitted(true);
  };

  return (
    <ScrollReveal
      id="reserve"
      style={{
        padding: "var(--sec-pad-y) 48px",
        background: "var(--graphite)",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "100px", background: "linear-gradient(to bottom, var(--graphite-deep), transparent)", pointerEvents: "none" }} />
      <div style={{ maxWidth: "620px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div
          style={{
            fontFamily: "var(--font-label)",
            fontSize: "12px",
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "var(--eyebrow-accent)",
          }}
        >
          Limited first release
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 400,
            fontSize: "var(--h-reserve)",
            lineHeight: 1.04,
            color: "var(--light)",
            margin: "16px 0 14px",
          }}
        >
          Reserve your Visto.
        </h2>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            lineHeight: 1.6,
            color: "var(--ink-2)",
            margin: "0 auto 30px",
            maxWidth: "440px",
          }}
        >
          Eight years from idea to object. Join the list for allocation, pricing,
          and launch — no spam, one email when it ships.
        </p>

        {submitted ? (
          <div
            style={{
              fontFamily: "var(--font-label)",
              fontSize: "13px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--silver)",
              border: "1px solid var(--border-metal)",
              borderRadius: "var(--radius-md)",
              padding: "18px 24px",
              display: "inline-block",
            }}
          >
            You&apos;re on the list — {email}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "flex-end",
              justifyContent: "center",
              maxWidth: "460px",
              margin: "0 auto",
            }}
          >
            <div style={{ flex: 1, textAlign: "left" }}>
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <Button variant="ember" type="submit" size="md">
              Join waitlist
            </Button>
          </form>
        )}
      </div>
    </ScrollReveal>
  );
}
