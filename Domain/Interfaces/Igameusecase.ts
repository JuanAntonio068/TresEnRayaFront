import { Game } from "../Entities/Game";
import { Player } from "../Entities/Player";

export interface IGameUseCase {
  initGame(): Promise<void>;
  makeMove(row: number, col: number): Promise<void>;
  resetGame(): Promise<void>;
  setGame(game: Game): void;
  setPlayer(player: Player): void;
  getGame(): Game | null;
  getPlayer(): Player | null;
  checkWinner(board: string[][]): "X" | "O" | null;
  checkDraw(board: string[][]): boolean;
  setupEventListeners(
    onPlayerJoined: (data: any) => void,
    onGameUpdate: (data: any) => void,
    onGameFinished: (data: any) => void
  ): void;
  cleanup(): void;
}