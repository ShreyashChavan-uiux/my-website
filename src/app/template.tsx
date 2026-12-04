"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface TemplateProps {
  children: React.ReactNode;
}

export default function Template({ children }: TemplateProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 220);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      className={`transition-page opacity-100 ${
        isAnimating ? 'opacity-0 translate-y-4' : 'translate-y-0'
      }`}
    >
      {children}
    </div>
  );
}