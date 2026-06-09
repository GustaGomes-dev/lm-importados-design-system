import * as React from 'react';

export interface TagProps {
  children?: React.ReactNode;
  /** @default "outline" */
  tone?: 'outline' | 'plain' | 'solid';
  /** Prefix a gold ✓ — used in olfactive-note lists. */
  check?: boolean;
  style?: React.CSSProperties;
}

/**
 * Gold-outline chip for fragrance attributes (Fixação / Projeção / Ocasião)
 * and olfactive notes. Use `tone="solid"` for an active filter.
 */
export function Tag(props: TagProps): JSX.Element;
