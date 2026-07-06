import { TextInput, StyleSheet } from "react-native";

type BuscadorProps = {
  value: string;
  onChangeText: (text: string) => void;
};

export function Buscador({ value, onChangeText }: BuscadorProps) {
  return (
    <TextInput
      style={styles.buscadorProducto}
      placeholder="🔍 Buscar productos..."
      placeholderTextColor="#94a3b8"
      value={value}
      onChangeText={onChangeText}
    />
  );
}

const styles = StyleSheet.create({
  buscadorProducto: {
    fontSize: 22,
    marginHorizontal: 24,
    backgroundColor: "#e2e8f0",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
});