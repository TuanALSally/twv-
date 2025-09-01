
"use client";

import Link from "next/link";
import "./animated-cta-button.css";

export function AnimatedCTAButton() {
  return (
    <Link href="/#packages" className="cta-button-container">
      <div className="text-rotator">
        <span className="text-item">Design My Dream Trip</span>
        <span className="text-item">Design My Dream Trip</span>
      </div>
    </Link>
  );
}
