"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
}

export default function Button({
  children,
  href = "#",
  variant = "primary",
  className = "",
  onClick,
  target,
  rel,
}: ButtonProps) {
  const baseStyles =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300";

  const variants = {
    primary:
      "bg-[#123B5D] text-white hover:bg-[#0D2D46] hover:-translate-y-0.5",
    secondary:
      "border border-[#D8E1E6] bg-white/70 text-[#123B5D] hover:bg-white hover:-translate-y-0.5",
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}

      <ArrowUpRight
        size={17}
        strokeWidth={1.8}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}