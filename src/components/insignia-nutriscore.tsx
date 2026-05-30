import { View, Text, StyleSheet } from "react-native";

type Props = {
  letra: string | undefined | null;
};

export default function InsigniaNutriscore({ letra }: Props) {
  // La lógica de negocio encapsulada
  const obtenerColor = (grado: string | undefined | null) => {
    switch (grado?.toLowerCase()) {
      case 'a': return '#16a34a';
      case 'b': return '#84cc16';
      case 'c': return '#eab308';
      case 'd': return '#f97316';
      case 'e': return '#ef4444';
      default: return '#9ca3af';
    }
  };

  return (
    <View style={[styles.insignia, { backgroundColor: obtenerColor(letra) }]}>
      <Text style={styles.texto}>
        NUTRI-SCORE {letra ? letra.toUpperCase() : "?"}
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
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
});