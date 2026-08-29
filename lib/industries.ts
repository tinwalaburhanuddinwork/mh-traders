/**
 * Industries / applications served by MH Traders.
 * Confirmed by the business; extend as needed.
 */

export type IndustryItem = {
  name: string;
  confirmed: boolean;
};

export const industries: IndustryItem[] = [
  { name: "Crushers", confirmed: true },
  { name: "Brick plants", confirmed: true },
  { name: "Rice mills", confirmed: true },
];