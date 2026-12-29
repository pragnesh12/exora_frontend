import { SPARK_PATH } from "@/components/brand/spark";
import { cn } from "@/lib/utils";

const line = { stroke: "var(--color-gold)", strokeWidth: 2.5, fill: "none" };
const ivory = "var(--color-ivory)";
const gold = "var(--color-gold)";

function Mark({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <path
      d={SPARK_PATH}
      fill={gold}
      transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`}
    />
  );
}

/** Two message bubbles, the second one confirmed. */
function Book() {
  return (
    <>
      <path d="M70 150h120a18 18 0 0 1 18 18v44a18 18 0 0 1-18 18H100l-26 22v-22h-4a18 18 0 0 1-18-18v-44a18 18 0 0 1 18-18z" fill={ivory} />
      <path d="M76 178h104M76 200h70" stroke="var(--color-gold-deep)" strokeWidth="5" strokeLinecap="round" />
      <path d="M130 278h100a18 18 0 0 1 18 18v36a18 18 0 0 1-18 18h-2v20l-24-20h-74a18 18 0 0 1-18-18v-36a18 18 0 0 1 18-18z" {...line} />
      <path d="M160 314l14 14 28-30" {...line} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <Mark x={222} y={128} size={34} />
    </>
  );
}

/** A shot list with moments ticked off. */
function Plan() {
  return (
    <>
      <rect x="66" y="132" width="168" height="238" rx="10" fill={ivory} />
      <rect x="76" y="142" width="148" height="218" rx="5" fill="none" stroke={gold} />
      {[182, 224, 266, 308].map((y, index) => (
        <g key={y}>
          <circle cx="102" cy={y} r="9" fill={index < 3 ? gold : "none"} stroke="var(--color-gold-deep)" strokeWidth="2" />
          <path d={`M124 ${y}h${[74, 56, 80, 48][index]}`} stroke="var(--color-navy)" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      <path d="M206 352l54-92 16 10-54 92-19 9z" fill={gold} />
    </>
  );
}

/** A vertical frame closing in on the rings. */
function Shoot() {
  return (
    <>
      <rect x="86" y="118" width="128" height="250" rx="20" {...line} strokeWidth={3.5} />
      <path d="M104 158v-18h18M196 158v-18h-18M104 328v18h18M196 328v18h-18" stroke={ivory} strokeWidth="3" fill="none" />
      <circle cx="136" cy="238" r="23" {...line} strokeWidth={6} />
      <circle cx="166" cy="238" r="23" {...line} strokeWidth={6} />
      <Mark x={166} y={204} size={26} />
      <circle cx="150" cy="310" r="13" fill={ivory} />
      <circle cx="150" cy="310" r="18" stroke={ivory} strokeWidth="2" fill="none" />
      <path d="M46 200v88M58 220v48M242 220v48M254 200v88" {...line} strokeOpacity={0.6} />
    </>
  );
}

/** A finished reel, ready to play and share. */
function Receive() {
  return (
    <>
      <rect x="58" y="172" width="104" height="184" rx="12" {...line} transform="rotate(-11 110 264)" />
      <rect x="138" y="172" width="104" height="184" rx="12" {...line} transform="rotate(11 190 264)" />
      <rect x="92" y="146" width="116" height="206" rx="14" fill={ivory} />
      <path d="M134 224v52l44-26z" fill="var(--color-gold-deep)" />
      <path d="M108 326h84" stroke={gold} strokeWidth="5" strokeLinecap="round" />
      <Mark x={208} y={142} size={44} />
    </>
  );
}

const art = { book: Book, plan: Plan, shoot: Shoot, receive: Receive };
export type StepId = keyof typeof art;

/** Line drawings for each step, inside a shared arch. Decorative only. */
export function StepArt({ id, className }: { id: StepId; className?: string }) {
  const Drawing = art[id];
  return (
    <svg viewBox="0 0 300 420" aria-hidden="true" className={cn("w-full", className)}>
      <path d="M4 416V176C4 104 88 92 150 6 212 92 296 104 296 176V416Z" fill="var(--color-navy)" />
      <path d="M14 406V178C14 112 92 98 150 22 208 98 286 112 286 178V406Z" fill="none" stroke={gold} strokeOpacity="0.7" />
      <Drawing />
    </svg>
  );
}
