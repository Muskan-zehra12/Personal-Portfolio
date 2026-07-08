"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { owner } from "@/data/portfolio";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard?.writeText(owner.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button type="button" className="button button-secondary mt-2" onClick={copyEmail}>
      <Copy size={16} />
      {copied ? "Copied" : "Copy Email"}
    </button>
  );
}
