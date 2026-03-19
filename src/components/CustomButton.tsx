import { StyleSheet, TouchableOpacity, Text } from "react-native"; // <-- Adicionei o Text aqui e tirei o Touchable que não tava sendo usado
import { colors, fontSize, radius, spacing } from "../styles/theme";   

type CustomButtonProps = {
    titulo: string; // <-- Em TypeScript, o tipo 'string' é com 's' minúsculo
    onPress: () => void;
}

// Mudei o nome da função para 'CustomButton' pra não ficar com o mesmo nome do 'type'
export default function CustomButton({ titulo, onPress }: CustomButtonProps) {
    return (
        // A setinha '>' de fechamento agora fica lá no final!
        // E mudei OnPress para onPress (minúsculo)
        <TouchableOpacity style={styles.botao} onPress={onPress}>
            <Text style={styles.texto}>{titulo}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    botao: {
        backgroundColor: colors.primary,
        // Dica: aqui você vai poder usar aquele seu 'spacing' e 'radius' depois!
    },
    texto: {
        // Criei esse bloco vazio só pro React não reclamar que o 'styles.texto' não existe
    }
});