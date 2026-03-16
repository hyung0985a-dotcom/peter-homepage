import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  containerClass?: string;
}

export function Section({ children, className, id, containerClass }: SectionProps) {
  return (
    <section 
      id={id} 
      className={cn("py-20 md:py-32 flex items-center justify-center w-full", className)}
    >
      <div className={cn("w-full max-w-4xl mx-auto px-6 md:px-8", containerClass)}>
        {children}
      </div>
    </section>
  );
}
