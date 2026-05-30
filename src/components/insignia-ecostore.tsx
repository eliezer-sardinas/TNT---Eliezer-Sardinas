import { View, Text, StyleSheet } from "react-native";

type Props = {
  letra: string | undefined | null;
};

export default function InsigniaEcoscore({ letra }: Props) {
  const obtenerColor = (grado: string | undefined | null) => {
    switch (grado?.toLowerCase()) {
      case 'a': return '#16a34a';
      case 'b': return '#bbf7d0';
      case 'c': return '#fef08a';
      case 'd': return '#fed7aa';
      case 'e': return '#fca5a5';
      default: return '#e5e7eb';
    }
  };
  
  const colorTexto = letra?.toLowerCase() === 'a' ? "white" : "#166534";

  return (
    <View style={[styles.insignia, { backgroundColor: obtenerColor(letra) }]}>
      <Text style={[styles.texto, { color: colorTexto }]}>
        ECO-SCORE {letra ? letra.toUpperCase() : "?"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  insignia: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 4,
  },
  texto: {
    fontSize: 10,
    fontWeight: "bold",
  },
});