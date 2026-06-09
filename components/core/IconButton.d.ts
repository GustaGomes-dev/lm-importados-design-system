import * as React from 'react';

export interface IconButtonProps {
  children?: React.ReactNode;
  /** @default "ghost" */
  variant?: 'ghost' | 'outline' | 'gold' | 'surface';
  /** Diameter in px. @default 44 (mobile tap target) */
  size?: number;
  /** Accessible label (required for icon-only buttons). */
  label?: string;
  /** Count bubble (e.g. cart items). */
  badge?: number | string | null;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

/**
 * Circular icon button for header utilities (search, cart, wishlist),
 * carousel arrows and back-to-top. Pass a Lucide `<i data-lucide>` as child.
 */
export function IconButton(props: IconButtonProps): JSX.Element;
