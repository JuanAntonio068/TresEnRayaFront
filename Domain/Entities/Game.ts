export interface Game {
  id: string;
  board: string[][];
  currentTurn: "X" | "O";
  status: "waiting" | "playing" | "finished";
  winner: "X" | "O" | "draw" | null;
  playerXConnectionId?: string;
  playerOConnectionId?: string;
}

export const createEmptyBoard = (): string[][] => {
  return [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
  ];
};