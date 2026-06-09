import * as React from 'react';

export interface PriceTagProps {
  /** Promotional / current price in BRL (number, e.g. 189.9). */
  price: number;
  /** Original "regular" price — rendered struck-through with a % off. */
  compareAt?: number | null;
  /** Pix cash price — rendered in teal below. */
  pixPrice?: number | null;
  /** Number of interest-free installments (shows "ou Nx de R$…"). */
  installments?: number | null;
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

/**
 * BRL price lockup implementing the brand pricing ladder:
 * regular (anchor, struck) → promo (now) → Pix price → installments.
 * Formats with pt-BR locale automatically.
 */
export function PriceTag(props: PriceTagProps): JSX.Element;
