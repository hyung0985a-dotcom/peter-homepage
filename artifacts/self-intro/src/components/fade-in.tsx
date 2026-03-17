import { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}

const delayClass: Record<number, string> = {
  0: "delay-0",
  0.1: "[animation-delay:100ms]",
  0.2: "[animation-delay:200ms]",
  0.3: "[animation-delay:300ms]",
  0.4: "[animation-delay:400ms]",
  0.5: "[animation-delay:500ms]",
};

const directionStyle: Record<string, string> = {
  up:    "animate-[fadeSlideUp_0.65s_ease-out_both]",
  down:  "animate-[fadeSlideDown_0.65s_ease-out_both]",
  left:  "animate-[fadeSlideLeft_0.65s_ease-out_both]",
  right: "animate-[fadeSlideRight_0.65s_ease-out_both]",
  none:  "animate-[fadeIn_0.65s_ease-out_both]",
};

export function FadeIn({ children, delay = 0, direction = "up", className = "" }: FadeInProps) {
  const animClass = directionStyle[direction] ?? directionStyle.up;
  const delayStyle = delay > 0 ? { animationDelay: `${delay * 1000}ms` } : undefined;

  return (
    <div
      style={delayStyle}
      className={`${animClass} ${className}`}
    >
      {children}
    </div>
  );
}
