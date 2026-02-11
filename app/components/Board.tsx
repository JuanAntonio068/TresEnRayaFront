import React from "react";
import { View, StyleSheet } from "react-native";
import { Cell } from "./Cell";

interface BoardProps {
  board: string[][];
  onCellPress: (row: number, col: number) => void;
  disabled: boolean;
}

export const Board: React.FC<BoardProps> = ({ board, onCellPress, disabled }) => {
  return (
    <View style={styles.board}>
      {board.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              value={cell}
              onPress={() => onCellPress(rowIndex, colIndex)}
              disabled={disabled || cell !== ""}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  board: {
    backgroundColor: "#333",
    padding: 5,
    borderRadius: 10,
    alignSelf: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
  },
});