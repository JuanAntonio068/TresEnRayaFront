import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface CellProps {
  value: string;
  onPress: () => void;
  disabled: boolean;
}

export const Cell: React.FC<CellProps> = ({ value, onPress, disabled }) => {
  return (
    <TouchableOpacity
      style={[styles.cell, disabled && styles.cellDisabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={[
        styles.cellText,
        value === "X" && styles.cellTextX,
        value === "O" && styles.cellTextO
      ]}>
        {value}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cell: {
    width: 100,
    height: 100,
    borderWidth: 2,
    borderColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  cellDisabled: {
    opacity: 0.6,
  },
  cellText: {
    fontSize: 48,
    fontWeight: "bold",
  },
  cellTextX: {
    color: "#2196F3",
  },
  cellTextO: {
    color: "#F44336",
  },
});