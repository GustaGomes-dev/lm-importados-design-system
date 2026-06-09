import * as React from 'react';

export interface SectionHeaderProps {
  /** Tracked-uppercase gold eyebrow (e.g. "SELEÇÃO ESPECIAL"). */
  eyebrow?: string;
  /** Serif section title. */
  title?: string;
  /** Optional supporting line. */
  subtitle?: string;
  /** @default "left" */
  align?: 'left' | 'center';
  /** Show the gold rule before the eyebrow. @default true */
  rule?: boolean;
  style?: React.CSSProperties;
}

/**
 * The brand's section intro lockup — tracked gold eyebrow + Cormorant title +
 * optional subtitle. Opens every homepage section.
 */
export function SectionHeader(props: SectionHeaderProps): JSX.Element;
