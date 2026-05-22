import { useProductos } from "@/src/hooks/useProductos";
import { Stack, useLocalSearchParams } from "expo-router";
import { View, ActivityIndicator} from "react-native";
import ListaProductos from "@/src/components/lista-productos";

type CategoriaParams = {
  nombre: string;
};

export default function CategoriaScreen() {
  const { nombre } = useLocalSearchParams<CategoriaParams>();
  const { data, isLoading } = useProductos(nombre);

  return (
    <View style={{ flex: 1 }}>
      {/* el titulo para la flechita de volver */}
      <Stack.Screen options={{ title: nombre }} /> 
      
      {/* invoco a la ListaProductos */}
      {isLoading ? (
        <ActivityIndicator size="large" color="#0f172a" style={{ flex: 1 }} />
      ) : (
        <ListaProductos 
          titulo={nombre} 
          datos={data?.products || []} 
        />
      )}
    </View>
  );
}
