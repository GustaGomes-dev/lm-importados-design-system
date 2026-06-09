import * as React from 'react';

export interface ButtonProps {
  children?: React.ReactNode;
  /** Visual style. @default "primary" */
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark' | 'whatsapp' | 'pix';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Stretch to container width — used for sticky mobile buy bars. */
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

/**
 * The LM Importados action button — gold-forward, pill-shaped, hover-lift + glow.
 * Use `primary` for the main buy CTA, `whatsapp`/`pix` for channel-specific actions.
 * @startingPoint section="Actions" subtitle="Gold CTA with WhatsApp & Pix variants" viewport="700x150"
 */
export function Button(props: ButtonProps): JSX.Element;
