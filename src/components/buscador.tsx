import { TextInput, StyleSheet, View, StyleProp, ViewStyle } from "react-native";

type BuscadorProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function Buscador({ value, onChangeText, onSubmitEditing, style }: BuscadorProps) {
  return (
    <View style={style}>
      <TextInput
        style={styles.buscadorProducto}
        placeholder="🔍 Buscar productos..."
        placeholderTextColor="#94a3b8"
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        returnKeyType={onSubmitEditing ? "search" : "done"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  buscadorProducto: {
    fontSize: 16,
    backgroundColor: "#e2e8f0",
    padding: 16,
    borderRadius: 12,
  },
});