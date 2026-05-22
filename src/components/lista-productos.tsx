import { View, Text, StyleSheet, FlatList, Image} from "react-native";

{/* esta seria la informacion basica de momento para el componente de lista de productos,
que es el que se va a repetir tanto para categorias como para marcas */}
type ListaProductosProps = {
  titulo: string;
  datos: any[]; // de momento le pongo "any[]" hasta que arme el tipo exacto
};

// Creo el componente recibiendo los props
export default function ListaProductos({ titulo, datos }: ListaProductosProps) {
  
  return (
    <View style={styles.container}>
      
      {/* el header con nombre de categoria/marca y cantidad de productos */}
      {/* decidi hacer un header asi el buscador esta disponible en todo momento*/}
      <View style={styles.header}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.subtitulo}>{datos.length} PRODUCTOS ENCONTRADOS</Text>
      </View>

      {/* Aca iria el buscador de productos*/}
      <View style={styles.buscadorProducto}>
        <Text style={{ color: "#94a3b8" }}>🔍 Buscador en construcción...</Text>
      </View>

      {/* Mensaje del producto vacio */}
      {datos.length === 0 ? (
        <View style={styles.productoVacio}>
          <Text style={styles.textoVacio}>Todavía no hay productos acá </Text>
        </View>
      ) : (
        
        /* hago la grilla de los productos (que seria cada itenProducto) */
        <FlatList
          data={datos}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <View style={styles.itemProducto}>
                {/* columna izquierda: imagen */}
                <Image 
                    source={{ uri: item.image_url || "https://via.placeholder.com/100" }} 
                    style={styles.imagenProducto}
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

                    {/* esto lo voy a ver despues, pero de momento lo hago estatico */}
                    <View style={styles.insigniasContenedor}>
                    <View style={[styles.insignia, { backgroundColor: "#16a34a" }]}>
                        <Text style={styles.insigniaTextoBlanco}>NUTRI-SCORE A</Text>
                    </View>
                    <View style={[styles.insignia, { backgroundColor: "#bbf7d0" }]}>
                        <Text style={styles.insigniaTextoVerdeClaro}>ECO-SCORE A+</Text>
                    </View>
                    </View>
                </View>

                {/* columna derecha: flechita par ver el producto, de momento sin comportamiento*/}
                <View style={styles.flechaContenedor}>
                    <Text style={styles.flecha}>›</Text>
                </View>
            </View>
          )}
        />
      )}
      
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
    fontSize: 32,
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