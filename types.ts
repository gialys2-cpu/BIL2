import React from 'react';

export interface PricingTier {
  price: string;
  label: string;
  isDiscounted?: boolean;
}

export interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
}