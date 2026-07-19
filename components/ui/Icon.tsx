import { HugeiconsIcon } from "@hugeicons/react";
import type { ComponentProps } from "react";

type IconData = ComponentProps<typeof HugeiconsIcon>["icon"];

/**
 * Icon — enforces the DS iconography spec:
 * Hugeicons Stroke Rounded, 1.5px stroke, currentColor, 16px default.
 */
export function Icon({
  icon,
  size = 16,
  className,
  strokeWidth = 1.5,
}: {
  icon: IconData;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      strokeWidth={strokeWidth}
      color="currentColor"
      className={className}
    />
  );
}
