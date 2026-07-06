import { View, Text, StyleSheet, FlatList, TextInput, Pressable} from "react-native";
import { Image } from "expo-image";
import { useState } from "react";
import { useRouter } from "expo-router";
import InsigniaNutriscore from "../components/insignia-nutriscore";
import InsigniaEcoscore from "../components/insignia-ecostore";
import { buildRoute, ROUTES } from "@/src/navigation/routes";

{/* esta seria la informacion basica de momento para el componente de lista de productos,
que es el que se va a repetir tanto para categorias como para marcas */}

{/* le pongo todos nulos porque la api a veces me trae algunos datos y a aveces algunos no */}
export type Producto = {
  id: string | number;
  name?: string;
  brands?: string;
  image_url?: string;
  nutriscore_grade?: string;
  ecoscore_grade?: string;
};

type ListaProductosProps = {
  titulo: string;
  datos: Producto[];
};

// Creo el componente recibiendo los props
export default function ListaProductos({ titulo, datos }: ListaProductosProps) {
    const router = useRouter();
    // guardo lo que el usuario escribe en el buscador
    const [busqueda, setBusqueda] = useState("");

    //filtro la lista original de productos segun lo que el usuario escriba en el buscador
    const datosFiltrados = datos.filter((item) => {
        // Si no buscó nada, mostramos la lista entera
        if (busqueda === "") return true;
        
        // evito errores por si el producto viene sin nombre, y hago la busqueda case-insensitive
        const nombreProducto = item.name ? item.name.toLowerCase() : "";
        return nombreProducto.includes(busqueda.toLowerCase());
    });
    
    return (
        <View style={styles.container}>
        
        {/* el header con nombre de categoria/marca y cantidad de productos */}
        {/* decidi hacer un header asi el buscador esta disponible en todo momento*/}
        <View style={styles.header}>
            <Text style={styles.titulo}>{titulo}</Text>
            <Text style={styles.subtitulo}>{datosFiltrados.length} PRODUCTOS ENCONTRADOS</Text>
        </View>

        {/* antes el buscador tenia un view, pero se me sumaban los margenes del padding, asi que lo dejo asi*/}
        <TextInput
          style={styles.buscadorProducto}
          placeholder="🔍 Buscar productos..."
          placeholderTextColor="#94a3b8"
          value={busqueda}
          onChangeText={(texto) => setBusqueda(texto)}
        />
        

        {/* hago la grilla de los productos (que seria cada itenProducto) */}
        <FlatList
          data={datosFiltrados}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.lista}
          
          ListEmptyComponent={
              <View style={styles.productoVacio}>
              <Text style={styles.textoVacio}>No se encontraron productos</Text>
              </View>
          }
          
          renderItem={({ item }) => (
              <Pressable style={styles.itemProducto} onPress={() => router.push(buildRoute(ROUTES.PRODUCTO, { id: String(item.id) }))}>
                  {/* columna izquierda: imagen */}
                  <Image 
                      source={ item.image_url ? { uri: item.image_url } : require("@/assets/genericas/imagen-no-disponible.png") }
                      style={styles.imagenProducto}
                      contentFit="contain"
                      transition={300}
                  />

                  {/* columna central: informacion */}
                  <View style={styles.infoContenedor}>
                      {/* numberOfLines={2} evita que nombres muy largos que rompan la tarjeta */}
                      <Text style={styles.nombreProducto} numberOfLines={2}>
                      {item.name || "Producto sin nombre"}
                      </Text>
                      <Text style={styles.marcaProducto}>
                      {item.brands || "MARCA DESCONOCIDA"}
                      </Text>

                      {/* insignias del producto */}
                      <View style={styles.insigniasContenedor}>
                        <View style={styles.insigniasContenedor}>
                          <InsigniaNutriscore letra={item.nutriscore_grade} />
                          <InsigniaEcoscore letra={item.ecoscore_grade} />
                        </View>
                      </View>
                  </View>

                  {/* columna derecha: flechita par ver el producto, de momento sin comportamiento*/}
                  <View style={styles.flechaContenedor}>
                      <Text style={styles.flecha}>›</Text>
                  </View>
              </Pressable>
          )}
        />
        
        </View>
    );
}

// estilos base para que no se vea todo amontonado
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  titulo: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#0f172a",
    textTransform: "capitalize",
  },
  subtitulo: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
    textTransform: "uppercase",
  },
  buscadorProducto: {
    fontSize: 22,
    marginHorizontal: 24,
    backgroundColor: "#e2e8f0",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  productoVacio: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  textoVacio: {
    fontSize: 16,
    color: "#94a3b8",
  },
  lista: {
    paddingHorizontal: 24,
    gap: 12,
  },
  itemProducto: {
    flexDirection: "row", // pone las 3 columnas una al lado de la otra
    backgroundColor: "white",
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    alignItems: "center", // centra verticalmente la imagen y la flecha
  },
  imagenProducto: {
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: "#f1f5f9",
  },
  infoContenedor: {
    flex: 1, // hace que la info ocupe todo el espacio sobrante del medio
    marginHorizontal: 12, // separa la info de la foto y de la flecha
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
    flexDirection: "row", // pone las dos insignias una al lado de la otra
    marginTop: 8,
    gap: 8,
  },
  insignia: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 4,
  },
  insigniaTextoBlanco: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  insigniaTextoVerdeClaro: {
    color: "#166534",
    fontSize: 10,
    fontWeight: "bold",
  },
  flechaContenedor: {
    justifyContent: "center",
  },
  flecha: {
    fontSize: 28,
    color: "#cbd5e1",
    marginBottom: 4, // para centrar mejor el caracter la flechita
  },
});