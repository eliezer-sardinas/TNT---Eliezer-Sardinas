import { TextInput, StyleSheet, View, StyleProp, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type BuscadorProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function Buscador({ value, onChangeText, onSubmitEditing, style }: BuscadorProps) {
  return (
    <View style={[styles.searchContainer, style]}>
      <Ionicons name="search-outline" size={20} color="#94a3b8" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder="Buscar..."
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
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#1e293b",
    height: "100%",
  },
});