import * as React from 'react';

export interface QtyStepperProps {
  /** Controlled value. If omitted, the component manages its own state. */
  value?: number;
  onChange?: (next: number) => void;
  /** @default 1 */
  min?: number;
  /** @default 99 */
  max?: number;
  /** @default "md" */
  size?: 'sm' | 'md';
  style?: React.CSSProperties;
}

/**
 * Pill quantity stepper for the cart and product page. Clamps to min/max.
 */
export function QtyStepper(props: QtyStepperProps): JSX.Element;
