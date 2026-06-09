import * as React from 'react';

export interface RatingProps {
  /** Score 0–5; supports fractional fills (e.g. 4.5). @default 5 */
  value?: number;
  /** Review count shown as "(N)". Omit to hide. */
  count?: number | null;
  /** Star size in px. @default 16 */
  size?: number;
  /** Show the numeric score before the count. */
  showScore?: boolean;
  style?: React.CSSProperties;
}

/**
 * Gold star rating row with fractional fills, optional numeric score and
 * review count — sits beside the buy button as social proof.
 */
export function Rating(props: RatingProps): JSX.Element;
