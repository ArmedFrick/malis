import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  variant?: "full" | "emblem";
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
};

const SOURCES = {
  full: { dark: "/brand/malis-logo-transparent.png", light: "/brand/malis-logo-light.png", w: 446, h: 318 },
  emblem: { dark: "/brand/malis-emblem.png", light: "/brand/malis-emblem-light.png", w: 147, h: 147 },
};

export function Logo({ variant = "full", tone = "dark", className, priority }: Props) {
  const s = SOURCES[variant];
  return (
    <Image
      src={s[tone]}
      alt="Malis Restaurant"
      width={s.w}
      height={s.h}
      priority={priority}
      className={cn("h-auto select-none", className)}
    />
  );
}
