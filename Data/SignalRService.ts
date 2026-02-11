import * as signalR from "@microsoft/signalr";
import { ISignalRService } from "../Domain/Interfaces/Isignalrservice";

export class SignalRService implements ISignalRService {
  private connection: signalR.HubConnection | null = null;
  private hubUrl: string;

  constructor(hubUrl: string) {
    this.hubUrl = hubUrl;
  }

  public isConnected(): boolean {
    return this.connection?.state === signalR.HubConnectionState.Connected;
  }

  public async connect(): Promise<void> {
    if (this.isConnected()) {
      console.log("Already connected");
      return;
    }

    this.connection = new signalR.HubConnectionBuilder()
      .withUrl(this.hubUrl)
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    try {
      await this.connection.start();
      console.log("SignalR Connected");
    } catch (error) {
      console.error("SignalR Connection Error:", error);
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    if (this.connection) {
      await this.connection.stop();
      console.log("SignalR Disconnected");
    }
  }

  public async makeMove(row: number, col: number): Promise<void> {
    if (!this.isConnected()) {
      throw new Error("Not connected to SignalR hub");
    }
    await this.connection!.invoke("MakeMove", row, col);
  }

  public async resetGame(): Promise<void> {
    if (!this.isConnected()) {
      throw new Error("Not connected to SignalR hub");
    }
    await this.connection!.invoke("ResetGame");
  }

  public onPlayerJoined(callback: (data: any) => void): void {
    this.connection?.on("PlayerJoined", callback);
  }

  public onGameUpdate(callback: (data: any) => void): void {
    this.connection?.on("GameUpdate", callback);
  }

  public onGameFinished(callback: (data: any) => void): void {
    this.connection?.on("GameFinished", callback);
  }

  public removeAllListeners(): void {
    if (this.connection) {
      this.connection.off("PlayerJoined");
      this.connection.off("GameUpdate");
      this.connection.off("GameFinished");
    }
  }
}