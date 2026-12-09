"use client";

import { Printer } from "lucide-react";

export function PrintResume() {
  return (
    <button type="button" className="button" onClick={() => window.print()}>
      <Printer size={18} aria-hidden="true" /> Print / Save PDF
    </button>
  );
}
