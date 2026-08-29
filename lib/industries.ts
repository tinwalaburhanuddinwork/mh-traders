/**
 * Example applications the products MH Traders supplies are typically used
 * in. Marked clearly as examples so they can be edited freely.
 *
 * TODO: Replace or extend with confirmed industries served by MH Traders.
 */

export type IndustryItem = {
  name: string;
  example: boolean;
};

export const industries: IndustryItem[] = [
  { name: "Manufacturing", example: true },
  { name: "Industrial machinery", example: true },
  { name: "Material handling", example: true },
  { name: "Engineering", example: true },
  { name: "Maintenance & repair", example: true },
  { name: "Workshops", example: true },
];