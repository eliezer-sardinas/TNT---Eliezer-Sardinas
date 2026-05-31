import { categorias } from "@/src/data/categorias";
import { etiquetas } from "@/src/data/etiquetas";
import { marcas } from "@/src/data/marcas";
import { AppRoute, buildRoute, ROUTES } from "@/src/navigation/routes";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View, Image} from "react-native";
import "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

async function llamarApi() {
  try {
    const respuesta = await fetch("http://localhost:8080/categorias.json");
    if (!respuesta.ok) {
      throw new Error("Error en la respuesta: " + respuesta.status);
    }
    const data = await respuesta.json();
    return data;
  } catch (error) {
    console.error("Error en la llamada a la API:", error);
  } finally {
    console.warn("Llamada a la API finalizada");
  }

  // fetch("http://localhost:8080/categorias.json")
  //   .then((response) => {
  //     if (!response.ok) {
  //       throw new Error("Error en la respuesta: " + response.status);
  //     }
  //     return response.json();
  //   })
  //   .then((data) => console.log("Datos procesados:", data))
  //   .catch((error) => console.log("Error:", error))
  //   .finally(() => console.log("Fetch finalizado"));

  // const promesa = fetch("http://localhost:8080/categorias.json");
  // promesa.then(function (response) {
  //   console.log("Respuesta recibida");

  //   if (!response.ok) {
  //     throw new Error("Error en la respuesta: " + response.status);
  //   }
  //   return response.json();
  // })
  // .then(function (data) {
  //   console.log("Datos procesados:", data);
  // })
  // .catch(function (error) {
  //   console.log("GENRAL Error:", error);
  // });
}

export default function IndexScreen() {
  const [data, setData] = useState("");

  // useEffect(() => {
  //   llamarApi().then((data) => {
  //     if (data) {
  //       setData(JSON.stringify(data));
  //     }
  //   });
  // }, []);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <SeccionList
        title="Categorias"
        items={categorias}
        route={ROUTES.CATEGORIA}
      />
      <Text>{data}</Text>
      <SeccionList title="Marcas" items={marcas} route={ROUTES.MARCA} />
      <SeccionList
        title="Etiquetas"
        items={etiquetas}
        route={ROUTES.ETIQUETA}
      />
    </ScrollView>
  );
}

type ListItem = {
  id: string;
  nombre: string;
  imagen?: string;
  bg_color?: string;
  text_color?: string;
  icon?: any;
};

type SectionListProps = {
  title: string;
  items: ListItem[];
  route: AppRoute;
};

const SeccionList = ({ title, items, route }: SectionListProps) => {
  const router = useRouter();

  const navToListItem = (item: ListItem) => {
    router.push(buildRoute(route, { nombre: item.id }));
  };

  const esCategorias = title === "Categorias";
  const esMarcas = title === "Marcas";
  const esGrilla = esCategorias || esMarcas;
  const esEtiquetas = title === "Etiquetas";

  return (
    <View style={styles.listBlock}>
      <Text style={styles.listTitle}>{title}</Text>
      <View style={[styles.itemsContainer, esGrilla && { justifyContent: "space-between" },
        esEtiquetas && { flexDirection: "row", flexWrap: "wrap", gap: 10 }
      ]}>
        {items.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => navToListItem(item)}
            style={[
              styles.itemButton, 
              esGrilla && styles.itemGrilla,
              esMarcas && styles.interiorMarca,
              esCategorias ? [styles.interiorCategoria, { backgroundColor: item.bg_color, borderWidth: 0 }] : null,
              esEtiquetas && styles.etiquetaChip,
            ]}
          >
            {esMarcas && (
              <Image 
                source={item.imagen || require("../../../assets/logos/marcas/imagen-no-disponible.png")}
                style={styles.imagenMarca}
                resizeMode="cover"
              />
            )}

            {esCategorias && (
              <>
                <LinearGradient
                    colors={["rgba(255, 255, 255, 0.45)", "transparent"]}
                    start={{ x: 0, y: 0 }} // arranca arriba a la izquierda
                    end={{ x: 0.8, y: 0.8 }} // termina hacia abajo a la derecha
                    style={StyleSheet.absoluteFill} // ocupa toda la tarjeta sola
                  />
                <View style={styles.iconoContenedor}>
                  <Ionicons name={item.icon || "cube-outline"} size={40} color={item.text_color || "#fff"} style={{ opacity: 0.6 }} />
                </View>
                <Text style={[styles.itemTextCategoria, { color: item.text_color || "#fff" }]}>{item.nombre}</Text>
              </>
            )}

            {!esCategorias && <Text style={[styles.itemText, esEtiquetas && styles.textoEtiqueta]}>{item.nombre}</Text>}
            {/* para que en algun futuro le voy a quitar el nombre y que se entienda solo con la imagen de la marca */}
            {/* {!esCategorias && !esMarcas && <Text style={styles.itemText}>{item.nombre}</Text>} */}
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  listBlock: {
    width: "100%",
    maxWidth: 420,
    gap: 12,
  },
  listTitle: {
    fontSize: 24,
    fontWeight: "700",
  },
  itemsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  itemButton: {
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  itemText: {
    fontSize: 16,
  },
  itemGrilla: {
    width: "48%",
    borderRadius: 16,
  },

  interiorMarca: {
    justifyContent: "space-evenly",
    alignItems: "center",
    height: 240,
  },
  interiorCategoria: {
    height: 220,
    justifyContent: "space-between",
    padding: 16,
    overflow: "hidden"
  },
  iconoContenedor: {
    alignItems: "flex-end",
  },
  itemTextCategoria: {
    fontSize: 18,
    fontWeight: "800",
  },

  imagenMarca: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignSelf: "center",
    overflow: "hidden",
    backgroundColor: "#e2e8f0",
  },

  etiquetaChip: {
    backgroundColor: '#dcfce7',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 0,
  },
  textoEtiqueta: {
    fontSize: 14,
    fontWeight: '500',
  },
  
});
