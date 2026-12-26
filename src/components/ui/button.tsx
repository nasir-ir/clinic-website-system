import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "text";
  size?: "sm" | "md" | "lg";
  className?: string;
  showArrow?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
};

const variantClasses = {
  primary: "button-primary",
  secondary: "button-secondary",
  outline: "button-outline",
  text: "button-text",
};

const sizeClasses = {
  sm: "button-sm",
  md: "button-md",
  lg: "button-lg",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  showArrow = false,
  type = "button",
  onClick,
}: ButtonProps) {
  const classes = cn(
    "button-base",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowUpRight size={16} strokeWidth={1.7} />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
