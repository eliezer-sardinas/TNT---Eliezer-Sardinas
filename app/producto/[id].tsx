import { useProducto } from "@/src/hooks/useProducto";
import { useLocalSearchParams } from "expo-router";
import { View, Text, ActivityIndicator} from "react-native";


export default function ProductoScreen() {
const { id } = useLocalSearchParams();

// llamo al hook useProducto con el id que saque de la url
const { data, isLoading, isError } = useProducto(id);

// muestro el circulito de cargando
if (isLoading) {
    return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0f172a" />
    </View>
    );
}

// si falla la api, muestro un mensaje de error
if (isError) {
    return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Hubo un problema al cargar el producto.</Text>
    </View>
    );
}

return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        {data?.product_name || "Producto sin nombre"}
    </Text>
    <Text>Código: {id}</Text>
    <Text>Marca: {data?.brands || "Sin marca"}</Text>
    </View>
);
}
