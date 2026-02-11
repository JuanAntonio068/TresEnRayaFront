export interface ISignalRService {
  isConnected(): boolean;
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  makeMove(row: number, col: number): Promise<void>;
  resetGame(): Promise<void>;
  onPlayerJoined(callback: (data: any) => void): void;
  onGameUpdate(callback: (data: any) => void): void;
  onGameFinished(callback: (data: any) => void): void;
  removeAllListeners(): void;
}