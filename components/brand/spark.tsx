import { cn } from "@/lib/utils";

/** The four-point gold spark, drawn in a 24 by 24 box. */
export const SPARK_PATH =
  "M12 0Q13.4 10.6 24 12Q13.4 13.4 12 24Q10.6 13.4 0 12Q10.6 10.6 12 0Z";

export function Spark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-4 shrink-0 fill-current", className)}
    >
      <path d={SPARK_PATH} />
    </svg>
  );
}
