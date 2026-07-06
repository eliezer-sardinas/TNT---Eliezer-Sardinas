import { useProducto } from "@/src/hooks/useProducto";
import { useLocalSearchParams } from "expo-router";
import { View, Text, ActivityIndicator, ScrollView, StyleSheet} from "react-native";
import { Image } from "expo-image";
import { FAVORITOS_HOOK_KEY, useFavoritos } from "@/src/hooks/useFavoritos";
import { eliminarFavorito, guardarFavorito } from "@/src/services/favorites.service";
import { Ionicons } from "@expo/vector-icons";
import { useQueryClient } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { Pressable } from "react-native"

function getNutriScoreColor(grade?: string): string {
  switch (grade?.toLowerCase()) {
    case "a":
    case "a-plus":
      return "#2e7d32";
    case "b":
      return "#6fa832";
    case "c":
      return "#ffb300";
    case "d":
      return "#e65100";
    case "e":
      return "#c62828";
    default:
      return "#9e9e9e";
  }
}

function getNovaGroupColor(group?: number): string {
  switch (group) {
    case 1:
      return "#2e7d32";
    case 2:
      return "#7bc142";
    case 3:
      return "#f4a53e";
    case 4:
      return "#c62828";
    default:
      return "#9e9e9e";
  }
}

export function ProductosShowScreen() {
const { id } = useLocalSearchParams<{ id: string }>();

// llamo al hook useProducto con el id que saque de la url
const { data, isLoading, isError } = useProducto(String(id));

const queryClient = useQueryClient();
  const { data: favoritos } = useFavoritos();

  const isFavorito = favoritos?.some((favorito) => favorito.id === id) ?? false;

  async function toggleFavorito() {
    try {
      if (isFavorito) {
        await eliminarFavorito(String(id));
      } else {
        await guardarFavorito({
          id: String(id),
          nombre: data?.product_name ?? `Producto ${id}`,
        });
      }
      queryClient.invalidateQueries({ queryKey: FAVORITOS_HOOK_KEY });
    } catch (error) {
      console.error("Error al guardar/eliminar favorito", error);
      alert("Hubo un error. Por favor, intenta nuevamente.");
    }
  }
  
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0f172a" />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Hubo un problema al cargar el producto.</Text>
      </View>
    );
  }

// si todo sale bien, muestro el diseño del producto
return (
    <>
        <Stack.Screen
            options={{ headerTitle: data?.brands?.split(",")[0] ?? "Producto" }}
        />
        <ScrollView style={styles.container} bounces={false} showsVerticalScrollIndicator={false}>
        {/* mitad superior para el fondo y la imagen del producto */}
        <View style={styles.imagenContenedor}>
            <Image
                source={ data?.image_url ? { uri: data.image_url } : require("@/assets/genericas/imagen-no-disponible.png") }
                style={styles.imagen}
                contentFit="contain"
                transition={300}
            />
            <Pressable style={styles.favoriteButton} onPress={toggleFavorito}>
            <Ionicons
                name={isFavorito ? "heart" : "heart-outline"}
                size={22}
                color="white"
            />
            </Pressable>
        </View>

        {/* informacion principal del producto */}
        <View style={[styles.tarjeta, styles.tarjetaPrincipal]}>
            <Text style={styles.marca}>{data?.brands?.toUpperCase() || "SIN MARCA"}</Text>
            <Text style={styles.nombre}>{data?.product_name || "Producto sin nombre"}</Text>

            <View style={styles.insigniasFila}>
            <View style={styles.cajaInsignia}>
                <Text style={styles.insigniaTitulo}>NUTRI-SCORE</Text>
                <View style={[styles.insigniaValor, { backgroundColor: getNutriScoreColor(data?.nutriscore_grade) }]}>
                <Text style={styles.insigniaLetra}>{data?.nutriscore_grade?.toUpperCase() || "?"}</Text>
                </View>
            </View>

            <View style={styles.cajaInsignia}>
                <Text style={styles.insigniaTitulo}>NOVA</Text>
                <View style={[styles.insigniaValor, { backgroundColor: getNovaGroupColor(data?.nova_group) }]}>
                <Text style={styles.insigniaLetra}>{data?.nova_group || "?"}</Text>
                </View>
            </View>

            <View style={styles.cajaInsignia}>
                <Text style={styles.insigniaTitulo}>ECO-SCORE</Text>
                <View style={[styles.insigniaValor, { backgroundColor: getNutriScoreColor(data?.ecoscore_grade) }]}>
                <Text style={styles.insigniaLetra}>{data?.ecoscore_grade?.toUpperCase() || "?"}</Text>
                </View>
            </View>
            </View>
        </View>

        {/* ingredientes y alergenos */}
        
        {/* chips de macros */}
        <View style={styles.macrosScroll}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.macrosContent}>
            <View style={styles.macroChip}>
              <Text style={styles.macroLabel}>ENERGY</Text>
              <Text style={styles.macroValue}>{data?.nutriments?.["energy-kj_100g"] ?? "-"} kJ</Text>
            </View>
            <View style={styles.macroChip}>
              <Text style={styles.macroLabel}>FAT</Text>
              <Text style={styles.macroValue}>{data?.nutriments?.fat_100g ?? "-"}g</Text>
            </View>
            <View style={styles.macroChip}>
              <Text style={styles.macroLabel}>PROTEIN</Text>
              <Text style={styles.macroValue}>{data?.nutriments?.proteins_100g ?? "-"}g</Text>
            </View>
            <View style={styles.macroChip}>
              <Text style={styles.macroLabel}>CARBS</Text>
              <Text style={styles.macroValue}>{data?.nutriments?.carbohydrates_100g ?? "-"}g</Text>
            </View>
            {data?.nutriments?.fiber_100g != null && (
              <View style={styles.macroChip}>
                <Text style={styles.macroLabel}>FIBRE</Text>
                <Text style={styles.macroValue}>{data.nutriments.fiber_100g}g</Text>
              </View>
            )}
            <View style={styles.macroChip}>
              <Text style={styles.macroLabel}>SALT</Text>
              <Text style={styles.macroValue}>{data?.nutriments?.salt_100g ?? "-"}g</Text>
            </View>
          </ScrollView>
        </View>

        <View style={styles.tarjeta}>
            <Text style={styles.subtitulo}>Ingredientes</Text>
            <Text style={styles.textoGris}>
                {data?.ingredients_text || "La información de ingredientes no está disponible."}
            </Text>

            {data?.allergens ? (
            <View style={styles.cajaAlergenos}>
                <Text style={styles.tituloAlergenos}>⚠️ INFORMACIÓN DE ALÉRGENOS</Text>
                <Text style={styles.textoAlergenos}>
                    Contiene: {data.allergens.replace(/en:/g, "").replace(/es:/g, "").replace(/,/g, ", ")}
                </Text>
            </View>
            ) : null}
        </View>

        {/* valores nutricionales */}
        <View style={[styles.tarjeta, styles.tarjetaUltima]}>
            <Text style={styles.subtitulo}>Valores Nutricionales (por 100g/ml)</Text>

            <View style={styles.filaNutricional}>
            <Text style={styles.textoFila}>Energía</Text>
            <Text style={styles.valorFila}>{data?.nutriments?.["energy-kcal_100g"] || 0} kcal</Text>
            </View>

            <View style={styles.filaNutricional}>
            <Text style={styles.textoFila}>Grasas</Text>
            <Text style={styles.valorFila}>{data?.nutriments?.fat_100g || 0}g</Text>
            </View>

            <View style={styles.filaSubNutricional}>
            <Text style={styles.textoSubFila}>— de las cuales saturadas</Text>
            <Text style={styles.valorFila}>{data?.nutriments?.["saturated-fat_100g"] || 0}g</Text>
            </View>

            <View style={styles.filaNutricional}>
            <Text style={styles.textoFila}>Carbohidratos</Text>
            <Text style={styles.valorFila}>{data?.nutriments?.carbohydrates_100g || 0}g</Text>
            </View>

            <View style={styles.filaSubNutricional}>
            <Text style={styles.textoSubFila}>— de los cuales azúcares</Text>
            <Text style={styles.valorFila}>{data?.nutriments?.sugars_100g || 0}g</Text>
            </View>

            <View style={styles.filaNutricional}>
            <Text style={styles.textoFila}>Fibra</Text>
            <Text style={styles.valorFila}>{data?.nutriments?.fiber_100g || 0}g</Text>
            </View>

            <View style={styles.filaNutricional}>
            <Text style={styles.textoFila}>Proteínas</Text>
            <Text style={styles.valorFila}>{data?.nutriments?.proteins_100g || 0}g</Text>
            </View>

            <View style={styles.filaNutricional}>
            <Text style={styles.textoFila}>Sal</Text>
            <Text style={styles.valorFila}>{data?.nutriments?.salt_100g || 0}g</Text>
            </View>
        </View>
        </ScrollView>
    </>
);
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9" }, // le pongo gris claro de fondo para que resalten las tarjetas
  imagenContenedor: {
    backgroundColor: "#f26d5b",
    height: 360,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 40,
  },
  imagen: { width: "100%", height: 280 },
  tarjeta: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 30,
    marginTop: 16, // separacion automatica entre tarjetas
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  tarjetaPrincipal: {
    marginTop: -40, // Solo la primera se monta sobre la imagen
  },
  tarjetaUltima: {
    marginBottom: 32, // Margen extra abajo de todo para que no quede pegada al final de la pantalla
  },
  marca: { fontSize: 12, fontWeight: "700", color: "#16a34a", letterSpacing: 1, marginBottom: 8 },
  nombre: { fontSize: 32, fontWeight: "800", color: "#0f172a", marginBottom: 28, lineHeight: 38 },
  insigniasFila: { flexDirection: "row", gap: 12, marginBottom: 32 },
  cajaInsignia: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
  },
  insigniaTitulo: { fontSize: 9, fontWeight: "800", color: "#64748b", marginBottom: 8, textAlign: "center" },
  insigniaValor: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 6 },
  insigniaLetra: { color: "white", fontWeight: "900", fontSize: 18 },
  seccionNutricional: { marginTop: 10 },
  subtitulo: { fontSize: 18, fontWeight: "700", color: "#0f172a", marginBottom: 10 },
  textoGris: { color: "#64748b", lineHeight: 22 },

  cajaAlergenos: {
    backgroundColor: "#fef2f2", // Un rojo muy clarito de fondo
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  tituloAlergenos: {
    color: "#b91c1c", // rojo oscuro para el título
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  textoAlergenos: {
    color: "#b91c1c",
    fontSize: 14,
    lineHeight: 20,
  },

  seccionTablaNutricional: {
    marginTop: 32,
    paddingBottom: 40,
  },
  filaNutricional: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  filaSubNutricional: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingLeft: 16, // est le da ese efecto de como sub-fila
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  textoFila: {
    fontSize: 14,
    color: "#475569",
  },
  textoSubFila: {
    fontSize: 13,
    color: "#94a3b8",
    fontStyle: "italic",
  },
  valorFila: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
  },

  favoriteButton: {
    position: "absolute",
    bottom: -20,
    right: 24,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#00640a",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#191c1d",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  macrosScroll: {
    marginBottom: 24,
  },
  macrosContent: {
    gap: 8,
  },
  macroChip: {
    backgroundColor: "#f1f5f9",
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: "center",
    minWidth: 72,
  },
  macroLabel: {
    fontSize: 8,
    fontWeight: "700",
    color: "#64748b",
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  macroValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
  },
});