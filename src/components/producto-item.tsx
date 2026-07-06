import { View, Text, StyleSheet, Pressable } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import InsigniaNutriscore from "./insignia-nutriscore";
import InsigniaEcoscore from "./insignia-ecostore";
import { buildRoute, ROUTES } from "@/src/navigation/routes";

type ProductoItemProps = {
  id: string;
  name?: string;
  brands?: string;
  image_url?: string;
  nutriscore_grade?: string;
  ecoscore_grade?: string;
};

export function ProductoItem({ id, name, brands, image_url, nutriscore_grade, ecoscore_grade }: ProductoItemProps) {
  const router = useRouter();

  return (
    <Pressable
      style={styles.itemProducto}
      onPress={() => router.push(buildRoute(ROUTES.PRODUCTO, { id }))}
    >
      <Image
        source={image_url ? { uri: image_url } : require("@/assets/genericas/imagen-no-disponible.png")}
        style={styles.imagenProducto}
        contentFit="contain"
        transition={300}
      />
      <View style={styles.infoContenedor}>
        <Text style={styles.nombreProducto} numberOfLines={2}>
          {name || "Producto sin nombre"}
        </Text>
        <Text style={styles.marcaProducto}>
          {brands || "MARCA DESCONOCIDA"}
        </Text>
        <View style={styles.insigniasContenedor}>
          <InsigniaNutriscore letra={nutriscore_grade} />
          <InsigniaEcoscore letra={ecoscore_grade} />
        </View>
      </View>
      <View style={styles.flechaContenedor}>
        <Text style={styles.flecha}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  itemProducto: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    alignItems: "center",
  },
  imagenProducto: {
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: "#f1f5f9",
  },
  infoContenedor: {
    flex: 1,
    marginHorizontal: 12,
  },
  nombreProducto: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
  },
  marcaProducto: {
    fontSize: 12,
    color: "#94a3b8",
    marginTop: 2,
    textTransform: "uppercase",
  },
  insigniasContenedor: {
    flexDirection: "row",
    marginTop: 8,
    gap: 8,
  },
  flechaContenedor: {
    justifyContent: "center",
  },
  flecha: {
    fontSize: 28,
    color: "#cbd5e1",
    marginBottom: 4,
  },
});