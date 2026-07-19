"use client";

import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export function AnimatedCounter({ value, suffix = "", label }: AnimatedCounterProps) {
  const { count, ref } = useAnimatedCounter(value);

  return (
    <div className="text-center">
      <span
        ref={ref}
        className="block text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
      >
        {count}
        {suffix}
      </span>
      <span className="mt-2 block text-sm text-muted">{label}</span>
    </div>
  );
}
