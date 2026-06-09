import * as React from 'react';

export interface AccordionItem {
  /** Question / header. */
  q: string;
  /** Answer / body. */
  a: string;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Index open on mount (-1 = all closed). @default -1 */
  defaultOpen?: number;
  style?: React.CSSProperties;
}

/**
 * FAQ / objection-handling disclosure list with animated open/close and a
 * rotating gold "+". Use to answer "is it original / will it last / how to choose".
 */
export function Accordion(props: AccordionProps): JSX.Element;
