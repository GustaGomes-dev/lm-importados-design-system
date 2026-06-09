import * as React from 'react';

export interface BadgeProps {
  children?: React.ReactNode;
  /**
   * `selo` = gold "100% Original" authenticity badge (signature);
   * `sale` = discount; `new`/`soft` = subtle gold outline; `bestseller`; `stock` = green availability.
   * @default "selo"
   */
  variant?: 'selo' | 'sale' | 'new' | 'soft' | 'bestseller' | 'stock';
  style?: React.CSSProperties;
}

/**
 * Compact marketing / status pill. The `selo` variant is the brand's
 * "100% Original" authenticity stamp pinned to product photos.
 */
export function Badge(props: BadgeProps): JSX.Element;
