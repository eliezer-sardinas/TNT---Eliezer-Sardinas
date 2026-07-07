import { Buscador } from "@/src/components/buscador";
import { ROUTES } from "@/src/navigation/routes";
import { getProduct } from "@/src/services/productos.service";
import { theme } from "@/src/theme/global";
import { Ionicons } from "@expo/vector-icons";
import { BarcodeScanningResult, CameraView, useCameraPermissions } from "expo-camera";
import { router, Stack } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  FlatList
} from "react-native";
import { searchProductsByQuery } from "@/src/services/productos.service";
import { transformSearchProductsResponse } from "@/src/transformers/search-products.transformer";
import { ProductoItem } from "@/src/components/producto-item";
import { useInfiniteProductosByQuery } from "@/src/hooks/useInfiniteProductosByQuery";

export function BuscarScreen() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const {
    data,
    isLoading,
    isError,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteProductosByQuery(searchTerm);
  const productos = data?.pages.flatMap((page) => page.products) ?? [];
  const [modalVisible, setModalVisible] = useState(false);

  // Estados de cámara
  const [scanState, setScanState] = useState<"idle" | "loading" | "found" | "not_found">("idle");
  const [scannedProductId, setScannedProductId] = useState<string | null>(null);
  const [permission, requestPermission] = useCameraPermissions();

  const handleOpenModal = () => {
    setScanState("idle");
    setScannedProductId(null);
    setModalVisible(true);
  };

  const handleCloseModal = () => setModalVisible(false);
  const handleRetry = () => {
    setScanState("idle");
    setScannedProductId(null);
  };

  const handleBarcodeScan = async (result: BarcodeScanningResult) => {
    setScanState("loading");
    setScannedProductId(result.data);
    try {
      await getProduct(result.data);
      setScanState("found");
    } catch {
      setScanState("not_found");
    }
  };

  const handleGoToProduct = () => {
    if (!scannedProductId) return;
    handleCloseModal();
    router.push({ pathname: ROUTES.PRODUCTO, params: { id: scannedProductId } });
  };

  const ejecutarBusqueda = () => {
    if (query.trim().length > 0) {
      if (/^\d{8,}$/.test(query.trim())) {
        router.push({ pathname: ROUTES.PRODUCTO, params: { id: query.trim() } });
      } else {
        setSearchTerm(query.trim());
      }
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Buscar", headerShown: false }} />

      <View style={styles.headerSection}>
        <Text style={styles.title}>Buscar</Text>
        {searchTerm.length > 0 && !isLoading && !isError && (
          <Text style={styles.itemsCount}>
            {productos.length} {productos.length === 1 ? 'ITEM FOUND' : 'ITEMS FOUND'}
          </Text>
        )}

        <View style={styles.searchRow}>
          <Buscador 
            style={{ flex: 1 }}
            value={query} 
            onChangeText={setQuery} 
            onSubmitEditing={ejecutarBusqueda} 
          />
          <Pressable
            style={({ pressed }) => [styles.scanButton, pressed && styles.scanButtonPressed]}
            onPress={handleOpenModal}
          >
            <Ionicons name="barcode-outline" size={26} color="white" />
          </Pressable>
        </View>
      </View>

      {/* Acá irá el FlatList con tus ProductoItem cuando la API funcione */}
      {isLoading && (
        <ActivityIndicator size="large" color="#0f172a" style={{ marginTop: 24 }} />
      )}

      {isError && (
        <View style={styles.emptyState}>
          <Text style={styles.errorText}>Error al buscar productos.</Text>
        </View>
      )}

      {!isLoading && !isError && searchTerm.length === 0 && (
        <View style={styles.emptyState}>
          <Ionicons name="search-outline" size={48} color="#a1a1aa" />
          <Text style={styles.emptyTitle}>Empieza a buscar</Text>
          <Text style={styles.emptySubtitle}>Busca por nombre, marca o escanea un código</Text>
        </View>
      )}

      {!isLoading && !isError && searchTerm.length > 0 && (
        <FlatList
          data={productos}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => <ProductoItem {...item} />}
          onEndReached={() => {
            console.log("hasNextPage:", hasNextPage);
            if (hasNextPage) fetchNextPage();
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? <ActivityIndicator size="large" color="#0f172a" /> : null
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={48} color="#a1a1aa" />
              <Text style={styles.emptyTitle}>Sin resultados</Text>
              <Text style={styles.emptySubtitle}>
                No se encontraron productos para "{searchTerm}"
              </Text>
            </View>
          }
        />
      )}

      <Modal visible={modalVisible} animationType="slide" onRequestClose={handleCloseModal} transparent statusBarTranslucent>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Escanear código de barras</Text>
            <Pressable onPress={handleCloseModal} style={styles.closeButton}>
              <Ionicons name="close" size={28} color="#191c1d" />
            </Pressable>
          </View>

          {!permission ? (
            <View style={styles.permissionContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
          ) : !permission.granted && permission.canAskAgain ? (
            <View style={styles.permissionContainer}>
              <Ionicons name="camera-outline" size={64} color="#d4d4d8" />
              <Text style={styles.permissionText}>Necesitamos permiso para usar la cámara</Text>
              <Pressable style={styles.permissionButton} onPress={requestPermission}>
                <Text style={styles.permissionButtonText}>Solicitar permiso</Text>
              </Pressable>
            </View>
          ) : !permission.granted && !permission.canAskAgain ? (
            <View style={styles.permissionContainer}>
              <Ionicons name="settings-outline" size={64} color="#d4d4d8" />
              <Text style={styles.permissionText}>El permiso de cámara fue denegado. Habilitalo desde Ajustes.</Text>
              <Pressable style={styles.permissionButton} onPress={Linking.openSettings}>
                <Text style={styles.permissionButtonText}>Ir a Ajustes</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.cameraWrapper}>
              <CameraView
                style={styles.camera}
                facing="back"
                onBarcodeScanned={scanState === "idle" ? handleBarcodeScan : undefined}
                barcodeScannerSettings={{
                  barcodeTypes: ["ean13", "ean8", "qr", "upc_e", "upc_a"],
                }}
              />
            </View>
          )}

          {(scanState === "found" || scanState === "not_found") && (
            <View style={[styles.resultCard, scanState === "not_found" && styles.resultCardError]}>
              {scanState === "found" ? (
                <>
                  <Ionicons name="checkmark-circle" size={36} color="#16a34a" />
                  <Text style={styles.resultTitle}>Producto encontrado</Text>
                  <Text style={styles.resultName}>{scannedProductId}</Text>
                  <View style={styles.resultActions}>
                    <Pressable style={styles.verProductoButton} onPress={handleGoToProduct}>
                      <Text style={styles.verProductoButtonText}>Ver producto</Text>
                      <Ionicons name="arrow-forward" size={18} color="#ffffff" />
                    </Pressable>
                    <Pressable style={styles.retryButton} onPress={handleRetry}>
                      <Text style={styles.retryButtonText}>Volver a escanear</Text>
                    </Pressable>
                  </View>
                </>
              ) : (
                <>
                  <Ionicons name="warning-outline" size={36} color="#ef4444" />
                  <Text style={[styles.resultTitle, { color: "#ef4444" }]}>Producto no encontrado</Text>
                  <Text style={styles.resultName}>{scannedProductId}</Text>
                  <Pressable style={styles.retryButton} onPress={handleRetry}>
                    <Text style={styles.retryButtonText}>Volver a escanear</Text>
                  </Pressable>
                </>
              )}
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", paddingTop: 40, paddingBottom: 4 },
  headerSection: { paddingHorizontal: 24, paddingBottom: 10 },
  title: { fontSize: 30, fontWeight: "800", color: "#191c1d", marginBottom: 12 },
  searchRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  scanButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  scanButtonPressed: { opacity: 0.8 },
  emptyState: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12, paddingHorizontal: 40 },
  emptyTitle: { fontSize: 20, fontWeight: "700", color: "#a1a1aa", marginTop: 8 },
  emptySubtitle: { fontSize: 14, color: "#a1a1aa", textAlign: "center" },
  modalContainer: { flex: 1, backgroundColor: "#f8f9fa" },
  modalHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 56, paddingBottom: 16, backgroundColor: "#f8f9fa" },
  modalTitle: { fontSize: 20, fontWeight: "700", color: "#191c1d" },
  closeButton: { padding: 4 },
  permissionContainer: { flex: 1, justifyContent: "center", alignItems: "center", gap: 16, paddingHorizontal: 40 },
  permissionText: { fontSize: 16, color: "#71717a", textAlign: "center", lineHeight: 24 },
  permissionButton: { marginTop: 8, backgroundColor: theme.colors.primary, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 12 },
  permissionButtonText: { color: "#ffffff", fontWeight: "700", fontSize: 15 },
  cameraWrapper: { flex: 1 },
  camera: { flex: 1 },
  resultCard: { margin: 20, padding: 24, backgroundColor: "#ffffff", borderRadius: 16, alignItems: "center", gap: 8, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  resultCardError: { borderWidth: 1, borderColor: "#fecaca" },
  resultTitle: { fontSize: 18, fontWeight: "800", color: "#191c1d", marginTop: 4 },
  resultName: { fontSize: 14, color: "#71717a", textAlign: "center" },
  resultActions: { width: "100%", gap: 8, marginTop: 8 },
  verProductoButton: { backgroundColor: theme.colors.primary, borderRadius: 12, paddingVertical: 14, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 8 },
  verProductoButtonText: { color: "#ffffff", fontWeight: "700", fontSize: 15 },
  retryButton: { borderRadius: 12, paddingVertical: 12, alignItems: "center" },
  retryButtonText: { color: theme.colors.primary, fontWeight: "600", fontSize: 14 },
  errorText: {
    fontSize: 16,
    color: "#64748b",
    fontWeight: "600",
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 12,
  },
  searchButton: {
    backgroundColor: "#0f172a",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  searchButtonText: {
    color: "white",
    fontWeight: "700",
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
    marginBottom: 8,
  },
});