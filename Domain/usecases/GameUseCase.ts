import { ISignalRService } from "../Interfaces/Isignalrservice";
import { Game, createEmptyBoard } from "../Entities/Game";
import { Player } from "../Entities/Player";
import { IGameUseCase } from "../Interfaces/Igameusecase";

export class GameUseCase implements IGameUseCase {
  private signalRService: ISignalRService;
  private game: Game | null = null;
  private player: Player | null = null;

  constructor(signalRService: ISignalRService) {
    this.signalRService = signalRService;
  }

  public async initGame(): Promise<void> {
    await this.signalRService.connect();
  }

  public async makeMove(row: number, col: number): Promise<void> {
    if (!this.game || this.game.status !== "playing") {
      throw new Error("Game is not in playing state");
    }

    if (!this.player || this.game.currentTurn !== this.player.symbol) {
      throw new Error("Not your turn");
    }

    if (this.game.board[row][col] !== "") {
      throw new Error("Cell already occupied");
    }

    await this.signalRService.makeMove(row, col);
  }

  public async resetGame(): Promise<void> {
    await this.signalRService.resetGame();
  }

  public setGame(game: Game): void {
    this.game = game;
  }

  public setPlayer(player: Player): void {
    this.player = player;
  }

  public getGame(): Game | null {
    return this.game;
  }

  public getPlayer(): Player | null {
    return this.player;
  }

  public checkWinner(board: string[][]): "X" | "O" | null {
    // Check rows
    for (let i = 0; i < 3; i++) {
      if (board[i][0] !== "" && 
          board[i][0] === board[i][1] && 
          board[i][1] === board[i][2]) {
        return board[i][0] as "X" | "O";
      }
    }

    // Check columns
    for (let i = 0; i < 3; i++) {
      if (board[0][i] !== "" && 
          board[0][i] === board[1][i] && 
          board[1][i] === board[2][i]) {
        return board[0][i] as "X" | "O";
      }
    }

    // Check diagonals
    if (board[0][0] !== "" && 
        board[0][0] === board[1][1] && 
        board[1][1] === board[2][2]) {
      return board[0][0] as "X" | "O";
    }

    if (board[0][2] !== "" && 
        board[0][2] === board[1][1] && 
        board[1][1] === board[2][0]) {
      return board[0][2] as "X" | "O";
    }

    return null;
  }

  public checkDraw(board: string[][]): boolean {
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[i][j] === "") {
          return false;
        }
      }
    }
    return this.checkWinner(board) === null;
  }

  public setupEventListeners(
    onPlayerJoined: (data: any) => void,
    onGameUpdate: (data: any) => void,
    onGameFinished: (data: any) => void
  ): void {
    this.signalRService.onPlayerJoined(onPlayerJoined);
    this.signalRService.onGameUpdate(onGameUpdate);
    this.signalRService.onGameFinished(onGameFinished);
  }

  public cleanup(): void {
    this.signalRService.removeAllListeners();
    this.signalRService.disconnect();
  }
}