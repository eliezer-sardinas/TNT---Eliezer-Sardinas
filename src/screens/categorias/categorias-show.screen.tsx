import { useInfiniteProductosByCategoria } from "@/src/hooks/useInfiniteProductosByCategoria";
import { useRefreshOnFocus } from "@/src/hooks/useRefreshOnFocus";
import { theme } from "@/src/theme/global";
import { ProductoItem } from "@/src/components/producto-item";
import { Buscador } from "@/src/components/buscador";
import { Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

type CategoriaParams = {
  nombre: string;
};

export function CategoriasShowScreen() {
  const { nombre } = useLocalSearchParams<CategoriaParams>();
  console.log("nombre recibido:", nombre);
  const [busqueda, setBusqueda] = useState("");

  const {
    data,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isError,
    isFetchNextPageError,
    isLoading,
  } = useInfiniteProductosByCategoria(nombre);

  useRefreshOnFocus(["products-infinite", nombre]);

  const productosCombinados =
    data?.pages.flatMap((page) => page.products) ?? [];

  const productosFiltrados = productosCombinados.filter((item) => {
    if (busqueda === "") return true;
    const nombreProducto = item.name ? item.name.toLowerCase() : "";
    return nombreProducto.includes(busqueda.toLowerCase());
  });

  const FooterComponent = () => {
    if (!hasNextPage) return null;
    if (isFetchingNextPage) {
      return <ActivityIndicator size="large" color={theme.colors.primary} />;
    }
    if (isFetchNextPageError) {
      return (
        <Text style={{ fontSize: 30, color: "red" }}>
          Error al cargar más productos.
        </Text>
      );
    }
    return null;
  };
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f8f9fa" }}>
        <ActivityIndicator size="large" color="#0f172a" />
      </View>
    );
  }

    return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: nombre }} />

      <View style={styles.headerSection}>
        <View>
          <Text style={styles.categoryTitle}>{nombre}</Text>
          <Text style={styles.itemsCount}>
            {productosFiltrados.length} {productosFiltrados.length === 1 ? 'ITEM FOUND' : 'ITEMS FOUND'}
          </Text>
        </View>
      </View>

      {isError && productosCombinados.length === 0 ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error al cargar los productos.</Text>
        </View>
      ) : productosCombinados.length > 0 ? (
        <>
          <View style={{ paddingHorizontal: 24, marginBottom: 10 }}>
            <Buscador value={busqueda} onChangeText={setBusqueda} />
          </View>
          <FlatList
            data={productosFiltrados}
            contentContainerStyle={styles.listContent}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ProductoItem {...item} />}
            ListFooterComponent={busqueda === "" ? <FooterComponent /> : null}
            onEndReached={() => {
              if (busqueda === "" && hasNextPage) {
                fetchNextPage();
              }
            }}
            onEndReachedThreshold={0.5}
          />
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  headerSection: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 4,
  },
  categoryTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: "#191c1d",
    letterSpacing: -0.5,
  },
  itemsCount: {
    fontSize: 12,
    color: "#71717a",
    letterSpacing: 2,
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 12,
  },

  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  errorText: {
    fontSize: 16,
    color: "#64748b",
    fontWeight: "600",
  },
});