import { IGameUseCase } from "../Domain/Interfaces/Igameusecase";
import { GameStateDTO } from "../Domain/dto/GameStateDTO";
import { Game } from "../Domain/Entities/Game";
import { IGameService } from "../Domain/Interfaces/IGameService";

export class GameService implements IGameService {
  private gameUseCase: IGameUseCase;

  constructor(gameUseCase: IGameUseCase) {
    this.gameUseCase = gameUseCase;
  }

  public getGameState(): GameStateDTO {
    const game = this.gameUseCase.getGame();
    const player = this.gameUseCase.getPlayer();
    
    const isMyTurn = game && player 
      ? game.currentTurn === player.symbol 
      : false;

    let message = "";
    if (!game) {
      message = "Conectando...";
    } else if (game.status === "waiting") {
      message = "Esperando oponente...";
    } else if (game.status === "finished") {
      if (game.winner === "draw") {
        message = "¡Empate!";
      } else if (game.winner === player?.symbol) {
        message = "¡Ganaste!";
      } else {
        message = "Perdiste";
      }
    } else if (isMyTurn) {
      message = "Tu turno";
    } else {
      message = "Turno del oponente";
    }

    return {
      game,
      player,
      message,
      isMyTurn
    };
  }

  public async handleMove(row: number, col: number): Promise<void> {
    try {
      await this.gameUseCase.makeMove(row, col);
    } catch (error) {
      console.error("Error making move:", error);
      throw error;
    }
  }

  public async handleReset(): Promise<void> {
    try {
      await this.gameUseCase.resetGame();
    } catch (error) {
      console.error("Error resetting game:", error);
      throw error;
    }
  }
}