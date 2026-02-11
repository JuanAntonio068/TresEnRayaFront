export interface Player {
  connectionId: string;
  symbol: "X" | "O" | null;
  isActive: boolean;
}