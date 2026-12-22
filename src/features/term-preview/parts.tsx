import type { ReactNode } from "react";
import styles from "./preview.module.css";
export { default as exampleStyles } from "./examples.module.css";
export { default as additionalStyles } from "./additional-examples.module.css";

export const blue = "var(--color-cobalt)";
export const pale = "var(--color-selected)";
export const line = "var(--color-cloud)";
export const ink = "var(--color-ink)";
export const muted = "var(--color-slate)";
export const paper = "var(--color-paper)";
export const red = "var(--color-destructive)";

export function Box({ x, y, w, h, fill = paper, stroke, r = 8 }: {
  x: number; y: number; w: number; h: number; fill?: string; stroke?: string; r?: number;
}) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} />;
}

export function Label({ x, y, children, color = ink, center, strong }: {
  x: number; y: number; children: ReactNode; color?: string; center?: boolean; strong?: boolean;
}) {
  return (
    <text x={x} y={y} fill={color} fontWeight={strong ? 700 : 500}
      fontSize={strong ? 13 : 12} textAnchor={center ? "middle" : "start"}>
      {children}
    </text>
  );
}

export function Action({ x, y, children, w = 64, secondary }: {
  x: number; y: number; children: ReactNode; w?: number; secondary?: boolean;
}) {
  return (
    <>
      <Box x={x} y={y} w={w} h={28} fill={secondary ? pale : blue} />
      <Label x={x + w / 2} y={y + 18} center color={secondary ? blue : paper}>{children}</Label>
    </>
  );
}

export function Lines({ y, short }: { y: number; short?: boolean }) {
  return (
    <>
      <Box x={40} y={y} w={32} h={32} fill={pale} />
      <Box x={80} y={y + 4} w={short ? 88 : 132} h={8} fill={line} />
      <Box x={80} y={y + 20} w={short ? 156 : 84} h={6} fill={line} />
    </>
  );
}

export function SwitchScene({ before, after }: { before: ReactNode; after: ReactNode }) {
  return (
    <>
      <g className={styles.before}>{before}</g>
      <g className={styles.after}>{after}</g>
    </>
  );
}
