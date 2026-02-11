import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Board } from "./components/Board";
import { Message } from "./components/Message";
import { ResetButton } from "./components/ResetButton";
import { useGameViewModel } from "./viewmodels/GameViewModel";

// IMPORTANTE: Cambia esta URL por la URL de tu servidor SignalR
const HUB_URL = "https://tresenraya20260211190735.azurewebsites.net/gamehub";

export const GameScreen: React.FC = () => {
  const {
    board,
    mySymbol,
    currentTurn,
    gameStatus,
    message,
    isWaiting,
    handleCellPress,
    handleReset,
    isMyTurn
  } = useGameViewModel(HUB_URL);

  const renderPlayerInfo = () => {
    if (!mySymbol) {
      return null;
    }

    return (
      <View style={styles.playerInfo}>
        <Text style={styles.playerInfoText}>
          Eres el jugador: <Text style={styles.symbolText}>{mySymbol}</Text>
        </Text>
        <Text style={styles.turnText}>
          Turno actual: <Text style={styles.symbolText}>{currentTurn}</Text>
        </Text>
      </View>
    );
  };

  const renderContent = () => {
    if (isWaiting && !mySymbol) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={styles.loadingText}>Conectando al servidor...</Text>
        </View>
      );
    }

    return (
      <>
        {renderPlayerInfo()}
        <Message text={message} />
        <Board
          board={board}
          onCellPress={handleCellPress}
          disabled={!isMyTurn()}
        />
        {gameStatus === "finished" && (
          <ResetButton onPress={handleReset} />
        )}
      </>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Text style={styles.title}>Tres en Raya</Text>
      </View>
      {renderContent()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    padding: 20,
    backgroundColor: "#2196F3",
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  playerInfo: {
    padding: 15,
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  playerInfoText: {
    fontSize: 18,
    marginBottom: 5,
  },
  turnText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  symbolText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2196F3",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
});

export default GameScreen;