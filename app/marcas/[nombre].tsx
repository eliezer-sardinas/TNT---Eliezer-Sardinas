import { useProductosByCategoria } from "@/src/hooks/useProductosByCategoria";
import { Stack, useLocalSearchParams } from "expo-router";
import { View, ActivityIndicator} from "react-native";
import ListaProductos from "@/src/components/lista-productos";

type MarcaParams = {
  nombre: string;
};

export default function MarcaScreen() {
  const { nombre } = useLocalSearchParams<MarcaParams>();
  const { data, isLoading } = useProductosByCategoria(nombre);

  return (
    <View style={{ flex: 1 }}>
        {/* el titulo para la flechita de volver */}
        <Stack.Screen options={{ title: nombre }} /> 
        
        {/* invoco a la ListaProductos */}
        {isLoading ? (
            <ActivityIndicator size="large" color="#0f172a" style={{ flex: 1 }} />
        ) : (
            <ListaProductos titulo={nombre} datos={data?.products || []} />
        )}
    </View>
  );
}
