import * as React from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'style'> {
  /** Field label above the control. */
  label?: string;
  /** Helper text below. */
  hint?: string;
  /** Leading icon node (e.g. Lucide search). */
  iconLeft?: React.ReactNode;
  /** Pill-rounded — used for the catalog search field. */
  pill?: boolean;
  style?: React.CSSProperties;
  containerStyle?: React.CSSProperties;
}

/**
 * Dark text field with gold focus ring. `pill` + `iconLeft` make the
 * catalog search box; default makes a checkout form field.
 */
export function Input(props: InputProps): JSX.Element;
