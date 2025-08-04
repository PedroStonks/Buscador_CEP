import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// Renomeado para Modal_ViaCep para consistência e recebendo a prop 'Cep'
export default function Modal_ViaCep({ Cep, voltar }) {
    return (
        <View style={styles.container}>
            <View style={styles.modalContent}>
                
                {/* Exibindo os dados corretos do objeto Cep */}
                <Text style={styles.titulo}>Detalhes do Endereço</Text>
                <Text style={styles.infoLabel}>CEP: <Text style={styles.infoText}>{Cep.cep}</Text></Text>
                <Text style={styles.infoLabel}>Logradouro: <Text style={styles.infoText}>{Cep.logradouro}</Text></Text>
                <Text style={styles.infoLabel}>Bairro: <Text style={styles.infoText}>{Cep.bairro}</Text></Text>
                <Text style={styles.infoLabel}>Cidade: <Text style={styles.infoText}>{Cep.localidade}</Text></Text>
                <Text style={styles.infoLabel}>Estado: <Text style={styles.infoText}>{Cep.uf}</Text></Text>
                <Text style={styles.infoLabel}>DDD: <Text style={styles.infoText}>{Cep.ddd}</Text></Text>

                <TouchableOpacity style={styles.botaoVoltar} onPress={voltar}>
                    <Text style={styles.textoVoltar}>Fechar</Text>
                </TouchableOpacity>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)'
    },
    modalContent: {
        backgroundColor: '#FFF',
        width: '90%',
        padding: 20,
        borderRadius: 10,
        elevation: 10,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#000',
    },
    infoLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 8,
    },
    infoText: {
        fontWeight: 'normal',
        color: '#333',
    },
    botaoVoltar: {
        backgroundColor: '#000',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        marginTop: 20,
    },
    textoVoltar: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    }
});