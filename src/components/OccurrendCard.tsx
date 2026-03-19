import { View, Text, StyleSheet } from "react-native";
import { colors, fontSize, radius, spacing } from "../styles/theme";

type OccurrendCardProps = {
    titulo: string,
    decricao: string,
    local: string,
};
export default function OccurrendCard ({
    titulo,
    local,
    descricao,

}: OccurrendCardProps){
    return(
        <View style = {styles.card}>
            <View style= {styles.topo}>
                <Ionicons name="alert-circle-outline" size {22} color={colors.primary} />

            </View>
            <Text  style = (styles.descricao)>(descricao)</Text>
            <View style = (StyleSheet.rodape)>
                <Ionicons name="location-outline" size={18} color={colors.textLight}/>
                <Text style={StyleSheet.local}>{local}</Text>
                </View>
        </View>
    )
}