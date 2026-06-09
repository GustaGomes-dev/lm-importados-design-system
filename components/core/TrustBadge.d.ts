import * as React from 'react';

export interface TrustBadgeProps {
  /** Icon node — a Lucide glyph (shield-check, truck, badge-percent…). */
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  /** "row" beside copy, "col" stacked & centered. @default "row" */
  layout?: 'row' | 'col';
  style?: React.CSSProperties;
}

/**
 * Reassurance unit (authenticity, shipping, Pix, returns) for the trust bar
 * beneath the buy button and in the footer. Reduces first-time-buyer objections.
 */
export function TrustBadge(props: TrustBadgeProps): JSX.Element;
