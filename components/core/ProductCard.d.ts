import * as React from 'react';

export interface ProductCardBadge {
  label: string;
  variant?: 'selo' | 'sale' | 'new' | 'soft' | 'bestseller' | 'stock';
}

export interface ProductCardProps {
  /** Product photo URL (portrait bottle on dark bg works best). */
  image: string;
  name: string;
  brand?: string;
  /** "Masculino" | "Feminino" | "Unissex" — shown top-right. */
  gender?: string;
  /** Olfactive reference line, e.g. "Sauvage Elixir — Dior". */
  inspiration?: string;
  price: number;
  compareAt?: number | null;
  pixPrice?: number | null;
  rating?: number | null;
  reviews?: number | null;
  badge?: ProductCardBadge | null;
  onAdd?: () => void;
  onClick?: () => void;
  style?: React.CSSProperties;
}

/**
 * Catalog product tile — bottle on a gold-aura panel, serif name, brand,
 * olfactive reference, rating, full BRL price ladder and an add-to-bag CTA.
 * Composes Badge, PriceTag, Rating and Button.
 * @startingPoint section="Commerce" subtitle="Catalog product tile with price ladder" viewport="320x460"
 */
export function ProductCard(props: ProductCardProps): JSX.Element;
