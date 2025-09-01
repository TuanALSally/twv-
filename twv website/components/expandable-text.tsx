"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ExpandableTextProps {
  text: string;
  charLimit?: number;
}

export function ExpandableText({ text, charLimit = 200 }: ExpandableTextProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (text.length <= charLimit) {
    return <p className="mt-6 text-lg text-muted-foreground">{text}</p>;
  }

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div>
      <p className="mt-6 text-lg text-muted-foreground">
        {isExpanded ? text : `${text.substring(0, charLimit)}...`}
      </p>
      <Button variant="link" onClick={toggleExpansion} className="px-0 text-primary">
        {isExpanded ? "Show Less" : "Show More"}
      </Button>
    </div>
  );
}
