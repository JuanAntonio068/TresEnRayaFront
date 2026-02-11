import { GameStateDTO } from "../dto/GameStateDTO";

export interface IGameService {
  getGameState(): GameStateDTO;
  handleMove(row: number, col: number): Promise<void>;
  handleReset(): Promise<void>;
}