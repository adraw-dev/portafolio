"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      location.href = `mailto:${email}`;
    }
  };
  return (
    <button className="btn" onClick={copy} aria-live="polite">
      <Icon name={copied ? "check-circle-linear" : "copy-linear"} size={18} />
      {copied ? done : label}
    </button>
  );
}
