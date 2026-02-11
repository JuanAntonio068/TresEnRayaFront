import { Game } from "../Entities/Game";
import { Player } from "../Entities/Player";

export interface GameStateDTO {
  game: Game | null;
  player: Player | null;
  message: string;
  isMyTurn: boolean;
}