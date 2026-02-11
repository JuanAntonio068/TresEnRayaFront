import { useState, useEffect } from "react";
import { SignalRService } from "../../Data/SignalRService";
import { GameUseCase } from "../../Domain/usecases/GameUseCase";
import { GameService } from "../../services/gameService";
import { Game, createEmptyBoard } from "../../Domain/Entities/Game";
import { Player } from "../../Domain/Entities/Player";

export const useGameViewModel = (hubUrl: string) => {
  const [board, setBoard] = useState<string[][]>(createEmptyBoard());
  const [mySymbol, setMySymbol] = useState<"X" | "O" | null>(null);
  const [currentTurn, setCurrentTurn] = useState<"X" | "O">("X");
  const [gameStatus, setGameStatus] = useState<"waiting" | "playing" | "finished">("waiting");
  const [message, setMessage] = useState<string>("Conectando...");
  const [isWaiting, setIsWaiting] = useState<boolean>(true);
  
  // Services
  const [signalRService] = useState(() => new SignalRService(hubUrl));
  const [gameUseCase] = useState(() => new GameUseCase(signalRService));
  const [gameService] = useState(() => new GameService(gameUseCase));

  useEffect(() => {
    initializeGame();

    return () => {
      gameUseCase.cleanup();
    };
  }, []);

  const initializeGame = async () => {
    try {
      // IMPORTANTE: registrar listeners ANTES de conectar
      // para no perder el evento PlayerJoined que llega en OnConnectedAsync
      setupEventListeners();
      await gameUseCase.initGame();
    } catch (error) {
      console.error("Error initializing game:", error);
      setMessage("Error al conectar con el servidor");
    }
  };

  const setupEventListeners = () => {
    gameUseCase.setupEventListeners(
      handlePlayerJoined,
      handleGameUpdate,
      handleGameFinished
    );
  };

  const handlePlayerJoined = (data: any) => {
    console.log("Player joined:", data);
    const player: Player = {
      connectionId: data.connectionId,
      symbol: data.symbol,
      isActive: true
    };
    gameUseCase.setPlayer(player);
    setMySymbol(data.symbol);
  };

  const handleGameUpdate = (data: any) => {
    console.log("Game update:", data);
    
    if (data.game) {
      // Convertir el board de C# (array 2D) a formato JavaScript
      const gameData: Game = {
        id: data.game.id || "",
        board: convertBoard(data.game.board),
        currentTurn: data.game.currentTurn,
        status: data.game.status,
        winner: data.game.winner,
        playerXConnectionId: data.game.playerXConnectionId,
        playerOConnectionId: data.game.playerOConnectionId
      };
      
      gameUseCase.setGame(gameData);
      setBoard(gameData.board);
      setCurrentTurn(gameData.currentTurn);
      setGameStatus(gameData.status);
      setIsWaiting(gameData.status === "waiting");
    }

    if (data.message) {
      setMessage(data.message);
    }

    if (data.status) {
      setGameStatus(data.status);
      setIsWaiting(data.status === "waiting");
    }
  };

  const handleGameFinished = (data: any) => {
    console.log("Game finished:", data);
    setGameStatus("finished");
    if (data.message) {
      setMessage(data.message);
    }
  };

  const convertBoard = (board: any): string[][] => {
    // Con el fix del backend (string[][] en vez de string[,]),
    // el board llega como un array de arrays directamente
    if (Array.isArray(board) && board.length === 3) {
      return board.map((row: any) => {
        if (Array.isArray(row)) {
          return row.map((cell: any) => cell || "");
        }
        return ["", "", ""];
      });
    }

    // Fallback: si por alguna razón llega como objeto con claves "0,1" etc.
    const result: string[][] = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""]
    ];

    if (board && typeof board === "object") {
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const key = `${i},${j}`;
          if (board[key] !== undefined) {
            result[i][j] = board[key] || "";
          }
        }
      }
    }

    return result;
  };

  const handleCellPress = async (row: number, col: number) => {
    try {
      await gameService.handleMove(row, col);
    } catch (error) {
      console.error("Error making move:", error);
    }
  };

  const handleReset = async () => {
    try {
      await gameService.handleReset();
    } catch (error) {
      console.error("Error resetting game:", error);
    }
  };

  const isMyTurn = () => {
    const state = gameService.getGameState();
    return state.isMyTurn && gameStatus === "playing";
  };

  return {
    board,
    mySymbol,
    currentTurn,
    gameStatus,
    message,
    isWaiting,
    handleCellPress,
    handleReset,
    isMyTurn
  };
};